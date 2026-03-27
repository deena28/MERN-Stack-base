// ===== Types =====
interface Project {
  title: string;
  description: string;
  url: string;
}

// ===== Data =====
const projects: Project[] = [
  {
    title: "Portfolio Website",
    description: "My personal portfolio built with HTML, CSS, and TypeScript.",
    url: "#",
  },
  {
    title: "Note-Taking App",
    description: "A full-stack MERN application for managing notes.",
    url: "#",
  },
  {
    title: "Chat Application",
    description: "Real-time chat app using WebSockets and TypeScript.",
    url: "#",
  },
];

// ===== Render Projects =====
function renderProjects(projects: Project[]): void {
  const container = document.getElementById("project-list");
  if (!container) return;

  projects.forEach((project) => {
    const card = document.createElement("div");
    card.className = "project-card";
    card.innerHTML = `
      <h3>${project.title}</h3>
      <p>${project.description}</p>
      <a href="${project.url}" target="_blank">View Project &rarr;</a>
    `;
    container.appendChild(card);
  });
}

// ===== Contact Form Handler =====
function setupContactForm(): void {
  const form = document.getElementById("contact-form") as HTMLFormElement | null;
  if (!form) return;

  form.addEventListener("submit", (e: Event) => {
    e.preventDefault();

    const emailInput = document.getElementById("email") as HTMLInputElement;
    const messageInput = document.getElementById("message") as HTMLTextAreaElement;

    const email = emailInput.value.trim();
    const message = messageInput.value.trim();

    if (!email || !message) {
      alert("Please fill in all fields.");
      return;
    }

    console.log("Contact form submitted:", { email, message });
    alert("Thank you for your message!");
    form.reset();
  });
}

// ===== Initialize =====
document.addEventListener("DOMContentLoaded", () => {
  renderProjects(projects);
  setupContactForm();
});
