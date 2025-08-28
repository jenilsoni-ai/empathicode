"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { examples } from "@/lib/examples-data";
import { truncate } from "@/lib/utils";

export default function ExamplesPage() {
  const router = useRouter();

  const loadExample = (id: string) => {
    const example = examples.find((e) => e.id === id);
    if (example) {
      localStorage.setItem("empathicode_example", JSON.stringify(example));
      router.push("/");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center gap-4 p-8">
      <h1 className="text-2xl font-semibold">Examples</h1>
      <p className="text-muted-foreground max-w-prose text-center mb-8">
        Explore pre-defined code snippets and review comments to see EmpathiCode in action.
      </p>

      <div className="grid w-full max-w-5xl grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {examples.map((example) => (
          <Card key={example.id} className="flex flex-col">
            <CardHeader>
              <CardTitle>{example.language}</CardTitle>
              <CardDescription>{truncate(example.code_snippet, 80)}</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Comments: {truncate(example.review_comments.replace(/\n/g, ", "), 80)}
              </p>
            </CardContent>
            <CardFooter className="mt-auto">
              <Button onClick={() => loadExample(example.id)} className="w-full">
                Load Example
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
