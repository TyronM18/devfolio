import Link from "next/link";

export default function HomePage() {
  return (
    <main className="p-8">
      <h1 className="text-4xl font-bold mb-4">Welcome to My Portfolio</h1>
      <section className="mb-8">
        <h2 className="text-2xl font-semibold">About Me</h2>
        <p>Short description here...</p>
      </section>
      <section className="mb-8">
        <h2 className="text-2xl font-semibold">Skills</h2>
        <p>List your skills here...</p>
      </section>
      <section>
        <Link href="/projects" className="text-blue-500 underline">
          View Projects
        </Link>
      </section>
    </main>
  );
}
