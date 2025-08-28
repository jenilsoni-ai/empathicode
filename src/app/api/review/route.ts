import { NextRequest } from "next/server";
import OpenAI from "openai";

type Payload = {
  language: string;
  code_snippet: string;
  review_comments: string;
};

function analyzeSeverity(comment: string): "harsh" | "moderate" | "mild" {
  const harshTerms = ["inefficient", "wrong", "bad", "never", "always", "awful", "terrible"];
  const lower = comment.toLowerCase();
  let score = 0;
  for (const t of harshTerms) if (lower.includes(t)) score++;
  if (score >= 2) return "harsh";
  if (score === 1) return "moderate";
  return "mild";
}

function resourcesFor(comment: string, language: string): string[] {
  const links: string[] = [];
  const lc = comment.toLowerCase();
  if (lc.includes("naming") || lc.includes("name")) links.push("https://pep8.org/#naming-conventions");
  if (lc.includes("boolean")) links.push("https://pep8.org/#programming-recommendations");
  if (lc.includes("performance") || lc.includes("inefficient"))
    links.push("https://wiki.python.org/moin/PythonSpeed/PerformanceTips");
  if (language.toLowerCase().includes("python")) links.push("https://docs.python.org/3/");
  return Array.from(new Set(links)).slice(0, 2);
}

const BASE_PROMPT = (
  language: string,
  code: string,
  comment: string,
  severity: string
) => `You are an expert senior developer and mentor known for your ability to provide constructive, encouraging feedback. Your goal is to help developers grow while maintaining their confidence.

Context:
- Code Language: ${language}
- Original Comment Severity: ${severity}

Original Code:
\n\n\`\`\`${language}\n${code}\n\`\`\`\n\n
Original Comment: "${comment}"

Please provide a detailed code review in Markdown format, following these sections:

### 1. POSITIVE REPHRASING:
Rewrite the original comment to be encouraging and supportive, while maintaining technical accuracy. Use phrases like "Great start," "Here's an opportunity," or "Consider this approach." This section should be a concise paragraph.

### 2. THE 'WHY':
Explain the underlying software principle (e.g., performance, readability, maintainability, security, common patterns) in simple, clear terms. Help the developer understand not just *what* to change, but *why* it matters. This should also be a concise paragraph.

### 3. SUGGESTED IMPROVEMENT:
Provide a concrete, working code example that demonstrates the recommended fix or an improved approach. Ensure the code is syntactically correct for the given language. Include brief inline comments explaining key changes within the code block if necessary. The code should be enclosed in a Markdown code block (e.g., \`\`\`language\ncode\n\`\`\`).

### 4. LEARNING RESOURCE:
Suggest one specific, actionable resource (e.g., documentation link, relevant article, or a key concept with a brief explanation) for further learning related to the feedback. Provide the resource as a Markdown link if it's a URL (e.g., [Description](URL)).

Tone Guidelines:
- Be warm and encouraging.
- Acknowledge what's working well before suggesting improvements.
- Frame problems as learning opportunities.
- Use collaborative language ("we can," "let's consider").
- Avoid absolute terms ("never," "always," "wrong").
- Maintain a professional and helpful demeanor.

Ensure your entire response is formatted as a single Markdown document, strictly adhering to the headings and structure specified above for each comment.
`

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as Payload;
    if (!body?.code_snippet || !body?.review_comments) {
      return new Response("Invalid payload", { status: 400 });
    }

    const comments = body.review_comments
      .split(/\r?\n/)
      .map((s) => s.trim())
      .filter(Boolean)
      .slice(0, 12);

    const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

    const sections: string[] = [];
    for (const c of comments) {
      const severity = analyzeSeverity(c);
      const sys = "You are EmpathiCode, an empathetic senior engineer and mentor.";
      const user = BASE_PROMPT(body.language || "python", body.code_snippet, c, severity);
      const res = await client.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
          { role: "system", content: sys },
          { role: "user", content: user },
        ],
        temperature: 0.3,
      });
      const text = res.choices?.[0]?.message?.content?.trim() || "";
      const links = resourcesFor(c, body.language || "python");
      const extra = links.length ? `\n\nAdditional resources: ${links.map((l) => `[link](${l})`).join(" • ")}` : "";
      sections.push(`### Analysis of Comment: "${c} \n"
\n${text}${extra}\n\n---`);
    }

    const header = `\n\n`;
    const intro = `\n\n`;
    const summary = `\n\n Summary\n\nGreat job taking feedback proactively. Focus areas include clarity, performance, and idiomatic style. Keep iterating—you're on the right track!`;
    const markdown = header + intro + sections.join("\n") + "\n" + summary + "\n";

    return Response.json({ markdown });
  } catch (err: any) {
    return new Response(err.message || "Internal Error", { status: 500 });
  }
}


