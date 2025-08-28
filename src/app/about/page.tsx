export default function AboutPage() {
  return (
    <div className="flex flex-col items-center justify-center gap-4 p-8 text-center">
      <h1 className="text-4xl font-bold tracking-tight">About EmpathiCode</h1>
      <p className="text-lg text-muted-foreground max-w-prose">
        EmpathiCode is an AI-powered code review assistant designed to transform critical feedback into constructive, empathetic, and educational guidance. Our mission is to bridge the communication gap in code reviews, fostering a more positive and productive development environment.
      </p>
      <div className="grid gap-4 mt-8 max-w-prose text-left">
        <h2 className="text-2xl font-semibold">Our Mission</h2>
        <p className="text-muted-foreground">
          In the fast-paced world of software development, code reviews are essential for quality and knowledge sharing. However, direct feedback can often feel impersonal or discouraging. EmpathiCode aims to mitigate this by rephrasing critiques into supportive, actionable advice, helping developers understand not just *what* to change, but *why*.
        </p>

        <h2 className="text-2xl font-semibold mt-4">Key Features</h2>
        <ul className="list-disc list-inside text-muted-foreground space-y-2">
          <li>
            <strong>Empathetic Rephrasing:</strong> Translates harsh comments into gentle, encouraging suggestions.
          </li>
          <li>
            <strong>Contextual 'Why':</strong> Provides clear explanations of underlying software principles.
          </li>
          <li>
            <strong>Suggested Improvements:</strong> Offers concrete, working code examples to demonstrate fixes.
          </li>
          <li>
            <strong>Learning Resources:</strong> Links to relevant documentation and articles for further learning.
          </li>
          <li>
            <strong>Severity-Aware Tone Adjustment:</strong> Adapts feedback tone based on the perceived severity of the original comment.
          </li>
          <li>
            <strong>Holistic Summaries:</strong> Generates encouraging overall summaries of the feedback.
          </li>
        </ul>

        <h2 className="text-2xl font-semibold mt-4">Technology Stack</h2>
        <ul className="list-disc list-inside text-muted-foreground space-y-2">
          <li>Next.js (App Router)</li>
          <li>Tailwind CSS</li>
          <li>Shadcn/ui</li>
          <li>OpenAI API (GPT-4o-mini)</li>
          <li>`react-markdown`, `remark-gfm`, `rehype-highlight` for Markdown rendering</li>
          <li>`next-themes` for Dark/Light Mode</li>
        </ul>

        <p className="text-muted-foreground mt-8">
          We believe that fostering a culture of constructive criticism is vital for team growth and project success. EmpathiCode is here to help developers deliver and receive feedback with more empathy and clarity.
        </p>
      </div>
    </div>
  );
}
