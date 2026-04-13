export default function Blog() {
  return (
    <div className="space-y-6">
      <section>
        <h2 className="text-sm uppercase tracking-widest text-textSecondary">Blog</h2>

        <article className="mt-3 rounded-lg border border-borderMain bg-bgSurface p-5">
          <p className="text-sm font-medium text-textPrimary">No posts yet.</p>
          <p className="mt-2 text-sm leading-relaxed text-textSecondary">
            I have not published articles in this section yet
          </p>
          <p className="mt-3 font-mono text-xs text-textSecondary">Coming soon.</p>
        </article>
      </section>
    </div>
  );
}
