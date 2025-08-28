EmpathiCode — The Empathetic Code Reviewer

## Getting Started

First, install dependencies and set env, then run the development server:

```bash
npm install
echo OPENAI_API_KEY=YOUR_KEY >> .env (Already set in zip file that is submitted in the Google form)
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to use the app.

Paste your code and raw review comments (one per line) and click Generate.

Examples tab has the preloaded code and reviews too try out right away.

Tech: Next.js App Router, Tailwind v4, shadcn/ui, OpenAI SDK, react-markdown, rehype-highlight, remark-gfm.

