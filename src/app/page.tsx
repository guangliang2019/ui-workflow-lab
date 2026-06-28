import { ArrowRight, Blocks, GitBranch, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";

const workflowStages = [
  {
    title: "Signal",
    detail: "Collect design inputs, constraints, and repeated interface patterns.",
  },
  {
    title: "Structure",
    detail: "Turn useful observations into repeatable workflow primitives.",
  },
  {
    title: "Apply",
    detail: "Expose the resulting workflows without binding them to one business.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <section className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 py-8 sm:px-8 lg:px-10">
        <header className="flex flex-col gap-4 border-b pb-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-medium text-muted-foreground">
              UI Workflow Lab
            </p>
            <h1 className="mt-2 text-3xl font-semibold tracking-normal sm:text-4xl">
              Workflow extraction workspace
            </h1>
          </div>
          <Button size="lg">
            Start mapping
            <ArrowRight data-icon="inline-end" />
          </Button>
        </header>

        <div className="grid gap-6 lg:grid-cols-[1.4fr_0.6fr]">
          <section className="rounded-md border bg-card p-5 text-card-foreground">
            <div className="mb-5 flex items-center justify-between gap-4">
              <div>
                <p className="text-sm text-muted-foreground">Pipeline</p>
                <h2 className="mt-1 text-xl font-semibold">
                  Design workflow primitives
                </h2>
              </div>
              <GitBranch className="size-5 text-muted-foreground" />
            </div>
            <div className="grid gap-3 md:grid-cols-3">
              {workflowStages.map((stage, index) => (
                <article
                  className="rounded-md border bg-background p-4"
                  key={stage.title}
                >
                  <div className="mb-4 flex size-8 items-center justify-center rounded-md bg-secondary text-sm font-semibold text-secondary-foreground">
                    {index + 1}
                  </div>
                  <h3 className="font-medium">{stage.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    {stage.detail}
                  </p>
                </article>
              ))}
            </div>
          </section>

          <aside className="rounded-md border bg-card p-5 text-card-foreground">
            <div className="flex items-center gap-3">
              <div className="flex size-9 items-center justify-center rounded-md bg-primary text-primary-foreground">
                <Sparkles className="size-4" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Foundation</p>
                <h2 className="font-semibold">Next.js + shadcn/ui</h2>
              </div>
            </div>
            <div className="mt-6 flex items-start gap-3 rounded-md bg-muted p-4">
              <Blocks className="mt-0.5 size-4 text-muted-foreground" />
              <p className="text-sm leading-6 text-muted-foreground">
                TypeScript, Tailwind CSS v4, App Router, and shadcn/ui are ready
                for the next product pass.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
