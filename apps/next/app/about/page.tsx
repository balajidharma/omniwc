import Link from 'next/link';

export default function AboutPage() {
  return (
    <main>
      <h1>About — Next.js</h1>
      <p>Navigated via Next.js App Router.</p>
      <Link data-testid="nav-home" href="/">
        Back Home
      </Link>
    </main>
  );
}
