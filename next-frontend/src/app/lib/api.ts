export async function getProjects() {
  const res = await fetch("http://localhost:8080/api/projects");
  if (!res.ok) {
    throw new Error("Failed to fetch projects");
  }
  return res.json();
}

export async function getCertificates() {
  const res = await fetch("http://localhost:8080/api/certificates");
  if (!res.ok) {
    throw new Error("Failed to fetch certificates");
  }
  return res.json();
}

export async function sendContactForm(data: {
  name: string;
  email: string;
  message: string;
}) {
  const res = await fetch("http://localhost:8080/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    throw new Error("Failed to send contact form");
  }
  return res.json();
}
