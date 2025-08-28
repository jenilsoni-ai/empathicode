"use client";

import { useMemo, useState, useEffect } from "react";
import { z } from "zod";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

const formSchema = z.object({
  language: z.string().default("python"),
  code_snippet: z.string().min(1, "Code snippet is required"),
  review_comments: z.string().min(1, "At least one comment is required"),
});

export default function Home() {
  const [language, setLanguage] = useState("python");
  const [codeSnippet, setCodeSnippet] = useState("");
  const [comments, setComments] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [markdown, setMarkdown] = useState<string>("");

  const isDisabled = useMemo(() => {
    return loading || codeSnippet.trim().length === 0 || comments.trim().length === 0;
  }, [loading, codeSnippet, comments]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setMarkdown("");
    const parsed = formSchema.safeParse({
      language,
      code_snippet: codeSnippet,
      review_comments: comments,
    });
    if (!parsed.success) {
      setError(parsed.error.errors.map((e) => e.message).join("\n"));
      return;
    }
    try {
      setLoading(true);
      const res = await fetch("/api/review", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      if (!res.ok) {
        const text = await res.text();
        throw new Error(text || "Request failed");
      }
      const data = await res.json();
      setMarkdown(data.markdown || "");
    } catch (err: any) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  const handleDownloadMarkdown = () => {
    if (markdown) {
      const blob = new Blob([markdown], { type: "text/markdown" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "empathetic_review.md";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }
  };

  useEffect(() => {
    if (typeof window !== "undefined") {
      const storedExample = localStorage.getItem("empathicode_example");
      if (storedExample) {
        const example = JSON.parse(storedExample);
        setLanguage(example.language);
        setCodeSnippet(example.code_snippet);
        setComments(example.review_comments);
        localStorage.removeItem("empathicode_example"); // Clear after use
      }
    }
  }, []);

  return (
    <div className="grid grid-cols-1 gap-6 p-6 md:grid-cols-2 md:p-8">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4 p-6">
        <div className="grid gap-2">
          <Label htmlFor="language">Language</Label>
          <Input
            id="language"
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            placeholder="python | javascript | typescript | go | java"
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="code">Code Snippet</Label>
          <Textarea
            id="code"
            value={codeSnippet}
            onChange={(e) => setCodeSnippet(e.target.value)}
            placeholder="Paste your code here"
            className="min-h-40 font-mono overflow-y-auto"
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="comments">Review Comments (one per line)</Label>
          <Textarea
            id="comments"
            value={comments}
            onChange={(e) => setComments(e.target.value)}
            placeholder="This is inefficient...\nVariable name is unclear..."
            className="min-h-32 overflow-y-auto"
          />
        </div>
        <div className="flex items-center gap-3">
          <Button type="submit" disabled={isDisabled}>
            {loading ? "Generating..." : "Generate Empathetic Review"}
          </Button>
          {markdown && (
            <Button variant="outline" onClick={handleDownloadMarkdown}>
              Download Markdown
            </Button>
          )}
          {error && (
            <span className="text-sm text-destructive" role="alert">
              {error}
            </span>
          )}
        </div>
      </form>
      <div
        className={cn(
          "border-t md:border-l md:border-t-0",
          "rounded-b-xl md:rounded-r-xl p-6 h-full max-h-[calc(100vh-theme(spacing.24))] overflow-y-auto"
        )}
      >
        {loading ? (
          <div className="flex flex-col space-y-3">
            <Skeleton className="h-[20px] w-[200px]" />
            <Skeleton className="h-[20px] w-[150px]" />
            <Skeleton className="h-[100px] w-full" />
            <Skeleton className="h-[20px] w-[250px]" />
            <Skeleton className="h-[80px] w-full" />
          </div>
        ) : markdown ? (
          <article className="prose max-w-none dark:prose-invert">
            <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeHighlight]}>
              {markdown}
            </ReactMarkdown>
          </article>
        ) : (
          <div className="text-muted-foreground">
            The generated empathetic review will appear here.
          </div>
        )}
      </div>
    </div>
  );
}
