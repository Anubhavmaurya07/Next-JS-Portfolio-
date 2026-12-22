export default function Loading() {
  return (
    <div className="container flex min-h-[70svh] items-center justify-center" role="status" aria-live="polite">
      <span className="sr-only">Loading</span>
      <span aria-hidden="true" className="loading-line" />
    </div>
  );
}
