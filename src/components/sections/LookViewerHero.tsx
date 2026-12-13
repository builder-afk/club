/** The interactive "Try the Look" viewer, sized to fill the screen below the site header. */
export function LookViewerHero() {
  return (
    <section aria-label="Try the look" className="w-full h-[calc(100svh-96px)] min-h-[560px] bg-white">
      <iframe src="/runway.html?v=clubhouse-9" title="Try the Look" className="block w-full h-full border-0" />
    </section>
  );
}
