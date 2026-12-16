export interface CaseStudyMetric {
  label: string;
  value: string;
  context: string;
}

export interface CaseStudyDiagramNode {
  id: string;
  label: string;
  detail: string;
}

export interface CaseStudy {
  slug: string;
  index: string;
  title: string;
  category: string;
  role: string;
  timeframe: string;
  summary: string;
  headlineMetric: string;
  stack: string[];
  links: { label: string; href: string }[];
  problem: string[];
  whyExistingInsufficient: string[];
  approach: string[];
  architectureSummary: string;
  architectureFlow: CaseStudyDiagramNode[];
  decisions: { title: string; detail: string }[];
  tradeOffs: { title: string; detail: string }[];
  whatBroke: string[];
  whatILearned: string[];
  benchmarks: CaseStudyMetric[];
  benchmarkEnvironment: string;
  limitations: string[];
  whatsNext: string[];
  references: { label: string; href: string }[];
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "flockml",
    index: "01",
    title: "FlockML",
    category: "Distributed AI Inference Infrastructure",
    role: "Creator & Systems Architect",
    timeframe: "2025 — 2026",
    summary:
      "An experimental distributed AI inference runtime exploring model partitioning, bounded backpressure, and encrypted worker communication—alongside a 38KB Rust/Wasm edge core.",
    headlineMetric: "30-layer SmolLM2-135M split · 43/43 tests passing",
    stack: ["Rust", "WebAssembly", "TLS 1.3 / mTLS", "OpenAI-compatible REST & SSE", "Bounded Queues"],
    links: [
      { label: "FlockML Docs", href: "/flock-ml/docs" },
      { label: "GitHub", href: "https://github.com/supratim1609" },
      { label: "Engineering Article", href: "/blog/escaping-the-js-heap" },
    ],
    problem: [
      "Running modern language models typically forces a binary choice: rent expensive centralized GPU clusters or squeeze quantized weights onto a single local device until memory runs out.",
      "FlockML started as an engineering investigation into whether an inference runtime could partition a transformer model across cooperating worker nodes over standard TLS-secured networks, while keeping client/edge overhead minimal."
    ],
    whyExistingInsufficient: [
      "Heavyweight distributed inference stacks (such as vLLM or multi-node PyTorch pipelines) assume datacenter-grade InfiniBand/NVLink interconnects and homogeneous GPU clusters.",
      "Browser and edge runtimes like ONNX Web (~5MB C++ runtime) or TensorFlow.js (~30MB JS heap overhead) introduce substantial garbage collection pauses and payload bloat for lightweight workers."
    ],
    approach: [
      "Implemented an experimental pipeline-parallel runtime tested on SmolLM2-135M, splitting its 30 transformer layers across two partitions (Worker A and Worker B) behind an OpenAI-compatible REST and Server-Sent Events (SSE) coordinator.",
      "Secured inter-node transport with TLS 1.3 and mutual TLS (mTLS), and enforced bounded queues with explicit backpressure so slow downstream partitions cannot cause unbounded memory growth at the coordinator."
    ],
    architectureSummary:
      "Client requests arrive at the coordinator's OpenAI-compatible REST/SSE endpoint, pass through a bounded admission queue, and stream intermediate hidden-state activations from Partition 1 (layers 0–14) to Partition 2 (layers 15–29) over mTLS before tokens stream back.",
    architectureFlow: [
      {
        id: "client",
        label: "Client (REST / SSE)",
        detail: "OpenAI-compatible /v1/chat/completions interface streaming tokens via SSE."
      },
      {
        id: "coordinator",
        label: "Coordinator & Bounded Queue",
        detail: "Admits requests up to queue capacity; applies backpressure instead of OOM."
      },
      {
        id: "worker-a",
        label: "Partition 1 (Layers 0–14)",
        detail: "Executes embedding + first 15 SmolLM2-135M layers; forwards activations over mTLS."
      },
      {
        id: "worker-b",
        label: "Partition 2 (Layers 15–29)",
        detail: "Executes remaining 15 layers + LM head; streams logits/tokens back to coordinator."
      }
    ],
    decisions: [
      {
        title: "OpenAI-compatible REST & SSE surface",
        detail: "Exposing standard /v1 endpoints and SSE token streaming meant existing SDKs and curl clients could test the distributed runtime without custom client libraries."
      },
      {
        title: "TLS 1.3 & mutual TLS between partitions",
        detail: "Intermediate activations carry semantic signal; encrypting and mutually authenticating worker-to-worker links prevents untrusted nodes from joining a pipeline."
      },
      {
        title: "Bounded queues and explicit backpressure",
        detail: "Unbounded in-memory queues mask overload until a node crashes. Bounding queue depth surfaces load early and protects tail latency."
      },
      {
        title: "Zero-copy Rust/Wasm linear memory for edge experiments",
        detail: "For browser-side tensor experiments, sharing a typed view over Wasm linear memory avoided JS heap allocations and reduced mapping overhead from 36.0 ms to under 1.0 ms."
      }
    ],
    tradeOffs: [
      {
        title: "Pipeline parallelism vs. single-node latency",
        detail: "Splitting a 135M-parameter model across two partitions reduces per-node memory footprint, but network serialization of intermediate activations adds latency compared to single-node execution."
      },
      {
        title: "Deterministic 2-partition split vs. dynamic scheduling",
        detail: "A fixed 30-layer split (15 + 15) made correctness testing and backpressure verification tractable before attempting dynamic layer placement."
      }
    ],
    whatBroke: [
      "Early browser-based tensor prototypes allocated Float32Array intermediates on the V8 heap, triggering 100ms+ stop-the-world GC pauses during tight loops.",
      "Without bounded queues between partitions, bursty concurrent requests queued activations in memory faster than Partition 2 could drain them."
    ],
    whatILearned: [
      "Distributed inference is dominated by activation serialization, tail latency, and backpressure—not raw FLOPS.",
      "Separating verified experimental results from production claims is essential: a 2-partition SmolLM2-135M prototype proves correctness and memory partitioning, not cloud-scale throughput."
    ],
    benchmarks: [
      {
        label: "Model Partitioning",
        value: "30 layers / 2 partitions",
        context: "SmolLM2-135M split across two worker partitions with OpenAI-compatible SSE streaming."
      },
      {
        label: "Verification Suite",
        value: "43 / 43 tests passed",
        context: "Current FlockML verification suite covering partitioning, transport, and queue behavior."
      },
      {
        label: "Edge Core Size",
        value: "38 KB Wasm",
        context: "Rust-compiled WebAssembly tensor core; zero-copy view cut mapping from 36.0 ms to <1.0 ms."
      }
    ],
    benchmarkEnvironment:
      "Experimental single-machine and two-partition local network setup using SmolLM2-135M. Intended to validate correctness, memory partitioning, mTLS transport, and backpressure—not a production distributed GPU cloud.",
    limitations: [
      "Experimental implementation: validated on SmolLM2-135M (30 layers across 2 partitions), not multi-billion-parameter production models.",
      "Single-node execution remains faster than 2-partition distributed execution for small models due to network/serialization overhead.",
      "Dynamic fault recovery and elastic worker rebalancing across WAN links remain unproven."
    ],
    whatsNext: [
      "Quantifying memory-vs-latency crossover points on larger models where single-node VRAM is exhausted.",
      "Completing WebGPU WGSL compute shader integration for parallel attention blocks."
    ],
    references: [
      { label: "The Road to FlockML (Engineering Post)", href: "/blog/escaping-the-js-heap" },
      { label: "FlockML Documentation", href: "/flock-ml/docs" }
    ]
  },
  {
    slug: "rivet",
    index: "02",
    title: "Rivet",
    category: "High-Performance Dart Backend Framework",
    role: "Creator & Maintainer",
    timeframe: "2025 — Present",
    summary:
      "A high-performance, multi-isolate Dart backend framework with a prefix trie router, zero-bloat middleware pipeline, and Shelf compatibility.",
    headlineMetric: "35,786 req/s (4.15x faster than Shelf in benchmark)",
    stack: ["Dart", "Multi-Isolate Runtime", "Trie Router", "WebSockets", "Shelf Adapter"],
    links: [
      { label: "Rivet Landing", href: "https://supratim1609.github.io/rivet_landing/" },
      { label: "Architecture Post", href: "/blog/rivet-the-fastest-dart-backend-framework-and-the-start-of-a-true-full-stack-dart-future" },
    ],
    problem: [
      "Flutter teams routinely maintain one codebase in Dart for mobile and a second codebase in Node.js, Go, or Python for backend services, duplicating models, validation rules, and mental context.",
      "Existing Dart backend options were either too barebones for structured APIs (Shelf) or heavily opinionated and coupled to specific codegen/ORM workflows (Serverpod)."
    ],
    whyExistingInsufficient: [
      "Shelf is minimal and composable, but its default single-isolate model and linear/regex-heavy routing patterns leave throughput on the table under multi-core load.",
      "Switching languages to Node.js or Go breaks end-to-end type sharing with Flutter clients."
    ],
    approach: [
      "Designed Rivet around a prefix trie router to avoid regex backtracking per request, paired with an Express-style developer API and out-of-the-box multi-isolate scaling across CPU cores.",
      "Built a Shelf adapter so teams can reuse existing Shelf middleware (CORS, JWT, rate limiting) without rewriting their ecosystem."
    ],
    architectureSummary:
      "Incoming HTTP connections are distributed across Dart isolates, matched against a compiled prefix trie router, passed through typed middleware, and handled with minimal per-request allocation.",
    architectureFlow: [
      {
        id: "isolates",
        label: "Multi-Isolate Listeners",
        detail: "Spawns isolate workers across CPU cores using shared-port HTTP binding."
      },
      {
        id: "trie",
        label: "Trie-Based Router",
        detail: "O(k) path segment lookup without per-request regex evaluation."
      },
      {
        id: "middleware",
        label: "Middleware & Shelf Adapter",
        detail: "JWT, CORS, sessions, rate limiting, and 100+ Shelf packages."
      },
      {
        id: "handler",
        label: "Typed Handler / WebSocket",
        detail: "Async response serialization and built-in WebSocket upgrade support."
      }
    ],
    decisions: [
      {
        title: "Prefix trie routing instead of regex scanning",
        detail: "Path matching scales with URL segment length rather than total route count, keeping routing predictable as APIs grow."
      },
      {
        title: "Multi-isolate concurrency by default",
        detail: "Dart's single-threaded isolate model leaves CPU cores idle unless explicitly spawned; Rivet handles multi-core worker distribution out of the box."
      },
      {
        title: "Shelf compatibility adapter",
        detail: "Eliminates the cold-start ecosystem problem by letting developers plug in existing Shelf middleware."
      }
    ],
    tradeOffs: [
      {
        title: "Custom routing & HTTP plumbing vs. wrapping Shelf",
        detail: "Building a dedicated router and request/response pipeline required more upfront engineering, but avoided Shelf's per-request overhead."
      },
      {
        title: "Isolate memory isolation vs. shared-memory state",
        detail: "Because Dart isolates do not share mutable heap memory, in-memory rate limits or caches require explicit message passing or external stores like Redis."
      }
    ],
    whatBroke: [
      "Early route parameter parsing allocated intermediate lists on every request, creating GC churn under sustained load.",
      "Middleware error propagation across async isolate boundaries required explicit zone/try-catch boundaries to avoid silent connection drops."
    ],
    whatILearned: [
      "Micro-allocations in the hot path (headers, path splitting, closure captures) matter more than raw language speed in HTTP frameworks.",
      "Developer adoption depends as much on familiarity (Express-style ergonomics, Shelf adapter) as on raw req/s."
    ],
    benchmarks: [
      {
        label: "Rivet v1.2.0 Throughput",
        value: "35,786 req/s",
        context: "Measured in Rivet v1.2.0 HTTP benchmark suite with multi-core isolate execution."
      },
      {
        label: "Shelf Baseline",
        value: "8,612 req/s",
        context: "4.15x throughput delta under the same local benchmark conditions."
      },
      {
        label: "Average Latency",
        value: "2.79 ms",
        context: "Reported average request latency in the v1.2.0 benchmark run."
      }
    ],
    benchmarkEnvironment:
      "Reported in the Rivet v1.2.0 release benchmark comparing multi-core Rivet against Shelf on identical local hardware and synthetic HTTP workloads. Real-world database-backed endpoints will be bound by I/O and serialization.",
    limitations: [
      "Published benchmarks measure synthetic HTTP routing/response throughput, not complex database-heavy business logic.",
      "v2.0 features (full decorator DI, backend hot reload, automatic Flutter client generation) are part of the roadmap rather than shipped v1.2.0 primitives."
    ],
    whatsNext: [
      "Finalizing decorator-based routing and validation for Rivet v2.0.",
      "Publishing reproducible wrk/oha benchmark scripts alongside CI runs."
    ],
    references: [
      { label: "Rivet v1.2.0 Release & Benchmarks", href: "/blog/rivet-the-fastest-dart-backend-framework-and-the-start-of-a-true-full-stack-dart-future" },
      { label: "Rivet Project Page", href: "https://supratim1609.github.io/rivet_landing/" }
    ]
  },
  {
    slug: "qr-infrastructure",
    index: "03",
    title: "Production QR Infrastructure",
    category: "High-Concurrency Event & Pass Systems",
    role: "Lead Systems Architect & Engineer",
    timeframe: "2024 — 2026",
    summary:
      "End-to-end registration, cryptographic pass generation, and high-throughput QR verification infrastructure deployed across large-scale live events.",
    headlineMetric: "55,000+ registrations · 47,000+ scans in 3 days",
    stack: ["Flutter", "Node.js", "PostgreSQL / Redis", "Cryptographic QR Payloads", "Cloud Infrastructure"],
    links: [
      { label: "Connect for Architecture Walkthrough", href: "/connect" },
    ],
    problem: [
      "Large physical events experience severe arrival spikes: thousands of attendees queue at gates within narrow 30–60 minute windows, often in venues with congested cellular networks.",
      "Naive QR systems that store a plain database ID and require a synchronous round-trip per scan stall at gates when latency spikes or connectivity drops."
    ],
    whyExistingInsufficient: [
      "Off-the-shelf ticketing tools charge high per-ticket fees, lack custom multi-gate role permissions, and fail when venue Wi-Fi/4G degrades.",
      "Plain-text QR codes are trivial to screenshot, forge, or replay across gates without server-side state."
    ],
    approach: [
      "Separated the system into two distinct operational planes: an asynchronous registration & pass-generation pipeline, and a low-latency gate verification pipeline.",
      "Signed QR payloads cryptographically so scanner apps can validate pass authenticity locally before reconciling check-in state with the backend."
    ],
    architectureSummary:
      "Users register through a web/mobile flow that writes to PostgreSQL and queues signed QR pass generation. At venue gates, Flutter scanner clients verify signatures immediately, check/mark attendance against Redis-backed APIs, and fall back to local queueing if connectivity drops.",
    architectureFlow: [
      {
        id: "registration",
        label: "Registration & Pass Generation",
        detail: "Idempotent registration writes + signed QR pass issuance and delivery."
      },
      {
        id: "gate-app",
        label: "Flutter Gate Scanner",
        detail: "Camera-first continuous scanning with instant local signature verification."
      },
      {
        id: "api-cache",
        label: "Verification API & Redis",
        detail: "Atomic check-in state prevents duplicate entry across concurrent gates."
      },
      {
        id: "reconcile",
        label: "Audit Log & Reconciliation",
        detail: "Durable PostgreSQL event log for attendance analytics and dispute resolution."
      }
    ],
    decisions: [
      {
        title: "Distinguishing separate deployments and metrics",
        detail: "One three-day production event deployment handled 55,000+ registrations and 47,000+ QR scans. Separately, broader QR-pass infrastructure work across systems spans 200,000+ passes."
      },
      {
        title: "Signed payloads over raw database IDs",
        detail: "Signature verification rejects tampered or invalid codes in <1ms on the device before touching the network."
      },
      {
        title: "Atomic check-in state in Redis",
        detail: "Using atomic check-and-set operations prevented race conditions when multiple volunteers scanned near-simultaneously."
      }
    ],
    tradeOffs: [
      {
        title: "Offline tolerance vs. strict global anti-replay",
        detail: "Allowing offline local verification keeps gates moving during network blackouts, at the cost of a brief window where a duplicated pass could be scanned at two disconnected gates before sync."
      },
      {
        title: "Compact QR density vs. embedded metadata",
        detail: "Keeping payloads minimal improved camera focus speed in low-light venue conditions."
      }
    ],
    whatBroke: [
      "Cheap Android devices at poorly lit gates struggled with high-density QR codes until payload size and error-correction levels were tuned.",
      "Bursty email/pass delivery during registration peaks required decoupled background queues to avoid blocking HTTP registration responses."
    ],
    whatILearned: [
      "Physical-world systems have unforgiving SLAs: a 3-second API stall at a gate creates a 50-person queue.",
      "Hardware constraints (camera autofocus, screen brightness, venue 4G congestion) are first-class architecture inputs."
    ],
    benchmarks: [
      {
        label: "3-Day Event Deployment",
        value: "55,000+ registrations",
        context: "Production event registration volume handled end-to-end."
      },
      {
        label: "Gate Verification Volume",
        value: "47,000+ QR scans",
        context: "Verified gate scans processed during the three-day production event."
      },
      {
        label: "Broader Pass Infrastructure",
        value: "200,000+ QR passes",
        context: "Cumulative QR-pass infrastructure experience across separate production deployments."
      }
    ],
    benchmarkEnvironment:
      "Measured from production event logs across separate deployments: the 55,000+ registrations and 47,000+ scans belong to a single three-day production event; 200,000+ reflects broader QR-pass infrastructure experience.",
    limitations: [
      "Client/event names and private repository code remain under operational confidentiality.",
      "Strict offline anti-replay across disconnected gates requires local mesh or pre-partitioned gate lists."
    ],
    whatsNext: [
      "Publishing a reference architecture write-up on offline-resilient gate verification."
    ],
    references: [
      { label: "FlutterCon India 2026 Talk Abstract", href: "/#about" }
    ]
  },
  {
    slug: "bloc-event-debouncer",
    index: "04",
    title: "bloc_event_debouncer",
    category: "Open Source · Developer Tooling",
    role: "Author & Maintainer",
    timeframe: "2025",
    summary:
      "A lightweight, plug-and-play EventTransformer utility for Flutter BLoC that eliminates noisy event bursts, race conditions, and duplicated debounce boilerplate.",
    headlineMetric: "100+ pub.dev downloads · Zero BLoC rearchitecture",
    stack: ["Dart", "Flutter", "flutter_bloc", "StreamController", "EventTransformer"],
    links: [
      { label: "Engineering Write-Up", href: "/blog/fixing-blocs-event-handling-blind-spot-from-laggy-search-to-streamlined-debounce" },
      { label: "GitHub", href: "https://github.com/supratim1609" },
    ],
    problem: [
      "In Flutter BLoC applications, high-frequency user inputs—search keystrokes, slider drags, scroll triggers—emit rapid-fire events that flood state transitions and trigger redundant API calls or out-of-order UI updates.",
      "Debouncing at the widget/UI layer scatters timing logic across screens and breaks BLoC's single-source-of-truth event pipeline."
    ],
    whyExistingInsufficient: [
      "Writing custom EventTransformer boilerplate with raw RxDart operators in every BLoC file creates duplication and subtle stream subscription bugs.",
      "Trailing-event throttling (emitting the leading event immediately while guaranteeing the final event after the window expires) is awkward to compose repeatedly by hand."
    ],
    approach: [
      "Packaged clean, drop-in debounce and throttle EventTransformers that plug directly into BLoC's `on<Event>(handler, transformer: ...)` API.",
      "Implemented trailing throttle queueing using a StreamController so rapid slider or scroll interactions remain responsive on the first frame while still settling on the final value."
    ],
    architectureSummary:
      "Each transformer wraps the incoming BLoC event stream, applying either a resettable debounce timer or a leading/trailing throttle window before forwarding events to the BLoC's mapper.",
    architectureFlow: [
      {
        id: "ui-events",
        label: "Rapid UI Events",
        detail: "Keystrokes, slider drags, or sensor updates dispatched to BLoC."
      },
      {
        id: "transformer",
        label: "EventTransformer Layer",
        detail: "Applies debounce window or leading/trailing throttle with cleanup on close."
      },
      {
        id: "handler",
        label: "BLoC Event Handler",
        detail: "Receives clean, rate-controlled events without UI-layer timers."
      }
    ],
    decisions: [
      {
        title: "Pipeline-level transformation over widget-level timers",
        detail: "Keeping timing control inside the BLoC transformer makes behavior unit-testable with bloc_test without pumping widget trees."
      },
      {
        title: "Explicit trailing option on throttle",
        detail: "Sliders and continuous gestures need immediate feedback (leading) plus final-position accuracy (trailing)."
      }
    ],
    tradeOffs: [
      {
        title: "Focused API surface vs. full Rx operator suite",
        detail: "Exposing only debounce and throttle transformers keeps the package predictable and easy to adopt, rather than re-exporting dozens of stream combinators."
      }
    ],
    whatBroke: [
      "Early trailing-throttle drafts risked leaking timers or dropping the final queued event when a BLoC closed mid-window; explicit stream completion cleanup resolved this."
    ],
    whatILearned: [
      "Small, sharp developer tools succeed when they fit the host framework's idiomatic extension point (`EventTransformer`) with zero ceremony."
    ],
    benchmarks: [
      {
        label: "Package Adoption",
        value: "100+ downloads",
        context: "Reported adoption on pub.dev at measurement date."
      },
      {
        label: "Integration Footprint",
        value: "1 line per handler",
        context: "Drops into existing on<Event> registrations with no state/event refactoring."
      }
    ],
    benchmarkEnvironment:
      "Adoption figure reflects pub.dev download count at the time of measurement; package behavior is verified via Dart stream/BLoC unit tests.",
    limitations: [
      "Scoped specifically to flutter_bloc's EventTransformer contract; not a general-purpose reactive streams library."
    ],
    whatsNext: [
      "Exploring configurable drop-vs-queue strategies and hydrated_bloc recovery hooks."
    ],
    references: [
      { label: "Fixing BLoC's Event Handling Blind Spot", href: "/blog/fixing-blocs-event-handling-blind-spot-from-laggy-search-to-streamlined-debounce" }
    ]
  }
];

export interface OtherExperiment {
  title: string;
  domain: string;
  description: string;
  technicalHighlight: string;
}

export const OTHER_EXPERIMENTS: OtherExperiment[] = [
  {
    title: "Elections Observer Platform",
    domain: "Offline-First Civic Tech",
    description:
      "Mobile observation platform engineered for democratic reporting in low-connectivity regions.",
    technicalHighlight:
      "Local SQLite persistence with WorkManager background sync, exponential backoff, and payload chunking under network partitions."
  },
  {
    title: "BechoHub Commerce",
    domain: "Commerce Infrastructure",
    description:
      "Commerce infrastructure for merchants covering real-time inventory, payment gateways, and order routing.",
    technicalHighlight:
      "Node.js and PostgreSQL services on AWS with Redis inventory caching and circuit breakers on third-party payment webhooks."
  }
];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return CASE_STUDIES.find((cs) => cs.slug === slug);
}
