export interface Service {
  id: "writing" | "speaking" | "hiring";
  title: string;
  offer: string;
  deliverables: string[];
  process: string[];
  cta: string;
  startingAt?: string;
}

// Proposed scopes for an inquiry, not promises about turnaround or results.
export const services: Service[] = [
  {
    id: "writing",
    title: "Technical writing",
    offer: "Commission practical technical content grounded in working code. We can agree on the audience, scope, and editorial requirements before work begins.",
    deliverables: ["Hands-on tutorials with example code", "Developer guides and technical explainers", "Product walkthroughs for a developer audience"],
    process: ["Share the publication, reader, topic, and deadline.", "Agree on a brief, outline, deliverables, and review process.", "Build the example, write the draft, and review the technical details together."],
    cta: "Commission an article",
  },
  {
    id: "speaking",
    title: "Speaking",
    offer: "Start a conversation about a paid talk for your developer audience. The topic and format can be shaped around what attendees should learn.",
    deliverables: ["A practical session proposal", "A talk or demonstration scoped to your audience", "Session details and speaker assets for your event"],
    process: ["Share your event, date, audience, format, and budget range.", "Discuss topic fit, logistics, and the session outline.", "Agree on the booking details and prepare the session."],
    cta: "Book a talk",
  },
  {
    id: "hiring",
    title: "Developer advocacy / roles",
    offer: "I’m open to full-time developer advocate and software engineering roles where building useful tools and helping developers succeed go together.",
    deliverables: ["Software and developer tool development", "Practical developer education and example applications", "Technical content and developer feedback"],
    process: ["Share the company, role, and what your team needs.", "Discuss the work, expectations, and mutual fit.", "Agree on the next step in your hiring process."],
    cta: "Discuss a role",
  },
];
