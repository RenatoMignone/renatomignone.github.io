export default function Blog() {
  return (
    <div className="space-y-6">
      <section>
        <h2 className="border-l-2 border-accent pl-2.5 text-sm font-semibold uppercase tracking-widest text-textSecondary">Blog</h2>

        <article className="mt-3 rounded-lg border border-borderMain bg-bgSurface p-5 transition-all duration-200 hover:border-accent/40 hover:shadow-sm">
          <p className="text-sm font-medium text-textPrimary">Coming soon.</p>
          <p className="mt-2 text-sm leading-relaxed text-textSecondary">
            I plan to write here about topics I spend the most time thinking about: post-quantum
            cryptography and the practical challenges of deploying lattice-based and hash-based
            schemes at scale; kernel security and eBPF internals; and the security and
            architectural implications of agentic AI systems — trust boundaries, orchestration
            risk, and resilient-by-design deployment patterns. No posts yet, but that will change.
          </p>
        </article>
      </section>
    </div>
  );
}
