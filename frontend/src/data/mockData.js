// Mock Interview Data for InterviewAce AI
// BCA 303 Prompt Engineering Project

export const JOB_ROLES = [
  {
    id: 'frontend',
    title: 'Frontend Developer',
    description: 'HTML5, CSS3, JavaScript, React, Tailwind, Web Performance & DOM',
    icon: 'Layout'
  },
  {
    id: 'backend',
    title: 'Backend Developer',
    description: 'Node.js, Express, REST APIs, Databases, Auth & Server Architecture',
    icon: 'Server'
  },
  {
    id: 'fullstack',
    title: 'Full Stack Developer',
    description: 'End-to-end web apps, API integration, State management & DevOps basics',
    icon: 'Layers'
  },
  {
    id: 'python',
    title: 'Python Developer',
    description: 'Core Python, OOP, Data Structures, Decorators, Web Frameworks & APIs',
    icon: 'FileCode'
  },
  {
    id: 'data-analyst',
    title: 'Data Analyst',
    description: 'SQL queries, Pandas, Data Cleaning, EDA, Visualization & Business Insights',
    icon: 'BarChart3'
  }
];

export const DIFFICULTIES = [
  {
    level: 'Easy',
    color: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    description: 'Fundamental concepts, syntax, and foundational definitions'
  },
  {
    level: 'Medium',
    color: 'bg-blue-50 text-blue-700 border-blue-200',
    description: 'Practical scenarios, problem-solving, and framework mechanics'
  },
  {
    level: 'Hard',
    color: 'bg-purple-50 text-purple-700 border-purple-200',
    description: 'System design, optimization, edge cases, and architectural trade-offs'
  }
];

