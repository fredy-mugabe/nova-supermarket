export default function Loading() {
  return (<main className="mx-auto max-w-6xl p-6" aria-busy="true"><div className="h-10 w-40 animate-pulse rounded-full bg-peach" />
    <ul className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">{Array.from({ length: 8 }, (_, i) => <li key={i} className="h-64 animate-pulse rounded-3xl bg-peach" />)}</ul></main>);
}
