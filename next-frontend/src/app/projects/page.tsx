import { getProjects } from "../lib/api";

export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold mb-4">Projects</h1>
      <ul className="space-y-4">
        {projects.map(
          (p: { id: number; title: string; description: string }) => (
            <li key={p.id} className="p-4 border rounded-lg shadow-sm">
              <h2 className="text-xl font-semibold">{p.title}</h2>
              <p>{p.description}</p>
            </li>
          )
        )}
      </ul>
    </main>
  );
}
