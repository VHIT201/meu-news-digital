import {
  Code2,
  Database,
  Shield,
  Zap,
  TestTube,
  Rocket,
  Server,
  Globe,
  Layers,
  GitBranch,
  Lock,
  Activity,
} from "lucide-react";

// ─────────────────────────────────────────────────────────────────────────────
// SHARED / COMMON DATA
// ─────────────────────────────────────────────────────────────────────────────

export const targetAudience = [
  {
    icon: "🧑‍💻",
    title: "Người mới hoàn toàn",
    description: "Chưa biết gì về backend, muốn bắt đầu từ nền tảng",
  },
  {
    icon: "🎨",
    title: "Frontend muốn học thêm",
    description: "Đã có kiến thức frontend, muốn mở rộng sang backend",
  },
  {
    icon: "🎓",
    title: "Sinh viên CNTT",
    description: "Chưa có kinh nghiệm dự án thực tế, muốn lấy kinh nghiệm",
  },
  {
    icon: "💼",
    title: "Intern / Junior",
    description: "Muốn nâng cấp kỹ năng, chuẩn bị vào vị trí backend",
  },
];

export const sampleProjects = [
  {
    icon: "✅",
    title: "Task Management System",
    description: "Quản lý công việc, phân quyền, deadline tracking",
    level: "Khóa 1",
  },
  {
    icon: "📝",
    title: "Blog / CMS API",
    description: "API blog đầy đủ — bài viết, danh mục, tác giả, comment",
    level: "Khóa 1",
  },
  {
    icon: "🎓",
    title: "LMS Mini",
    description: "Quản lý khóa học, học viên, tiến độ học tập",
    level: "Khóa 1",
  },
  {
    icon: "🛒",
    title: "E-commerce Backend",
    description: "Sản phẩm, đơn hàng, giỏ hàng, payment workflow",
    level: "Khóa 2",
  },
  {
    icon: "📅",
    title: "Booking System",
    description: "Đặt lịch, quản lý slot, notification realtime",
    level: "Khóa 2",
  },
  {
    icon: "👥",
    title: "HR / Intern Management",
    description: "Quản lý nhân sự, đơn ứng tuyển, phân quyền",
    level: "Khóa 2",
  },
  {
    icon: "📁",
    title: "File / Document Manager",
    description: "Upload, lưu trữ, phân quyền file / tài liệu",
    level: "Khóa 2",
  },
  {
    icon: "📊",
    title: "Attendance System",
    description: "Check-in/out, báo cáo, thống kê điểm danh",
    level: "Khóa 1",
  },
];