export const MOCK_QUESTIONS = {
  'Frontend Developer': [
    {
      id: 1,
      category: 'React & Virtual DOM',
      question: 'Explain what the Virtual DOM is in React and how the reconciliation process (diffing algorithm) optimizes rendering performance.',
      hint: 'Think about direct DOM manipulation costs vs in-memory tree comparison and batch updates.',
      mockFeedback: {
        score: 8.5,
        metrics: {
          technicalCorrectness: 'High (8.5/10)',
          conceptualUnderstanding: 'Strong (9.0/10)',
          clarity: 'Clear & Structured (8.0/10)',
          completeness: 'Thorough (8.5/10)'
        },
        strengths: [
          'Correctly highlighted that direct DOM manipulations are computationally expensive.',
          'Understands the concept of creating a lightweight in-memory representation of the real DOM.',
          'Mentioned batching and reconciliation diffing principles accurately.'
        ],
        areasOfImprovement: [
          'Could mention the role of keys in list rendering to optimize child reconciliation.',
          'Briefly mention React Fiber as the underlying reconciliation engine.'
        ],
        sampleAnswer:
          'The Virtual DOM is a lightweight JavaScript object representation of the real DOM kept in memory. When a component state changes, React creates a new Virtual DOM tree, compares it with the previous snapshot using its heuristic diffing algorithm (Reconciliation), calculates the minimum necessary changes, and batches real DOM updates efficiently. This prevents costly layout recalculations and repaints.'
      }
    },
    {
      id: 2,
      category: 'CSS & Modern Layouts',
      question: 'What are the main differences between CSS Flexbox and CSS Grid? When would you choose one over the other in a modern responsive UI?',
      hint: 'Contrast 1-dimensional (row or column) versus 2-dimensional (rows and columns) layout models.',
      mockFeedback: {
        score: 9.0,
        metrics: {
          technicalCorrectness: 'Excellent (9.0/10)',
          conceptualUnderstanding: 'Excellent (9.5/10)',
          clarity: 'Very Good (8.5/10)',
          completeness: 'Complete (9.0/10)'
        },
        strengths: [
          'Clearly established the 1D (Flexbox) vs 2D (Grid) distinction.',
          'Provided practical examples (navbars vs complex dashboard grid layouts).',
          'Good discussion on responsiveness and content-first vs layout-first approaches.'
        ],
        areasOfImprovement: [
          'Could touch on combining both: using Grid for page-level layout and Flexbox inside cards.'
        ],
        sampleAnswer:
          'CSS Flexbox is a 1-dimensional layout system designed for distributing space along either a row or a column—ideal for components like navigation bars, button groups, and linear content flows. CSS Grid is a 2-dimensional system allowing simultaneous control of both columns and rows—ideal for overall page layouts, galleries, and complex dashboard structures.'
      }
    },
    {
      id: 3,
      category: 'React State Management',
      question: 'What is "prop drilling" in React, why can it become problematic in larger applications, and what strategies or tools can you use to prevent it?',
      hint: 'Consider React Context API, custom hooks, and state management libraries like Redux or Zustand.',
      mockFeedback: {
        score: 8.0,
        metrics: {
          technicalCorrectness: 'Good (8.0/10)',
          conceptualUnderstanding: 'Solid (8.5/10)',
          clarity: 'Concise (8.0/10)',
          completeness: 'Adequate (7.5/10)'
        },
        strengths: [
          'Accurately defined prop drilling as passing props through intermediate components that do not need them.',
          'Identified maintenance and tight coupling issues caused by deep prop passing.',
          'Mentioned React Context API as a native solution.'
        ],
        areasOfImprovement: [
          'Could explain component composition (passing components as children) as an alternative to external state tools.',
          'Mention state management libraries like Redux Toolkit or Zustand for global state.'
        ],
        sampleAnswer:
          'Prop drilling occurs when data is passed from a parent component down through multiple layers of intermediate components that do not actually use the data, just to reach a deeply nested child. It introduces tight coupling and makes refactoring difficult. Solutions include React Context API for lightweight global state, Component Composition (passing children), or dedicated stores like Zustand/Redux.'
      }
    },
    {
      id: 4,
      category: 'Web Performance Optimization',
      question: 'What techniques would you implement to optimize the initial page load time and runtime performance of a React single-page application?',
      hint: 'Consider code splitting, lazy loading, image optimization, memoization, and bundle size analysis.',
      mockFeedback: {
        score: 8.5,
        metrics: {
          technicalCorrectness: 'Strong (8.5/10)',
          conceptualUnderstanding: 'Strong (8.5/10)',
          clarity: 'Well-structured (8.5/10)',
          completeness: 'Comprehensive (8.5/10)'
        },
        strengths: [
          'Covered code splitting using React.lazy() and Suspense.',
          'Highlighted asset optimization (WebP images, SVG, minification).',
          'Mentioned reducing re-renders via useMemo and useCallback.'
        ],
        areasOfImprovement: [
          'Could mention Web Vitals (LCP, FID/INP, CLS) and how to measure them using Lighthouse or Chrome DevTools.'
        ],
        sampleAnswer:
          'Key optimization strategies include: 1) Route-based and component-based code splitting using React.lazy() and dynamic imports; 2) Optimizing assets via modern image formats (WebP/AVIF) and responsive sizing; 3) Minimizing bundle sizes by analyzing vendor packages; 4) Preventing unnecessary re-renders using React.memo, useMemo, and useCallback; and 5) Leveraging browser caching and CDN distribution.'
      }
    },
    {
      id: 5,
      category: 'Asynchronous JavaScript & APIs',
      question: 'Explain how the JavaScript Event Loop handles asynchronous operations such as Promise microtasks versus setTimeout macrotasks.',
      hint: 'Discuss the Call Stack, Web APIs, Microtask Queue (Promises), and Macrotask/Callback Queue.',
      mockFeedback: {
        score: 8.8,
        metrics: {
          technicalCorrectness: 'High (9.0/10)',
          conceptualUnderstanding: 'Strong (9.0/10)',
          clarity: 'Clear (8.5/10)',
          completeness: 'Solid (8.5/10)'
        },
        strengths: [
          'Accurately distinguished between the Microtask Queue and the Macrotask Queue.',
          'Correctly explained that the microtask queue is completely drained after each call stack execution before the next macrotask runs.',
          'Demonstrated deep understanding of JavaScript single-threaded concurrency.'
        ],
        areasOfImprovement: [
          'Could illustrate with a small code snippet order of console.log, setTimeout, and Promise.resolve().'
        ],
        sampleAnswer:
          'JavaScript runs on a single-threaded event loop. Synchronous code executes immediately on the Call Stack. Asynchronous tasks are delegated to Web APIs. Upon completion, Promise callbacks (.then, async/await) enter the high-priority Microtask Queue, while timer callbacks (setTimeout, setInterval) enter the Macrotask Queue. The Event Loop prioritizes draining all Microtasks before pulling the next Macrotask.'
      }
    }
  ],

  'Backend Developer': [
    {
      id: 1,
      category: 'API Design & Architecture',
      question: 'What are the key differences between REST and GraphQL architectures? Under what circumstances would you recommend each for a backend service?',
      hint: 'Think about over-fetching/under-fetching, fixed endpoints vs single flexible query endpoint, and caching.',
      mockFeedback: {
        score: 8.5,
        metrics: {
          technicalCorrectness: 'High (8.5/10)',
          conceptualUnderstanding: 'Very Strong (9.0/10)',
          clarity: 'Structured (8.5/10)',
          completeness: 'Thorough (8.0/10)'
        },
        strengths: [
          'Clearly explained over-fetching and under-fetching with practical examples.',
          'Discussed REST standard HTTP caching benefits.',
          'Good contextual recommendations for microservices vs mobile clients.'
        ],
        areasOfImprovement: [
          'Could mention GraphQL schema stitching and potential N+1 query problems (DataLoader).'
        ],
        sampleAnswer:
          'REST uses standard HTTP methods across multiple resource-oriented endpoints, benefiting from native HTTP caching and simplicity. However, it can lead to over-fetching or under-fetching. GraphQL exposes a single endpoint where clients request exactly the fields needed via a strong schema. Use REST for standard CRUD and public APIs; use GraphQL for complex client applications with variable data requirements.'
      }
    },
    {
      id: 2,
      category: 'Node.js Internals & Concurrency',
      question: 'How does Node.js achieve non-blocking I/O despite being single-threaded? Explain the role of the Libuv thread pool.',
      hint: 'Discuss the V8 engine, Libuv, event loop phases, and worker threads for CPU/disk operations.',
      mockFeedback: {
        score: 8.7,
        metrics: {
          technicalCorrectness: 'Strong (9.0/10)',
          conceptualUnderstanding: 'Solid (8.5/10)',
          clarity: 'Clear (8.5/10)',
          completeness: 'Good (8.5/10)'
        },
        strengths: [
          'Explained that the JS execution thread is single-threaded while underlying I/O is asynchronous.',
          'Correctly identified Libuv and its default 4-thread pool for heavy operations like file system and crypto.'
        ],
        areasOfImprovement: [
          'Mention network I/O utilizes OS kernel mechanisms (epoll/kqueue) rather than the thread pool.'
        ],
        sampleAnswer:
          'Node.js pairs the single-threaded Google V8 JavaScript engine with Libuv. While JavaScript executes on a single event-loop thread, Libuv offloads expensive operations: network I/O is delegated to OS asynchronous mechanisms (epoll/kqueue), and file/crypto tasks are processed by Libuv\'s worker thread pool (default 4 threads). When finished, callbacks are queued to the event loop.'
      }
    },
    {
      id: 3,
      category: 'Database Optimization & SQL',
      question: 'What is database indexing? How does a B-Tree index work, and what are the trade-offs of adding too many indexes on a database table?',
      hint: 'Consider read speed vs write (INSERT/UPDATE/DELETE) overhead and disk storage.',
      mockFeedback: {
        score: 8.4,
        metrics: {
          technicalCorrectness: 'High (8.5/10)',
          conceptualUnderstanding: 'Solid (8.5/10)',
          clarity: 'Good (8.0/10)',
          completeness: 'Complete (8.5/10)'
        },
        strengths: [
          'Explained how indexes reduce full-table scans to logarithmic search time.',
          'Highlighted the write penalty where every INSERT/UPDATE requires index tree reorganization.',
          'Mentioned composite indexes and column cardinality.'
        ],
        areasOfImprovement: [
          'Could explain EXPLAIN / EXPLAIN ANALYZE queries used to inspect index usage in SQL.'
        ],
        sampleAnswer:
          'A database index is a data structure (typically a balanced B-Tree) that accelerates data retrieval without scanning every row, reducing lookup time from O(N) to O(log N). However, indexes consume additional disk storage and slow down write operations (INSERT, UPDATE, DELETE) because the index tree must be updated on every modification. Indexing should target high-frequency query columns.'
      }
    },
    {
      id: 4,
      category: 'Authentication & Security',
      question: 'Compare Session-based authentication with Token-based (JWT) authentication. How would you store JWTs securely on the client to mitigate XSS and CSRF?',
      hint: 'Discuss server memory/redis vs stateless tokens, HttpOnly SameSite cookies vs LocalStorage.',
      mockFeedback: {
        score: 9.0,
        metrics: {
          technicalCorrectness: 'Excellent (9.0/10)',
          conceptualUnderstanding: 'Strong (9.0/10)',
          clarity: 'Very Clear (9.0/10)',
          completeness: 'Comprehensive (9.0/10)'
        },
        strengths: [
          'Rightly warned against storing JWT tokens in localStorage due to XSS vulnerability.',
          'Recommended HttpOnly, Secure, SameSite cookies to protect tokens.',
          'Accurately explained stateless scalability benefits of JWTs.'
        ],
        areasOfImprovement: [
          'Could discuss token revocation strategies (short-lived access tokens + refresh token rotation).'
        ],
        sampleAnswer:
          'Session-based auth stores session identifiers in server memory or a Redis store, with the ID stored in an HTTP cookie. JWT auth is stateless, encoding user claims signed cryptographically. To prevent XSS attacks, never store JWTs in localStorage; instead, store them in HttpOnly, Secure cookies with SameSite=Lax/Strict flags, alongside CSRF tokens to mitigate cross-site request forgery.'
      }
    },
    {
      id: 5,
      category: 'Backend Error Handling & Middleware',
      question: 'How do you design a centralized error-handling strategy in an Express.js backend? How do you distinguish operational errors from programmer bugs?',
      hint: 'Mention custom AppError classes, Express error middleware (err, req, res, next), and process unhandledRejection.',
      mockFeedback: {
        score: 8.6,
        metrics: {
          technicalCorrectness: 'High (8.5/10)',
          conceptualUnderstanding: 'Strong (8.5/10)',
          clarity: 'Clear (8.5/10)',
          completeness: 'Solid (8.5/10)'
        },
        strengths: [
          'Explained custom error classes inheriting from Error with statusCode and isOperational flags.',
          'Showcased standard 4-argument Express error middleware `(err, req, res, next)`.',
          'Discussed avoiding leaking stack traces in production responses.'
        ],
        areasOfImprovement: [
          'Mention catching unhandledRejection and uncaughtException on the Node.js process level.'
        ],
        sampleAnswer:
          'A robust strategy uses a custom `AppError` class that tags operational errors (e.g., 404 Not Found, 400 Validation) with `isOperational: true`. A dedicated global Express error-handling middleware `(err, req, res, next)` catches all forwarded errors, formats consistent JSON responses, hides stack traces in production, and logs errors using tools like Winston.'
      }
    }
  ],

  'Full Stack Developer': [
    {
      id: 1,
      category: 'System Architecture',
      question: 'Walk through what happens from the moment a user types a URL into their browser until the full web application is rendered and interactive.',
      hint: 'DNS resolution, TCP/TLS handshake, HTTP request/response, DOM parsing, CSSOM, JS execution, React hydration.',
      mockFeedback: {
        score: 8.8,
        metrics: {
          technicalCorrectness: 'High (9.0/10)',
          conceptualUnderstanding: 'Strong (9.0/10)',
          clarity: 'Logical Flow (8.5/10)',
          completeness: 'Comprehensive (8.5/10)'
        },
        strengths: [
          'Demonstrated an end-to-end perspective connecting networking, server, and client execution.',
          'Included DNS lookup, TCP 3-way handshake, TLS negotiation, and browser critical rendering path.'
        ],
        areasOfImprovement: [
          'Could explicitly touch upon CDN edge caching and React hydration if discussing SSR.'
        ],
        sampleAnswer:
          '1) The browser resolves domain IP via DNS cache/resolvers. 2) A TCP connection and TLS handshake are established. 3) An HTTP GET request is sent; the backend returns HTML. 4) The browser parses HTML to build DOM and CSS to build CSSOM, forming the Render Tree. 5) JavaScript bundles are fetched, parsed, and executed to attach listeners and hydrate components.'
      }
    },
    {
      id: 2,
      category: 'Cross-Origin Resource Sharing (CORS)',
      question: 'What is CORS, why is it enforced by browsers, and how do you configure an Express backend and React frontend to communicate without CORS issues?',
      hint: 'Same-Origin Policy, Access-Control-Allow-Origin headers, preflight OPTIONS requests.',
      mockFeedback: {
        score: 8.5,
        metrics: {
          technicalCorrectness: 'Solid (8.5/10)',
          conceptualUnderstanding: 'Strong (8.5/10)',
          clarity: 'Clear (8.5/10)',
          completeness: 'Complete (8.5/10)'
        },
        strengths: [
          'Correctly identified CORS as a browser security mechanism, not a backend limitation.',
          'Explained the preflight OPTIONS request for non-simple requests.',
          'Demonstrated using the `cors` npm package in Express.'
        ],
        areasOfImprovement: [
          'Mention setting up a Vite dev proxy (`server.proxy`) as an alternative during frontend development.'
        ],
        sampleAnswer:
          'CORS (Cross-Origin Resource Sharing) is a browser security mechanism based on the Same-Origin Policy that prevents unauthorized client scripts from making requests to a different domain, port, or protocol. The backend must respond with appropriate headers like `Access-Control-Allow-Origin: http://localhost:5173`. In Express, this is configured via the `cors()` middleware.'
      }
    },
    {
      id: 3,
      category: 'Data Flow & State Management',
      question: 'How do you design an optimistic UI update for an interactive feature like an upvote or like button? How do you handle failure states?',
      hint: 'Immediate local UI update, background API call, rollback on error, toast notification.',
      mockFeedback: {
        score: 8.6,
        metrics: {
          technicalCorrectness: 'High (8.5/10)',
          conceptualUnderstanding: 'High (9.0/10)',
          clarity: 'Structured (8.5/10)',
          completeness: 'Very Good (8.5/10)'
        },
        strengths: [
          'Excellent understanding of UX benefits of immediate client-side feedback.',
          'Clear rollback mechanism saving previous state before firing the asynchronous API call.',
          'Mentioned user error communication (toast/banner notification).'
        ],
        areasOfImprovement: [
          'Could mention React Query (TanStack Query) which has built-in onMutate, onError, and onSettled hooks for optimistic updates.'
        ],
        sampleAnswer:
          'In an optimistic update, the client immediately updates local UI state (e.g., incrementing like count) before waiting for server confirmation. A snapshot of the previous state is preserved. If the API request succeeds, state settles; if it fails, the local state is rolled back to the snapshot and an unobtrusive notification informs the user of the retry or failure.'
      }
    },
    {
      id: 4,
      category: 'Database Modeling & Relations',
      question: 'When would you choose a Relational Database (PostgreSQL/MySQL) versus a NoSQL Document Database (MongoDB) for a full-stack project?',
      hint: 'ACID transactions, schema rigidity, complex joins vs horizontal scaling, rapid prototyping, hierarchical documents.',
      mockFeedback: {
        score: 8.7,
        metrics: {
          technicalCorrectness: 'Solid (8.5/10)',
          conceptualUnderstanding: 'Very Strong (9.0/10)',
          clarity: 'Clear (8.5/10)',
          completeness: 'Solid (8.5/10)'
        },
        strengths: [
          'Balanced evaluation without bias toward either paradigm.',
          'Highlighting strict schema enforcement and transactional integrity for relational databases.',
          'Highlighting flexible JSON schemas for NoSQL.'
        ],
        areasOfImprovement: [
          'Note that modern PostgreSQL handles JSONB efficiently, blurring the traditional divide.'
        ],
        sampleAnswer:
          'Choose Relational DBs (Postgres/MySQL) when data is structured, relationships between entities are complex (requiring JOINs), and ACID transactions are critical (financial/e-commerce systems). Choose NoSQL (MongoDB) for unstructured or rapidly evolving schemas, nested document structures, read-heavy workloads with document-level atomicity, or distributed horizontal scaling.'
      }
    },
    {
      id: 5,
      category: 'Security Best Practices',
      question: 'What are the top three security vulnerabilities in full-stack web applications (e.g., from OWASP Top 10), and how do you protect against each?',
      hint: 'SQL/NoSQL Injection, Cross-Site Scripting (XSS), Broken Authentication / Access Control.',
      mockFeedback: {
        score: 8.9,
        metrics: {
          technicalCorrectness: 'High (9.0/10)',
          conceptualUnderstanding: 'Strong (9.0/10)',
          clarity: 'High (8.5/10)',
          completeness: 'Thorough (9.0/10)'
        },
        strengths: [
          'Covered SQL Injection with parameterized queries and ORMs.',
          'Covered XSS with React JSX auto-escaping and CSP headers.',
          'Covered Broken Object Level Authorization (BOLA) by checking ownership on every backend route.'
        ],
        areasOfImprovement: [
          'Mention rate limiting (express-rate-limit) to guard against brute-force attacks.'
        ],
        sampleAnswer:
          '1) Injection: Prevented by using parameterized queries and ORMs. 2) Cross-Site Scripting (XSS): Mitigated by input sanitization, React JSX escaping, and Content Security Policy (CSP). 3) Broken Access Control: Mitigated by validating user authentication and verifying resource ownership on every protected backend endpoint.'
      }
    }
  ],

  'Python Developer': [
    {
      id: 1,
      category: 'Core Python & Data Structures',
      question: 'What is the difference between mutable and immutable types in Python? How does Python pass arguments to functions (pass-by-value vs pass-by-reference)?',
      hint: 'Object references, lists/dicts (mutable) vs tuples/strings/ints (immutable), pass-by-assignment/object-reference.',
      mockFeedback: {
        score: 8.8,
        metrics: {
          technicalCorrectness: 'Excellent (9.0/10)',
          conceptualUnderstanding: 'Strong (9.0/10)',
          clarity: 'Precise (8.5/10)',
          completeness: 'Good (8.5/10)'
        },
        strengths: [
          'Accurately used the precise term: "Pass-by-object-reference" or "Call-by-sharing".',
          'Provided clear examples of mutable vs immutable types.',
          'Warned about default mutable arguments in functions (e.g., def fn(arg=[]):).'
        ],
        areasOfImprovement: [
          'Could illustrate memory IDs (`id()`) before and after modifying an object.'
        ],
        sampleAnswer:
          'In Python, immutable objects (ints, strings, tuples) cannot be altered after creation, while mutable objects (lists, dicts, sets) can. Python uses "pass-by-object-reference": arguments pass a copy of the reference to the object. Mutating a mutable object inside a function affects the caller, whereas reassigning the variable creates a local reference.'
      }
    },
    {
      id: 2,
      category: 'Python Advanced Features',
      question: 'Explain what Python Decorators and Generators are. Give a practical use case where each shines.',
      hint: 'Higher-order functions returning wrapper functions (@functools.wraps), yield statement for lazy streaming evaluation.',
      mockFeedback: {
        score: 8.7,
        metrics: {
          technicalCorrectness: 'Strong (9.0/10)',
          conceptualUnderstanding: 'Solid (8.5/10)',
          clarity: 'Clear (8.5/10)',
          completeness: 'Solid (8.5/10)'
        },
        strengths: [
          'Explained decorators as functions modifying the behavior of another function without altering its source.',
          'Explained generators as memory-efficient lazy iterators using the `yield` keyword.',
          'Provided practical examples: auth/logging decorators, reading large CSV/log files with generators.'
        ],
        areasOfImprovement: [
          'Mention `@functools.wraps` to preserve function docstrings and original metadata.'
        ],
        sampleAnswer:
          'A Decorator is a function that takes another function as an argument and extends its behavior (e.g., timing, logging, auth guards) using `@wrapper`. A Generator is a function using `yield` that produces a sequence of values on-the-fly, pausing execution between yields. This provides memory-efficient processing of massive datasets or streams without loading everything into RAM.'
      }
    },
    {
      id: 3,
      category: 'Memory & Concurrency',
      question: 'What is the Python Global Interpreter Lock (GIL)? How does it affect multithreaded CPU-bound tasks versus I/O-bound tasks?',
      hint: 'Mutex preventing multiple native threads from executing Python bytecodes simultaneously, multiprocessing vs threading.',
      mockFeedback: {
        score: 8.6,
        metrics: {
          technicalCorrectness: 'Strong (8.5/10)',
          conceptualUnderstanding: 'High (9.0/10)',
          clarity: 'Good (8.5/10)',
          completeness: 'Solid (8.5/10)'
        },
        strengths: [
          'Accurately defined GIL as a mutex protecting Python object memory management from race conditions.',
          'Understood that multithreading helps I/O-bound tasks (network, disk) because the GIL is released during I/O.',
          'Advised `multiprocessing` for CPU-intensive computing.'
        ],
        areasOfImprovement: [
          'Mention recent Python 3.13 free-threaded (no-GIL) experimental build advances.'
        ],
        sampleAnswer:
          'The GIL is a mutex lock in CPython ensuring only one native thread executes Python bytecode at a time, preventing memory concurrency conflicts. For I/O-bound tasks (file reading, API requests), threads release the GIL while waiting, making `threading` or `asyncio` effective. For CPU-bound tasks, the GIL causes bottlenecks; developers use `multiprocessing` to utilize multiple CPU cores.'
      }
    },
    {
      id: 4,
      category: 'Object-Oriented Programming (OOP)',
      question: 'How does inheritance work in Python? Explain Method Resolution Order (MRO) and the role of `super()`.',
      hint: 'Multiple inheritance, C3 linearization algorithm, avoiding hard-coded parent class references.',
      mockFeedback: {
        score: 8.4,
        metrics: {
          technicalCorrectness: 'High (8.5/10)',
          conceptualUnderstanding: 'Good (8.5/10)',
          clarity: 'Clear (8.0/10)',
          completeness: 'Good (8.5/10)'
        },
        strengths: [
          'Explained how `super()` delegates calls to parent/sibling classes following MRO.',
          'Mentioned Python supports multiple inheritance.',
          'Understands `Class.__mro__` inspection.'
        ],
        areasOfImprovement: [
          'Briefly mention the diamond problem and how C3 linearization resolves it.'
        ],
        sampleAnswer:
          'Python supports single and multiple inheritance. When a method is called on a child instance, Python searches classes in the order defined by the Method Resolution Order (MRO), calculated via the C3 linearization algorithm. `super()` dynamically delegates method calls to the next class in the MRO chain, ensuring cooperative multiple inheritance without hardcoded parent names.'
      }
    },
    {
      id: 5,
      category: 'Error Handling & Context Managers',
      question: 'What is a Context Manager in Python? How does the `with` statement work under the hood using `__enter__` and `__exit__`?',
      hint: 'Resource allocation, automatic closing of files and connections, exception handling inside __exit__.',
      mockFeedback: {
        score: 8.9,
        metrics: {
          technicalCorrectness: 'High (9.0/10)',
          conceptualUnderstanding: 'High (9.0/10)',
          clarity: 'Very Good (8.5/10)',
          completeness: 'Solid (9.0/10)'
        },
        strengths: [
          'Demonstrated clear understanding of the `with` statement guaranteeing resource cleanup.',
          'Detailed `__enter__` setting up resources and `__exit__` executing even if exceptions are raised.',
          'Mentioned the `contextlib.contextmanager` decorator alternative.'
        ],
        areasOfImprovement: [
          'Could clarify how `__exit__` can suppress exceptions by returning `True`.'
        ],
        sampleAnswer:
          'A Context Manager guarantees proper resource acquisition and cleanup (like closing files or database connections). The `with` statement calls the object\'s `__enter__()` method before entering the code block, and reliably calls `__exit__()` when leaving the block, even if an unhandled exception occurs. It can also be built using the `@contextmanager` generator decorator.'
      }
    }
  ],

  'Data Analyst': [
    {
      id: 1,
      category: 'SQL & Data Extraction',
      question: 'Explain the differences between INNER JOIN, LEFT JOIN, RIGHT JOIN, and FULL OUTER JOIN. When would you use a window function over a GROUP BY?',
      hint: 'Matching records, null handling, calculating running totals or row ranks without collapsing rows.',
      mockFeedback: {
        score: 8.7,
        metrics: {
          technicalCorrectness: 'High (9.0/10)',
          conceptualUnderstanding: 'Strong (8.5/10)',
          clarity: 'Clear (8.5/10)',
          completeness: 'Thorough (8.5/10)'
        },
        strengths: [
          'Clearly distinguished all four JOIN types and NULL value representations.',
          'Accurately explained that GROUP BY collapses rows into summaries, while window functions (OVER()) retain individual row granularity.',
          'Gave concrete examples: ROW_NUMBER(), RANK(), and running totals.'
        ],
        areasOfImprovement: [
          'Mention partition by and order by clauses inside the window function.'
        ],
        sampleAnswer:
          'INNER JOIN returns only matching rows from both tables. LEFT JOIN returns all rows from the left table and matched rows from the right (or NULLs). RIGHT JOIN is the inverse. FULL OUTER JOIN returns all rows from both tables. Use `GROUP BY` when you want to aggregate and collapse rows; use window functions (like `SUM() OVER(PARTITION BY...)`) when you need running totals or rankings while preserving individual rows.'
      }
    },
    {
      id: 2,
      category: 'Data Cleaning & Preprocessing',
      question: 'How do you detect and handle missing data and outliers in a real-world tabular dataset using Python (Pandas/NumPy)?',
      hint: 'isnull()/isna(), imputation (mean/median/mode) vs dropna, IQR method vs Z-score for outliers.',
      mockFeedback: {
        score: 8.8,
        metrics: {
          technicalCorrectness: 'Strong (9.0/10)',
          conceptualUnderstanding: 'Solid (8.5/10)',
          clarity: 'Well-structured (8.5/10)',
          completeness: 'Comprehensive (9.0/10)'
        },
        strengths: [
          'Identified detection techniques: `.isna().sum()`, box plots, histograms.',
          'Differentiated dropping rows vs imputing with mean/median (noting median handles skewed data better).',
          'Explained the Interquartile Range (IQR) method (Q1 - 1.5*IQR, Q3 + 1.5*IQR).'
        ],
        areasOfImprovement: [
          'Could mention advanced imputation techniques like KNN Imputer or forward-filling for time series.'
        ],
        sampleAnswer:
          'For missing data: identify with `df.isna().sum()`. Strategy depends on context: drop rows/columns if missingness is excessive or MCAR; impute using median (for skewed numerical data), mean (for normal distributions), or mode (for categorical). For outliers: detect via Boxplots, Z-scores (|Z| > 3), or the IQR method (values outside 1.5×IQR from Q1/Q3), then cap, transform, or filter based on domain validity.'
      }
    },
    {
      id: 3,
      category: 'Statistical Concepts & Interpretation',
      question: 'Explain the difference between Correlation and Causation. How would you design an A/B test to prove that a product change caused an increase in user conversion?',
      hint: 'Confounding variables, random assignment, control vs treatment groups, statistical significance (p-value, confidence intervals).',
      mockFeedback: {
        score: 8.6,
        metrics: {
          technicalCorrectness: 'High (8.5/10)',
          conceptualUnderstanding: 'Strong (9.0/10)',
          clarity: 'Clear (8.5/10)',
          completeness: 'Solid (8.5/10)'
        },
        strengths: [
          'Clearly stated that correlation indicates statistical association while causation requires proving one event directly triggers another.',
          'Outlined randomized controlled trial fundamentals: control group vs treatment group.',
          'Mentioned sample size calculation and p-value threshold (p < 0.05).'
        ],
        areasOfImprovement: [
          'Could mention avoiding "peeking" at results before the predetermined sample size is reached.'
        ],
        sampleAnswer:
          'Correlation means two variables move together; causation means one causes the other. To prove causation, an A/B test isolates the variable. Users are randomly assigned to either Control (version A) or Treatment (version B). All other external factors remain constant. By testing difference in conversion rates with hypothesis testing (e.g., two-sample t-test) and achieving p < 0.05, we infer true causal impact.'
      }
    },
    {
      id: 4,
      category: 'Exploratory Data Analysis (EDA)',
      question: 'Describe your step-by-step workflow when handed an unfamiliar dataset for an exploratory data analysis project.',
      hint: 'Shape/types, summary statistics (describe), missing values, distributions, correlations/heatmap, business questions.',
      mockFeedback: {
        score: 8.9,
        metrics: {
          technicalCorrectness: 'High (9.0/10)',
          conceptualUnderstanding: 'High (9.0/10)',
          clarity: 'Very Good (8.5/10)',
          completeness: 'Thorough (9.0/10)'
        },
        strengths: [
          'Structured, methodical approach from broad inspection to specific hypothesis testing.',
          'Included `df.info()`, `df.describe()`, missing value checks, and univariate/bivariate visualization.',
          'Emphasized connecting analytical findings back to core business questions.'
        ],
        areasOfImprovement: [
          'Mention documenting key takeaways and data quality flags for stakeholders.'
        ],
        sampleAnswer:
          '1) Understand the business problem. 2) Inspect dataset shape, data types, and first few rows (`df.info()`). 3) Assess data hygiene: missing values, duplicates, unexpected formats. 4) Univariate analysis: inspect numerical distributions and categorical frequencies. 5) Bivariate/multivariate analysis: scatter plots, box plots, and correlation heatmaps. 6) Formulate and present insights aligned with business KPIs.'
      }
    },
    {
      id: 5,
      category: 'Data Storytelling & Dashboards',
      question: 'How do you choose the right chart type for different data narratives (e.g., trend over time vs composition vs comparison)? What makes a dashboard effective?',
      hint: 'Line chart (time trend), bar chart (categorical comparison), scatter (relationship), stacked bar (composition), decluttering.',
      mockFeedback: {
        score: 8.7,
        metrics: {
          technicalCorrectness: 'Solid (8.5/10)',
          conceptualUnderstanding: 'Strong (9.0/10)',
          clarity: 'High (8.5/10)',
          completeness: 'Solid (8.5/10)'
        },
        strengths: [
          'Accurately paired chart types with their communicative intent.',
          'Advised against using complex 3D pie charts in favor of clear bar charts.',
          'Emphasized dashboard best practices: hierarchy, clear labeling, minimal cognitive load.'
        ],
        areasOfImprovement: [
          'Mention color-blind friendly palettes and accessibility standards.'
        ],
        sampleAnswer:
          'Choose charts based on communicative purpose: Line charts for trends over time; Bar charts for categorical comparisons; Scatter plots for relationships between two continuous variables; and Stacked Bar charts for part-to-whole compositions. An effective dashboard provides high-level KPIs first, enables interactive filtering, maintains consistent visual hierarchy, and removes chart junk.'
      }
    }
  ]
};

