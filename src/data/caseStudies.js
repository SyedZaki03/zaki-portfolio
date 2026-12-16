export const caseStudies = {
  jarvis: {
    label: "LOCAL-FIRST AI / WINDOWS",
    title: "JARVIS: Local AI Desktop and Developer Assistant",
    intro:
      "JARVIS brings together local model chat, developer and computer tools, and approval-gated actions in a React and TypeScript dashboard backed by FastAPI and Ollama.",
    overview:
      "JARVIS is an active-development desktop and developer assistant documented as a React and TypeScript dashboard backed by a FastAPI service and local Ollama models. Its repository also contains an agent workflow, developer and computer tools, optional voice and vision, and local memory.",
    overviewNote:
      "Ollama and compatible models must be installed locally. Some desktop automation and speech features are Windows-specific; network access is still used for web tasks and initial model downloads.",
    problem: {
      eyebrow: "02 / MOTIVATION",
      title: "Problem and motivation",
      body:
        "The project explores bringing local model chat, developer workflows, and computer tools together in one assistant. The repository does not document user research or measured requirements, so this page describes the project scope rather than claiming validated user needs.",
    },
    solution: {
      eyebrow: "03 / APPROACH",
      title: "Solution",
      body:
        "The React dashboard sends prompts to the FastAPI backend. An agent orchestrator can use conversation and memory context to plan a task, select a registered tool, check its permission level, execute it, observe the result, and verify or revise the plan. Ollama supplies the local language-model provider.",
    },
    features: [
      {
        title: "Local model chat",
        description:
          "Uses Ollama models installed on the user's machine. A model router selects configured coding, general, or default models based on the request.",
      },
      {
        title: "Developer tools",
        description:
          "Includes documented workspace inspection, source reading and search, and development workflows.",
      },
      {
        title: "Computer tools",
        description:
          "The repository includes tools for file operations, applications, terminal work, and browser automation.",
      },
      {
        title: "Approval-gated actions",
        description:
          "Tool permissions distinguish safe, confirmation-required, and dangerous actions; dangerous actions are disabled by default.",
      },
      {
        title: "Optional voice and vision",
        description:
          "Optional voice uses Faster Whisper and Windows speech synthesis. Optional vision supports screenshot analysis with a configured local vision model.",
      },
      {
        title: "Local memory",
        description:
          "Supports local JSON persistence, with optional MongoDB storage.",
      },
    ],
    architecture: [
      { title: "Interface", detail: "React and TypeScript dashboard" },
      { title: "API", detail: "FastAPI backend" },
      {
        title: "Model layer",
        detail: "Ollama provider with request-based local model routing",
      },
      {
        title: "Agent workflow",
        detail: "Plan, check permissions, execute tools, observe, then verify or re-plan",
      },
      {
        title: "Persistence",
        detail: "Local JSON memory with optional MongoDB",
      },
    ],
    architectureCaption:
      "The documented flow keeps model access and tool registration behind backend interfaces; local model installation and optional services remain deployment prerequisites.",
    details: [
      {
        eyebrow: "07 / AI INTEGRATION",
        title: "Assistant capabilities",
        body:
          "The chat API calls an orchestrator backed by Ollama. The model router checks installed models and chooses from configured coding, general, or default models, falling back to the configured default when a selected model is unavailable. Model names and quality depend on local configuration.",
      },
      {
        eyebrow: "08 / SECURITY & PRIVACY",
        title: "Verified safeguards",
        body:
          "The backend defaults to loopback access; remote API clients can be required to provide a bearer token. Tool actions pass through permission checks, confirmation tokens are short-lived and single-use, dangerous actions are disabled by default, and an automation kill switch is implemented. Local inference does not mean every feature is offline: web tasks and model downloads need network access.",
      },
    ],
    reflection: {
      eyebrow: "09 / ENGINEERING NOTES",
      title: "Technical decisions and learnings",
      body:
        "The repository documents a provider abstraction for Ollama, a separate permission policy for tool execution, and optional persistence and voice/vision modules. These choices make local setup, model availability, and Windows-specific capabilities explicit. The project documentation does not include a personal retrospective or evaluation results, so none are claimed here.",
    },
  },
  "car-rental": {
    label: "FULL-STACK / CAR RENTAL",
    title: "Car Rental System",
    intro:
      "A React, Express, and MongoDB car-rental application with vehicle browsing, time-slot booking, and admin-facing fleet management.",
    overview:
      "Car Rental System is a learning project with a React client, Express API, and MongoDB/Mongoose models for cars, users, and bookings. Its documented client includes vehicle browsing, booking, user booking history, and admin-facing vehicle management screens.",
    overviewNote:
      "The repository documents implemented screens and API/data models, but does not publish user research or measured product outcomes.",
    problem: {
      eyebrow: "02 / MOTIVATION",
      title: "Problem and motivation",
      body:
        "The project is framed as a web application for browsing cars and arranging rental bookings. No separate user study or business requirements document is available, so this case study sticks to workflows demonstrated by the repository.",
    },
    solution: {
      eyebrow: "03 / APPROACH",
      title: "Solution",
      body:
        "The React client loads car inventory from the Express API and provides date/time selection for bookings. The booking screen calculates an hourly total, supports an optional driver selection, and includes a Stripe Checkout integration. Admin-facing pages add, edit, and delete car records; users can view their booking history.",
    },
    features: [
      {
        title: "Browse availability",
        description:
          "Loads car records and filters the displayed inventory against selected booking time ranges.",
      },
      {
        title: "Book a vehicle",
        description:
          "Selects a car and time range, calculates hours and rental cost, and supports an optional driver selection.",
      },
      {
        title: "Booking history",
        description:
          "The user bookings screen displays the car, time range, hours, amount, transaction identifier, and booking date.",
      },
      {
        title: "Vehicle management",
        description:
          "Admin-facing pages and car API routes support adding, editing, and deleting vehicle records.",
      },
      {
        title: "Registration and login",
        description:
          "The client and API include registration and login flows; this is not presented as hardened authentication.",
      },
      {
        title: "Payment integration",
        description:
          "Stripe Checkout is present in the booking flow. Production payment readiness is not asserted.",
      },
    ],
    architecture: [
      {
        title: "Client",
        detail: "React 18, React Router, Redux, Ant Design, and Axios",
      },
      {
        title: "API",
        detail: "Node.js and Express routes for cars, users, and bookings",
      },
      {
        title: "Database",
        detail: "MongoDB with Mongoose models for cars, users, and bookings",
      },
      {
        title: "Booking record",
        detail: "Car/user references, time slot, hours, amount, transaction ID, and driver selection",
      },
    ],
    architectureCaption:
      "The client uses the Express API to read inventory and submit user and booking operations; MongoDB models hold the corresponding records.",
    details: [
      {
        eyebrow: "07 / WORKFLOWS",
        title: "Renter and administrator flows",
        body:
          "Renter routes cover registration, login, car browsing, booking, and the user's bookings. Admin-facing routes provide a panel and add/edit car screens, while the car API exposes create, update, and delete operations. The source does not establish server-side role-based authorization for those management actions.",
      },
      {
        eyebrow: "08 / IMPLEMENTATION NOTES",
        title: "Authentication and deployment limits",
        body:
          "Registration and login are implemented, but the client route guard relies on a user value in localStorage. The repository README warns that the login implementation needs security review and that backend credentials are embedded in source; it explicitly says not to deploy the repository as-is. No security or live-payment guarantee is implied.",
      },
    ],
    reflection: {
      eyebrow: "09 / ENGINEERING NOTES",
      title: "Technical decisions and learnings",
      body:
        "The source separates React route screens, Express resource routes, and Mongoose data models. Car records include hourly rates and booked time slots, while booking records track time, totals, and transaction identifiers. The available documentation does not include a personal challenge retrospective or evaluation results.",
    },
  },
};