export const packagingOptions = [
  {
    title: "4 Khóa độc lập",
    subtitle: "Cách 1",
    description:
      "Tách thành 4 khóa riêng biệt. Học viên tự chọn stack và level phù hợp với mục tiêu.",
    courses: [
      "Node.js Cơ bản",
      "Node.js Nâng cao",
      ".NET Cơ bản",
      ".NET Nâng cao",
    ],
    highlight: false,
    badge: "Linh hoạt nhất",
  },
  {
    title: "2 Khóa chia nhánh",
    subtitle: "Cách 2 — Được đề xuất",
    description:
      "Học chung phần nền tảng (web, HTTP, DB, auth), sau đó chia nhánh theo stack. Tiết kiệm thời gian và chi phí.",
    courses: [
      "Backend Foundation (chung)",
      "→ Node.js Lab / .NET Lab",
      "Backend Advanced (chung)",
      "→ Node.js Capstone / .NET Capstone",
    ],
    highlight: true,
    badge: "Tối ưu chi phí",
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// NODE.JS DATA
// ─────────────────────────────────────────────────────────────────────────────

export const nodejsCourse1 = {
  stack: "Node.js",
  level: "Cơ bản",
  duration: "3 – 4 tháng",
  schedule: "2–3 buổi/tuần • 1 lý thuyết + 1 lab",
  goals: [
    "Hiểu backend là gì, API, server hoạt động ra sao",
    "Viết backend bằng JavaScript / TypeScript",
    "Xây REST API với Node.js + ExpressJS",
    "Kết nối database (MongoDB hoặc PostgreSQL)",
    "Làm CRUD hoàn chỉnh",
    "Xử lý login / register cơ bản (JWT)",
    "Deploy project backend đơn giản",
  ],
  phases: [
    {
      title: "Giai đoạn 1: Nền tảng lập trình & web backend",
      icon: Code2,
      modules: [
        {
          number: 1,
          title: "Tổng quan backend",
          topics: [
            "Frontend vs Backend là gì",
            "Request / Response",
            "Client-Server architecture",
            "HTTP, HTTPS",
            "REST API là gì",
            "JSON là gì",
            "Postman dùng để làm gì",
          ],
        },
        {
          number: 2,
          title: "JavaScript / TypeScript nền tảng",
          topics: [
            "Biến, kiểu dữ liệu, hàm, object, array",
            "async/await, promise",
            "Module import/export",
            "Error handling",
            "TypeScript cơ bản",
            "type, interface, enum",
          ],
        },
        {
          number: 3,
          title: "Công cụ làm việc",
          topics: [
            "Node.js là gì",
            "npm / yarn / pnpm",
            "package.json",
            "nodemon",
            "dotenv",
            "Git cơ bản",
            "Cấu trúc project backend cơ bản",
          ],
        },
      ],
    },
    {
      title: "Giai đoạn 2: Xây API với Node.js",
      icon: Server,
      modules: [
        {
          number: 4,
          title: "ExpressJS cơ bản",
          topics: [
            "Tạo server với Express",
            "Routing",
            "Middleware",
            "Request params, query, body",
            "Status code",
            "Response structure chuẩn",
          ],
        },
        {
          number: 5,
          title: "Thiết kế API CRUD",
          topics: [
            "CRUD là gì",
            "Tài nguyên và endpoint",
            "GET / POST / PUT / PATCH / DELETE",
            "Validate dữ liệu đầu vào",
            "Phân trang, tìm kiếm, lọc cơ bản",
          ],
        },
        {
          number: 6,
          title: "Làm việc với Database",
          topics: [
            "RDBMS vs NoSQL khác nhau thế nào",
            "SQL cơ bản hoặc MongoDB cơ bản",
            "Chọn 1 trong 2: MongoDB + Mongoose / PostgreSQL + Prisma",
            "Model / Schema",
            "CRUD với database",
          ],
        },
      ],
    },
    {
      title: "Giai đoạn 3: Chức năng backend cơ bản",
      icon: Lock,
      modules: [
        {
          number: 7,
          title: "Authentication cơ bản",
          topics: [
            "Login / Register",
            "Hash password với bcrypt",
            "JWT là gì",
            "Access token",
            "Middleware xác thực",
            "Role cơ bản: user / admin",
          ],
        },
        {
          number: 8,
          title: "Upload file & xử lý dữ liệu",
          topics: [
            "Upload ảnh / file",
            "Lưu local / cloud ở mức cơ bản",
            "Static file",
            "Format dữ liệu trả về cho frontend",
          ],
        },
        {
          number: 9,
          title: "Xử lý lỗi & Logging",
          topics: [
            "try/catch",
            "Global error handler",
            "Custom error",
            "Logging cơ bản",
            "Debug API",
          ],
        },
      ],
    },
    {
      title: "Giai đoạn 4: Hoàn thiện dự án",
      icon: Rocket,
      modules: [
        {
          number: 10,
          title: "Tổ chức code",
          topics: [
            "Controller / Service / Repository / Model",
            "DTO cơ bản",
            "Coding convention",
          ],
        },
        {
          number: 11,
          title: "Testing & Tài liệu API",
          topics: [
            "Test API với Postman",
            "Viết collection test",
            "Swagger / OpenAPI giới thiệu",
            "Cách đọc & viết tài liệu API",
          ],
        },
        {
          number: 12,
          title: "Deploy cơ bản",
          topics: [
            "Deploy lên VPS hoặc Render / Railway",
            "Biến môi trường",
            "PM2 hoặc Docker cơ bản",
            "Kết nối database production cơ bản",
          ],
        },
      ],
    },
  ],
  outcomes: [
    "API CRUD hoàn chỉnh",
    "Login / Register",
    "Database integration",
    "Deploy backend lên cloud",
    "Tài liệu API cơ bản",
  ],
};

export const nodejsCourse2 = {
  stack: "Node.js",
  level: "Nâng cao",
  duration: "4 – 6 tháng",
  schedule: "Code review định kỳ • Capstone project cuối khóa",
  goals: [
    "Thiết kế backend theo kiến trúc rõ ràng (clean / layered / modular)",
    "Xử lý auth nâng cao, phân quyền RBAC",
    "Tối ưu query và hiệu năng database",
    "Dùng cache (Redis), queue, background job",
    "Viết unit test & integration test",
    "Containerize (Docker), CI/CD, deploy production",
    "Tư duy hệ thống và làm dự án thực tế",
  ],
  phases: [
    {
      title: "Giai đoạn 1: Nâng cấp tư duy thiết kế",
      icon: Layers,
      modules: [
        {
          number: 1,
          title: "Kiến trúc backend nâng cao",
          topics: [
            "Layered / Clean / Modular architecture",
            "Monolith vs Microservice",
            "Dependency injection concept",
            "Separation of concerns",
          ],
        },
        {
          number: 2,
          title: "TypeScript nâng cao",
          topics: [
            "Advanced typing",
            "Generic",
            "Utility types",
            "Type-safe service layer",
            "Mapping DTO / model",
          ],
        },
        {
          number: 3,
          title: "Database nâng cao",
          topics: [
            "Thiết kế schema chuẩn, chuẩn hóa dữ liệu",
            "Index, join, aggregation",
            "Transaction & lock / concurrency",
            "Pagination nâng cao",
            "Soft delete, audit fields",
          ],
        },
      ],
    },
    {
      title: "Giai đoạn 2: Security & Auth nâng cao",
      icon: Shield,
      modules: [
        {
          number: 4,
          title: "Auth nâng cao",
          topics: [
            "Refresh token, token rotation",
            "OAuth / social login overview",
            "RBAC / permission-based access",
            "Session vs token",
            "Multi-device login",
          ],
        },
        {
          number: 5,
          title: "Backend security",
          topics: [
            "OWASP cơ bản",
            "SQL injection, XSS, CSRF",
            "Rate limit, CORS, helmet",
            "Input sanitization",
            "Secure file upload, secrets management",
          ],
        },
      ],
    },
    {
      title: "Giai đoạn 3: Hiệu năng & Bất đồng bộ",
      icon: Zap,
      modules: [
        {
          number: 6,
          title: "Cache & Tối ưu hiệu năng",
          topics: [
            "Redis là gì",
            "Cache read-heavy data",
            "Cache invalidation",
            "Giảm tải DB, response time optimization",
          ],
        },
        {
          number: 7,
          title: "Queue & Background jobs",
          topics: [
            "BullMQ / RabbitMQ overview",
            "Email queue, notification queue",
            "Xử lý tác vụ nặng nền",
            "Retry, dead letter concept",
          ],
        },
        {
          number: 8,
          title: "Realtime & Event-driven",
          topics: [
            "WebSocket / Socket.IO",
            "Notification realtime",
            "Event emitter",
            "Event-driven design cơ bản",
          ],
        },
      ],
    },
    {
      title: "Giai đoạn 4: Quality & Production",
      icon: Activity,
      modules: [
        {
          number: 9,
          title: "Testing nâng cao",
          topics: [
            "Unit test, integration test",
            "Mock service / repository",
            "Test database, test auth flow",
            "Test coverage mindset",
          ],
        },
        {
          number: 10,
          title: "Logging, Monitoring, Observability",
          topics: [
            "Structured logging",
            "Request tracing cơ bản",
            "Health check, metrics overview",
            "Error monitoring",
          ],
        },
        {
          number: 11,
          title: "Docker, CI/CD, Deploy Production",
          topics: [
            "Dockerfile, docker-compose",
            "Multi-stage build",
            "CI/CD pipeline",
            "Environment strategy, rollback mindset",
            "Reverse proxy Nginx cơ bản",
          ],
        },
        {
          number: 12,
          title: "Thiết kế dự án thực chiến",
          topics: [
            "E-commerce backend",
            "Booking / ticketing",
            "Learning management system",
            "Affiliate / referral system",
            "File / media system",
          ],
        },
      ],
    },
  ],
  outcomes: [
    "Junior+ đến Middle backend Node.js",
    "Hiểu production mindset",
    "Biết tối ưu và bảo mật cơ bản đến khá",
    "Có thể tham gia dự án thật",
  ],
  capstoneRequirements: [
    "Auth + permission",
    "Relational data hoặc complex document model",
    "Cache (Redis)",
    "Queue / background job",
    "Logging",
    "Testing",
    "Deploy",
    "Tài liệu kỹ thuật",
  ],
};

// ─────────────────────────────────────────────────────────────────────────────
// .NET DATA
// ─────────────────────────────────────────────────────────────────────────────

export const dotnetCourse1 = {
  stack: ".NET",
  level: "Cơ bản",
  duration: "3 – 4 tháng",
  schedule: "2–3 buổi/tuần • 1 lý thuyết + 1 lab",
  goals: [
    "Hiểu backend và web API",
    "Viết C# cơ bản đến đủ dùng",
    "Xây REST API bằng ASP.NET Core",
    "Kết nối SQL Server / PostgreSQL",
    "Làm CRUD hoàn chỉnh",
    "Login / Register cơ bản (JWT)",
    "Deploy ứng dụng .NET đơn giản",
  ],
  phases: [
    {
      title: "Giai đoạn 1: Nền tảng C# & web",
      icon: Code2,
      modules: [
        {
          number: 1,
          title: "Tổng quan backend",
          topics: [
            "Backend là gì, API là gì",
            "Request / Response",
            "HTTP / HTTPS",
            "RESTful API",
            "JSON",
          ],
        },
        {
          number: 2,
          title: "C# cơ bản",
          topics: [
            "Kiểu dữ liệu, biến, toán tử",
            "if/else, loop, method",
            "class / object",
            "Inheritance, abstraction, interface",
            "Exception handling",
          ],
        },
        {
          number: 3,
          title: "Công cụ phát triển",
          topics: [
            ".NET SDK",
            "Visual Studio / VS Code",
            "Solution, project, NuGet",
            "appsettings.json",
            "Môi trường dev / test / prod",
            "Git cơ bản",
          ],
        },
      ],
    },
    {
      title: "Giai đoạn 2: Xây API với ASP.NET Core",
      icon: Server,
      modules: [
        {
          number: 4,
          title: "ASP.NET Core Web API cơ bản",
          topics: [
            "Tạo project Web API",
            "Controller, route",
            "Model binding, action result",
            "Dependency injection cơ bản",
          ],
        },
        {
          number: 5,
          title: "Entity Framework Core",
          topics: [
            "DbContext, entity",
            "Migration",
            "CRUD, query cơ bản",
            "Relationship 1-1, 1-n, n-n",
          ],
        },
        {
          number: 6,
          title: "SQL cơ bản",
          topics: [
            "Table, primary key, foreign key",
            "SELECT, INSERT, UPDATE, DELETE",
            "JOIN cơ bản",
            "Filter, sort, paging cơ bản",
          ],
        },
      ],
    },
    {
      title: "Giai đoạn 3: Chức năng backend cơ bản",
      icon: Lock,
      modules: [
        {
          number: 7,
          title: "Authentication cơ bản",
          topics: [
            "Login / Register",
            "Password hashing",
            "JWT authentication",
            "Authorize, role cơ bản",
          ],
        },
        {
          number: 8,
          title: "Validation & Xử lý lỗi",
          topics: [
            "Model validation, data annotation",
            "Custom response",
            "Middleware xử lý lỗi",
            "Logging cơ bản",
          ],
        },
        {
          number: 9,
          title: "Upload file & Cấu trúc code",
          topics: [
            "Upload file, lưu file local, static file",
            "Service layer",
            "Repository pattern cơ bản",
          ],
        },
      ],
    },
    {
      title: "Giai đoạn 4: Hoàn thiện dự án",
      icon: Rocket,
      modules: [
        {
          number: 10,
          title: "Swagger & Kiểm thử API",
          topics: [
            "Swagger / OpenAPI",
            "Test với Postman",
            "Viết API dễ dùng cho frontend",
          ],
        },
        {
          number: 11,
          title: "Deploy cơ bản",
          topics: [
            "Publish .NET app",
            "IIS / Kestrel / Nginx overview",
            "Biến môi trường",
            "Deploy VPS cơ bản",
            "Database migration production cơ bản",
          ],
        },
        {
          number: 12,
          title: "Mini Project",
          topics: [
            "Quản lý người dùng",
            "Quản lý công việc",
            "Thư viện sách",
            "Học viên – khóa học",
            "Hệ thống blog đơn giản",
          ],
        },
      ],
    },
  ],
  outcomes: [
    "Xây được ASP.NET Core API hoàn chỉnh",
    "Làm CRUD + auth + database",
    "Deploy được app cơ bản",
    "Hiểu cách tổ chức project backend doanh nghiệp mức đầu vào",
  ],
};

export const dotnetCourse2 = {
  stack: ".NET",
  level: "Nâng cao",
  duration: "4 – 6 tháng",
  schedule: "Code review định kỳ • Capstone project cuối khóa",
  goals: [
    "Xây dựng hệ thống backend theo Clean Architecture",
    "Tối ưu EF Core và database",
    "Triển khai auth / phân quyền nâng cao",
    "Xử lý background jobs (Hangfire)",
    "Viết test tốt hơn (xUnit, mocking)",
    "Áp dụng caching, logging, monitoring",
    "Deploy production với CI/CD pipeline",
  ],
  phases: [
    {
      title: "Giai đoạn 1: Kiến trúc & Tư duy hệ thống",
      icon: Layers,
      modules: [
        {
          number: 1,
          title: "Clean Architecture trong .NET",
          topics: [
            "Domain / Application / Infrastructure / API",
            "Dependency inversion",
            "Use case based design",
          ],
        },
        {
          number: 2,
          title: "Advanced C#",
          topics: [
            "async/await sâu hơn",
            "LINQ nâng cao, generic",
            "Extension methods, record",
            "Nullable reference types",
            "Mapping DTO / entity / viewmodel",
          ],
        },
        {
          number: 3,
          title: "EF Core nâng cao",
          topics: [
            "Tracking vs no-tracking",
            "Projection, transaction",
            "Performance query, index awareness",
            "Concurrency token",
            "Raw SQL / Dapper overview",
          ],
        },
      ],
    },
    {
      title: "Giai đoạn 2: Security & Auth nâng cao",
      icon: Shield,
      modules: [
        {
          number: 4,
          title: "Auth nâng cao",
          topics: [
            "Refresh token, revoke token",
            "Role & permission",
            "Policy-based authorization",
            "Identity overview, external login overview",
          ],
        },
        {
          number: 5,
          title: "Security backend",
          topics: [
            "OWASP, validate input, secure API",
            "Rate limiting, CORS",
            "File upload security",
            "API versioning, secrets / config security",
          ],
        },
      ],
    },
    {
      title: "Giai đoạn 3: Hiệu năng & Bất đồng bộ",
      icon: Zap,
      modules: [
        {
          number: 6,
          title: "Cache",
          topics: [
            "IMemoryCache, Redis",
            "Cache aside pattern",
            "Cache invalidation",
          ],
        },
        {
          number: 7,
          title: "Background jobs",
          topics: [
            "Hangfire",
            "Quartz.NET overview",
            "Gửi email nền, xử lý lịch",
            "Retry / recovery mindset",
          ],
        },
        {
          number: 8,
          title: "Messaging & Tích hợp hệ thống",
          topics: [
            "RabbitMQ / Kafka overview",
            "Event-driven basics",
            "Webhook, external API integration",
          ],
        },
      ],
    },
    {
      title: "Giai đoạn 4: Quality & Production",
      icon: Activity,
      modules: [
        {
          number: 9,
          title: "Testing nâng cao",
          topics: [
            "xUnit / NUnit",
            "Unit test, integration test",
            "Test controller / service / repository",
            "Mocking, test database strategy",
          ],
        },
        {
          number: 10,
          title: "Logging & Monitoring",
          topics: [
            "Serilog",
            "Centralized logging overview",
            "Health check, telemetry concept",
            "Audit log",
          ],
        },
        {
          number: 11,
          title: "Docker, CI/CD, Triển khai",
          topics: [
            "Docker cho .NET",
            "Multi-environment config",
            "CI/CD pipeline",
            "Release & migration strategy, rollback",
            "Reverse proxy",
          ],
        },
        {
          number: 12,
          title: "Dự án nâng cao",
          topics: [
            "Hệ thống quản lý doanh nghiệp",
            "CRM backend",
            "E-learning backend",
            "Order / payment workflow",
            "Document / file management system",
          ],
        },
      ],
    },
  ],
  outcomes: [
    "Đủ nền để làm dự án thực tế .NET ở mức Junior+ đến Middle",
    "Hiểu tư duy enterprise backend",
    "Sẵn sàng tham gia các hệ thống nội bộ / doanh nghiệp",
  ],
  capstoneRequirements: [
    "Clean architecture",
    "EF Core + SQL chuẩn",
    "Auth + permission",
    "Cache",
    "Background jobs",
    "Logging",
    "Testing",
    "Deploy pipeline",
  ],
};

// ─────────────────────────────────────────────────────────────────────────────
// STACK META
// ─────────────────────────────────────────────────────────────────────────────

export const stackMeta = {
  nodejs: {
    id: "nodejs",
    name: "Node.js",
    tagline: "JavaScript trên server – nhanh, linh hoạt, cộng đồng lớn",
    logo: "/imgs/nodejs-logo.svg",
    color: "#68A063",
    accentClass: "from-green-400 to-emerald-600",
    borderClass: "border-green-500/30",
    bgClass: "bg-green-500/10",
    textClass: "text-green-400",
    strengths: [
      "Dùng chung JavaScript với frontend — dễ chuyển đổi",
      "Hệ sinh thái npm khổng lồ",
      "Hiệu năng cao với I/O bất đồng bộ",
      "Phổ biến ở startup và scale-up",
    ],
    suitableFor: [
      "Frontend muốn học thêm backend",
      "Yêu thích JavaScript/TypeScript",
      "Muốn vào startup / tech company",
      "Ưa cộng đồng open-source lớn",
    ],
    course1: nodejsCourse1,
    course2: nodejsCourse2,
    icon: Globe,
  },
  dotnet: {
    id: "dotnet",
    name: ".NET (C#)",
    tagline: "Microsoft stack – mạnh mẽ, enterprise-grade, type-safe",
    logo: "/imgs/dotnet-logo.svg",
    color: "#512BD4",
    accentClass: "from-violet-400 to-purple-600",
    borderClass: "border-violet-500/30",
    bgClass: "bg-violet-500/10",
    textClass: "text-violet-400",
    strengths: [
      "C# mạnh mẽ, type-safe, OOP rõ ràng",
      "ASP.NET Core hiệu năng top-tier",
      "Được dùng rộng trong hệ thống doanh nghiệp, ngân hàng",
      "Hệ sinh thái Microsoft – Azure, DevOps, Visual Studio",
    ],
    suitableFor: [
      "Muốn vào tập đoàn / doanh nghiệp lớn",
      "Yêu thích OOP và kiến trúc rõ ràng",
      "Môi trường Windows / Microsoft ecosystem",
      "Hướng đến enterprise backend",
    ],
    course1: dotnetCourse1,
    course2: dotnetCourse2,
    icon: Database,
  },
};

export const levelOutcomes = [
  {
    afterCourse: "Sau Khóa 1",
    level: "Intern – Fresher Backend",
    color: "amber",
    skills: [
      "Viết được REST API CRUD hoàn chỉnh",
      "Login / Register với JWT",
      "Kết nối và truy vấn database",
      "Deploy backend lên cloud cơ bản",
      "Biết dùng Postman, Swagger",
      "Hiểu cấu trúc project backend",
    ],
    positions: ["Backend Intern", "Fresher Backend Developer"],
  },
  {
    afterCourse: "Sau Khóa 2",
    level: "Junior+ – Middle Backend",
    color: "violet",
    skills: [
      "Thiết kế theo kiến trúc rõ ràng (Clean / Layered)",
      "Auth nâng cao, RBAC / permission",
      "Cache, queue, background job",
      "Unit test & integration test",
      "Docker, CI/CD, deploy production",
      "Logging, monitoring, observability",
    ],
    positions: ["Junior Backend Developer", "Middle Backend Developer"],
  },
];