// Generates dynamic simulated feedback if candidate writes custom text
export function generateMockFeedback(questionObj, userAnswer) {
  const base = questionObj.mockFeedback;
  const wordCount = userAnswer.trim().split(/\s+/).filter(Boolean).length;

  let calculatedScore = base.score;
  let customNote = 'Strong response addressing key prompt engineering criteria.';

  if (wordCount < 10) {
    calculatedScore = Math.max(4.0, (base.score - 4.5)).toFixed(1);
    customNote = 'Answer is very brief. Provide more technical depth and examples.';
  } else if (wordCount < 30) {
    calculatedScore = Math.max(6.0, (base.score - 2.0)).toFixed(1);
    customNote = 'Good foundation, but needs deeper elaboration and architectural considerations.';
  } else {
    calculatedScore = (Math.min(9.8, parseFloat(base.score) + 0.3)).toFixed(1);
  }

  return {
    ...base,
    score: parseFloat(calculatedScore),
    customNote,
    wordCount
  };
}

// Generates final summary report across completed questions
export function generateFinalReport(role, difficulty, evaluations) {
  const totalScore = evaluations.reduce((acc, curr) => acc + (curr.score || 8.0), 0);
  const averageScore = (totalScore / evaluations.length).toFixed(1);

  let performanceSummary = '';
  let ratingBand = '';

  if (averageScore >= 8.5) {
    ratingBand = 'Outstanding Performance';
    performanceSummary = `Candidate demonstrated exceptional technical depth, conceptual accuracy, and clear articulation across all ${evaluations.length} ${role} interview questions at ${difficulty} difficulty. Highly aligned with industry expectations.`;
  } else if (averageScore >= 7.0) {
    ratingBand = 'Strong & Competent';
    performanceSummary = `Solid performance across core domains of ${role}. Good conceptual grasp shown, with minor opportunities to deepen system-level considerations and edge-case handling.`;
  } else {
    ratingBand = 'Developing Proficiency';
    performanceSummary = `Fundamental knowledge is present, but responses would benefit from greater technical depth, structured communication, and specific industry examples.`;
  }

  return {
    totalScore: totalScore.toFixed(1),
    maxScore: evaluations.length * 10,
    averageScore,
    ratingBand,
    performanceSummary,
    strengths: [
      `Strong grasp of fundamental ${role} architecture and operational principles.`,
      'Clear, logical articulation with appropriate technical terminology.',
      'Ability to isolate trade-offs and suggest practical problem-solving approaches.',
      'Consistent focus on performance optimization and best practices.'
    ],
    weakAreas: [
      'Edge cases and defensive programming details could be elaborated further.',
      'Could incorporate more specific metrics, benchmarks, and real-world tools.',
      'Remember to explain the "why" behind design choices, not just the "how".'
    ],
    recommendations: [
      `Deepen hands-on practice with advanced ${role} scenarios and prompt templates.`,
      'Use the STAR method (Situation, Task, Action, Result) for behavioral and practical responses.',
      'Review system design patterns and scalability trade-offs for technical rounds.',
      'Practice timed prompt-based mock answers to improve response conciseness.'
    ]
  };
}
