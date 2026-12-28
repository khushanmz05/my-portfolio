export type CaseStudySection = {
  label: string;
  title: string;
  body?: string;
  bullets?: string[];
  wide?: boolean;
};

export type CaseStudyFocus = {
  title: string;
  body: string;
};

export type CaseStudy = {
  slug: string;
  label: string;
  summary: string;
  sections: CaseStudySection[];
  focus: CaseStudyFocus[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "shadowlens",
    label: "Full-stack and AI, Solo",
    summary:
      "An audit platform for workplace AI use. It reads conversations with AI assistants, flags privacy leaks and risky requests, and lets a person decide what really happened.",
    sections: [
    {
      label: "The project",
      title: "What are people telling their AI assistant?",
      body: "Someone pastes a customer's details into a chatbot and nobody notices. ShadowLens gives a company a daily list of the conversations that need a look, how serious each one is and why. The conversations in the picture are made up.",
    },
    {
      label: "Human review",
      title: "The model suggests, a person decides",
      body: "A prediction never counts as an incident on its own. An admin reads the conversation and marks it as a confirmed incident or a false alarm. Every verdict is kept, with who gave it and when.",
    },
    {
      label: "My contribution",
      title: "I'm building all of it",
      bullets: [
        "A React and TypeScript dashboard for reviewing conversations, tracking incidents and exporting PDF reports.",
        "A FastAPI and SQLite backend with organisations, teams, invitations and permissions for each manager.",
        "Privacy rules in the product itself: managers don't see conversation text by default, every view is logged and old text is deleted on a schedule.",
        "An API with revocable keys, so other systems can send conversations in.",
        "Versioned prompts and settings, so every result shows exactly which setup produced it.",
      ],
      wide: true,
    },
    {
      label: "Testing the model",
      title: "Six leaks found, one missed",
      body: "I labelled 40 conversations by hand, including 10 I wrote because real leaks were rare in the public sample. The model in use found six of the seven privacy leaks and raised no false alarms. It's a small test, and I need more examples before I trust the numbers.",
    },
    {
      label: "The hard part",
      title: "Confidently wrong",
      body: "The leak it missed was a medical record, scored at only 9%, so moving the threshold wouldn't have caught it. I ran ten models on the same conversations. Only one found it, and that one raised three false alarms and cost 26 times as much.",
    },
  ],
    focus: [
    {
      title: "People decide",
      body: "The classifier proposes and an admin confirms. The wording never mixes the two up.",
    },
    {
      title: "Privacy by default",
      body: "Access is limited, logged and separated by organisation, and text expires.",
    },
    {
      title: "Built to be checked",
      body: "More than 500 automated tests cover the backend, from permissions to deletion.",
    },
  ],
  },
  {
    slug: "sensai",
    label: "Local AI, Team of 4",
    summary:
      "A local-first AI assistant with streaming chat, schema-validated JSON, guarded file access, MCP tools, web search and a FastAPI console — all running on models you host yourself.",
    sections: [
    {
      label: "The project",
      title: "An assistant that stays on your machine",
      body: "Sensai started from a simple constraint: useful AI tooling should not require sending every document and question to a vendor. The assistant runs against Ollama locally, streams answers to a CLI or browser, and keeps its own session state in SQLite.",
    },
    {
      label: "The surface area",
      title: "One engine, several ways in",
      body: "A terminal client and a FastAPI web service share the same core chat engine, configuration and storage. The web app adds a chat interface, an observability dashboard, prompt versioning and artifact history without duplicating model logic.",
    },
    {
      label: "My contribution",
      title: "Search, evaluation and attack testing",
      bullets: [
        "Built the document search: splitting files into chunks, creating embeddings locally and storing them in SQLite.",
        "Combined keyword and vector search, then had the model rerank the passages and drop irrelevant ones.",
        "Built an evaluator that scores answers for relevance and coherence and flags claims the sources don't support.",
        "Added a semantic cache that reuses the answer when a similar question comes up again.",
        "Built automated prompt optimization and a suite of attacks, and covered the work with automated tests.",
      ],
      wide: true,
    },
    {
      label: "How it is built",
      title: "Local models, explicit boundaries",
      body: "The browser never chooses an outbound model host. The server fixes the Ollama URL, validates every tool call, bounds file reads to an approved workspace and requires a separate flag before any file can be created. Search snippets and tool results enter the conversation as evidence, not as instructions.",
    },
    {
      label: "The hard part",
      title: "My first fix wasn't enough",
      body: "A document can hide instructions for the model. I wrote 13 attacks that do this, then changed how documents reach the model, marking them as untrusted. The small test model still followed some of them. It showed me that separating documents from instructions helps the design, but can't be the only defence.",
    },
  ],
    focus: [
    {
      title: "Local-first by default",
      body: "Models, sessions, artifacts and prompts stay on the machine running the assistant.",
    },
    {
      title: "Schemas over hope",
      body: "Structured responses are validated locally and retried within a bounded budget.",
    },
    {
      title: "Tools with edges",
      body: "File access, MCP calls and search providers are allowlisted, bounded and operator-approved.",
    },
  ],
  },
  {
    slug: "dashboard",
    label: "Full-stack, Team of 2",
    summary:
      "A self-hosted workspace for weather, GitHub activity and RSS feeds, with real accounts, per-user widgets, independent refresh timers and a Docker deployment.",
    sections: [
    {
      label: "The project",
      title: "A dashboard you configure, not one you inherit",
      body: "Dashboard lets each account choose the services it needs and build its own board. Weather, GitHub and RSS are split into nine widget types, and every widget keeps its own configuration and refresh interval.",
    },
    {
      label: "My contribution",
      title: "The server, and parts of the interface",
      bullets: [
        "Built the Node server and its API, with SQLite storing accounts, services and widgets.",
        "Wrote registration, sessions, GitHub sign-in and account linking.",
        "Fetched weather, GitHub and RSS data on the server and validated each widget's settings.",
        "Built the first version of the widget controls, and later the settings form and account menu.",
        "Split the app into separate Docker services and fixed accessibility and performance problems found by Lighthouse.",
      ],
      wide: true,
    },
    {
      label: "Architecture",
      title: "Small stack, clear responsibilities",
      body: "The browser owns views, forms and refresh schedules. A Node server owns accounts, sessions, OAuth, subscriptions and external provider calls. SQLite stores users, service credentials, widgets and order. Docker Compose packages the app and database behind Nginx.",
    },
    {
      label: "The hard part",
      title: "Failure is a first-class state",
      body: "Widgets depend on services outside our control. A failed refresh keeps the last valid result and labels it as stale instead of blanking the card. An expired session closes dialogs, cancels timers and returns to sign-in. A GitHub authorization error offers reconnection rather than silently retrying forever.",
    },
  ],
    focus: [
    {
      title: "Real authentication",
      body: "Password accounts, confirmation codes, cookie sessions and GitHub OAuth with linking safeguards.",
    },
    {
      title: "Independent widgets",
      body: "Nine widget types across three services, each with its own configuration and refresh cycle.",
    },
    {
      title: "Measured quality",
      body: "Desktop and mobile Lighthouse performance and accessibility scores reached 100/100.",
    },
  ],
  },
  {
    slug: "livedrop",
    label: "Full-stack, Solo",
    summary:
      "A shop for timed product drops, with live stock, a countdown to each release and a Buy now checkout that can't sell the same last item twice.",
    sections: [
    {
      label: "The project",
      title: "A shop where timing matters",
      body: "Livedrop is inspired by hype drops: limited stock that goes on sale at a set time. Every product has a drop time and a stock count. Before the drop it sits under Coming Soon with a countdown. After it, people can buy until the stock runs out.",
    },
    {
      label: "My contribution",
      title: "Everything, from the data to the interface",
      bullets: [
        "Built a product page that listens to Firestore, so stock changes appear without a reload.",
        "Wrote the countdown that takes a drop from upcoming to live to ended.",
        "Added accounts with Firebase Authentication and a cart that survives a reload.",
        "Built an admin page to add, edit and delete products, or import many at once from a JSON file that is checked before anything is uploaded.",
        "Added product search and a feed of the latest purchases to the homepage.",
      ],
      wide: true,
    },
    {
      label: "The hard part",
      title: "Two buyers, one item left",
      body: "The stock on someone's screen can be out of date by the time they pay. Buy now runs a Firestore transaction that reads the current stock again, stops if nothing is left and otherwise takes one. If two people go for the last item together, only one purchase goes through.",
    },
    {
      label: "What I would change",
      title: "One checkout, on the server",
      body: "The cart has its own checkout, which doesn't go through that transaction, so only Buy now protects the stock. I would move both to a single checkout on the server. Payment is simulated: the form checks the card details but never sends, stores or charges them.",
    },
  ],
    focus: [
    {
      title: "Live data",
      body: "Firestore listeners keep products and stock current on every open product page.",
    },
    {
      title: "Safe stock",
      body: "A transaction checks the stock again at the moment of purchase.",
    },
    {
      title: "Simple admin",
      body: "Products can be managed one at a time or imported together from a file.",
    },
  ],
  },
  {
    slug: "mytorch",
    label: "Machine learning, Team of 2",
    summary:
      "A neural-network library and chess-position analyzer written from scratch with NumPy — no PyTorch, TensorFlow or hidden framework doing the work.",
    sections: [
    {
      label: "The project",
      title: "A neural network you can read end to end",
      body: "MyTorch implements dense layers, ReLU, sigmoid, tanh, softmax cross-entropy, mini-batch SGD, Adam, inverted dropout, L2 weight decay and early stopping directly in NumPy. The same library powers a CLI that classifies chess positions as nothing, check or checkmate for either side.",
    },
    {
      label: "My contribution",
      title: "Helping shape the architecture",
      body: "This was a project for two. I helped with the architecture, and my teammate made the commits you'll find on GitHub.",
    },
    {
      label: "The data",
      title: "Turning a FEN into 781 numbers",
      body: "Each position becomes twelve one-hot piece planes over 64 squares, plus active colour, four castling rights and eight en-passant file values. The halfmove clock and fullmove number are deliberately excluded. Duplicate inputs were removed before an approximately 80/20 split within each class.",
      bullets: [
        "572,450 training positions after preparation.",
        "143,109 held-out test positions.",
        "7,460 duplicate positions removed before splitting.",
      ],
    },
    {
      label: "Training",
      title: "Two hidden layers, one honest checkpoint",
      body: "The reported run uses 128 and 64 hidden units with ReLU, dropout at 0.05, Adam at a 0.001 learning rate, L2 decay and early stopping on an internal 15% validation split. The best checkpoint landed at epoch 28 of 30.",
    },
    {
      label: "Results",
      title: "85.43% on data the model never saw",
      body: "The supplied model reaches 85.53% validation accuracy and 85.43% on the held-out test set. Batched prediction over the full test file averages 0.0029 ms per position. The project documents the benchmark method rather than presenting a single flattering number.",
    },
    {
      label: "What I learned",
      title: "Reproducibility is part of the model",
      body: "The dataset preparation, architecture config, training command and benchmark are all checked in. That makes the result repeatable and makes the limits visible: overall accuracy does not prove equal performance across every class.",
    },
  ],
    focus: [
    {
      title: "From first principles",
      body: "Forward passes, gradients, optimizers and dropout implemented directly in NumPy.",
    },
    {
      title: "Reproducible split",
      body: "A seeded preparation script removes duplicates and holds out a clean test set.",
    },
    {
      title: "Honest measurement",
      body: "Validation accuracy, held-out accuracy and batched latency reported separately.",
    },
  ],
  },
  {
    slug: "raytracer",
    label: "3D rendering, Team project",
    summary:
      "A C++ ray-tracing engine that renders scenes by simulating how light interacts with objects, materials, shadows and reflections.",
    sections: [
    {
      label: "The project",
      title: "Rendering 3D scenes from a text description",
      body: "Raytracer receives a scene description, creates the objects and materials defined in that scene, and renders an image by tracing rays from the camera through each pixel. The engine supports geometric primitives, materials, lighting, shadows and reflections.",
    },
    {
      label: "My contribution",
      title: "The scene-file parser",
      body: "I worked on the parser responsible for reading the scene description and converting its contents into structured data the rendering pipeline could use.",
      bullets: [
        "Read and interpreted scene-description data from input files.",
        "Converted parsed values into structured scene information.",
        "Connected file-based configuration with the rendering pipeline.",
        "Collaborated within a team codebase using Git workflows.",
      ],
      wide: true,
    },
    {
      label: "The hard part",
      title: "Bad input should fail clearly",
      body: "A renderer is only as good as the scene it receives. The parser had to reject malformed values, handle optional properties and keep error messages useful enough that a teammate could fix the scene file without reading the parser source.",
    },
    {
      label: "Object-oriented design",
      title: "Keeping scene components modular",
      body: "The engine uses an object-oriented architecture for primitives, materials and rendering behaviour. The parser's job was to produce data that fit those abstractions cleanly, without leaking file-format details into the renderer.",
    },
  ],
    focus: [
    {
      title: "Parsing and validation",
      body: "A scene-description format becomes reliable structured data for the rest of the application.",
    },
    {
      title: "Object-oriented design",
      body: "A modular C++ architecture represents scene objects, materials and rendering behaviour.",
    },
    {
      title: "Team development",
      body: "One component of a larger rendering system, integrated with shared code and Git workflows.",
    },
  ],
  },
  {
    slug: "zappy",
    label: "Network game, Team of 4",
    summary:
      "A network-driven game where AI clients compete to survive and evolve on a shared map. I built the real-time graphical client in C++ with SFML.",
    sections: [
    {
      label: "The project",
      title: "A shared world driven by a network server",
      body: "Zappy is a multiplayer network game in which teams of AI clients compete on a resource-filled map. The server maintains the game state, while the graphical client presents that changing state visually in real time.",
    },
    {
      label: "My contribution",
      title: "GUI development in C++ and SFML",
      bullets: [
        "Built the graphical client using C++ and SFML.",
        "Rendered the map, players, resources and game entities.",
        "Displayed live player information, levels, positions, teams, orientation and inventory.",
        "Interpreted server-provided game data to keep the interface synchronized with the shared world state.",
      ],
      wide: true,
    },
    {
      label: "The hard part",
      title: "Making a changing world legible",
      body: "The GUI receives a stream of state changes rather than a finished scene. The challenge was turning that protocol into a stable visual hierarchy: what the player needs to see at a glance, what belongs in a detail panel, and how to keep the map readable as more entities appear.",
    },
    {
      label: "Team development",
      title: "One client inside a larger system",
      body: "The graphical client had to stay in step with a server and AI clients built by other team members. That meant agreeing on protocol behaviour, isolating rendering from networking, and testing against a live server rather than a mock.",
    },
  ],
    focus: [
    {
      title: "Real-time rendering",
      body: "A visual interface that presents a changing map and entity state clearly during gameplay.",
    },
    {
      title: "State synchronization",
      body: "Server-provided information becomes a consistent, understandable visual representation.",
    },
    {
      title: "Team development",
      body: "A client integrated into a four-person project and the wider game architecture.",
    },
  ],
  },
];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((caseStudy) => caseStudy.slug === slug);
}
