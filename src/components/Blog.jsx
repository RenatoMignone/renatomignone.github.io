export default function Blog() {
  return (
    <div className="section-space">
      <section>
        <p className="eyebrow">Writing</p>
        <h1 className="section-title">Notes from the workbench.</h1>

        <article className="mt-12 grid gap-6 border-y border-borderSubtle py-10 md:grid-cols-[0.35fr_1fr]">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">Editorial queue</p>
          <p className="max-w-xl text-xl leading-8 text-textSecondary">
            Technical writing on post-quantum privacy, agentic system boundaries, and evidence-first security research is in progress.
          </p>
        </article>
      </section>
    </div>
  );
}
