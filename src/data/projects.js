import { BrainCircuit, Bot, CarFront } from "lucide-react";

export const projects = [
  {
    number: "01",
    name: "ACINA",
    subtitle: "AI CONTRACT INTELLIGENCE AND NEGOTIATION ASSISTANT",
    category: "AI / FULL-STACK",
    description:
      "An academic project exploring AI-assisted contract workflows. It combines a React dashboard and Express API with PDF text extraction, MongoDB persistence, BERT-based classification, and Groq-powered contract chat.",
    technologies: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "Python",
      "BERT",
      "Groq API",
    ],
    icon: BrainCircuit,
    theme: "acina",
    featured: "CONTRACT INTELLIGENCE",
    visualLabel: "PDF EXTRACTION / BERT CLASSIFICATION / GROQ CHAT",
    github: "https://github.com/SyedZaki03/ACINA",
    caseStudy: "/projects/acina/",
  },
  {
    number: "02",
    name: "JARVIS",
    subtitle: "AI-POWERED PERSONAL ASSISTANT",
    category: "AI / AUTOMATION",
    description:
      "A local-first Windows assistant connecting a React dashboard and FastAPI backend to Ollama. It brings together developer and computer tools, optional voice and vision, local memory, and approval-gated actions.",
    technologies: [
      "Python",
      "FastAPI",
      "React",
      "Ollama",
      "Faster Whisper (optional)",
      "MongoDB (optional)",
    ],
    icon: Bot,
    theme: "jarvis",
    featured: "LOCAL-FIRST AI",
    visualLabel: "OLLAMA / LOCAL MEMORY / APPROVAL-GATED ACTIONS",
    github: "https://github.com/SyedZaki03/JARVIS",
  },
  {
    number: "03",
    name: "Car Rental System",
    subtitle: "MERN CAR RENTAL APPLICATION",
    category: "FULL-STACK DEVELOPMENT",
    description:
      "A MERN car-rental application with a React interface and Express API, backed by MongoDB and Mongoose models for cars, users, and bookings.",
    technologies: [
      "React",
      "Redux",
      "Ant Design",
      "Node.js",
      "Express",
      "MongoDB + Mongoose",
    ],
    icon: CarFront,
    theme: "carrental",
    featured: "MERN STACK",
    visualLabel: "CARS / USERS / BOOKINGS",
    github: "https://github.com/SyedZaki03/Car-Rental-System",
  },
];
