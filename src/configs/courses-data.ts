// ─────────────────────────────────────────────────────────────────────────────
// COURSES DATA — 7 tracks static data for homepage
// ─────────────────────────────────────────────────────────────────────────────

export interface CourseTrack {
  id: string;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  icon: string; // emoji
  color: string; // hex
  gradient: string; // tailwind classes
  borderColor: string;
  textColor: string;
  bgColor: string;
  duration: string;
  level: string;
  outcomes: string[];
  tools: string[];
  href: string;
  popular?: boolean;
}

export const courseTracks: CourseTrack[] = [
  {
    id: "frontend",
    name: "Frontend Development",
    shortName: "Frontend",
    tagline: "Xây dựng giao diện web hiện đại",
    description:
      "Từ HTML/CSS cơ bản đến React, Next.js và các kỹ thuật tối ưu hiệu suất giao diện. Làm chủ UI/UX code để tạo ra trải nghiệm người dùng tuyệt vời.",
    icon: "🖥️",
    color: "#60A5FA",
    gradient: "from-blue-400 to-cyan-500",
    borderColor: "border-blue-500/30",
    textColor: "text-blue-400",
    bgColor: "bg-blue-500/10",
    duration: "3–5 tháng",
    level: "Cơ bản → Nâng cao",
    outcomes: [
      "Frontend Developer",
      "React Developer",
      "Next.js Developer",
    ],
    tools: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Figma"],
    href: "/courses/frontend",
    popular: true,
  },
  {
    id: "backend",
    name: "Backend Development",
    shortName: "Backend",
    tagline: "Xây dựng server & hệ thống mạnh mẽ",
    description:
      "Node.js hoặc .NET — 2 lộ trình chuyên sâu đưa bạn từ RESTful API đến kiến trúc microservices, bảo mật, và deploy production.",
    icon: "⚙️",
    color: "#4ADE80",
    gradient: "from-green-400 to-emerald-500",
    borderColor: "border-green-500/30",
    textColor: "text-green-400",
    bgColor: "bg-green-500/10",
    duration: "3–6 tháng",
    level: "Cơ bản → Nâng cao",
    outcomes: [
      "Backend Developer",
      "Node.js Developer",
      ".NET Developer",
    ],
    tools: ["Node.js", "NestJS", ".NET", "PostgreSQL", "Docker"],
    href: "/courses/backend",
    popular: true,
  },
  {
    id: "uiux",
    name: "UI/UX Design",
    shortName: "UI/UX",
    tagline: "Thiết kế sản phẩm lấy người dùng làm trung tâm",
    description:
      "Nghiên cứu người dùng, wireframe, prototype đến handoff design. Sử dụng Figma thành thạo và hiểu quy trình làm việc cùng dev team.",
    icon: "🎨",
    color: "#F472B6",
    gradient: "from-pink-400 to-rose-500",
    borderColor: "border-pink-500/30",
    textColor: "text-pink-400",
    bgColor: "bg-pink-500/10",
    duration: "2–4 tháng",
    level: "Cơ bản → Nâng cao",
    outcomes: [
      "UI/UX Designer",
      "Product Designer",
      "UX Researcher",
    ],
    tools: ["Figma", "FigJam", "Maze", "Hotjar", "Zeplin"],
    href: "/courses/uiux",
  },
  {
    id: "ba",
    name: "Business Analyst",
    shortName: "BA",
    tagline: "Cầu nối giữa business và technology",
    description:
      "Phân tích nghiệp vụ, viết tài liệu yêu cầu, quản lý backlog và làm việc với stakeholders. Kỹ năng cần thiết để trở thành BA, PO hay PM.",
    icon: "📊",
    color: "#FBBF24",
    gradient: "from-amber-400 to-yellow-500",
    borderColor: "border-amber-500/30",
    textColor: "text-amber-400",
    bgColor: "bg-amber-500/10",
    duration: "2–3 tháng",
    level: "Cơ bản → Thực chiến",
    outcomes: [
      "Business Analyst",
      "Product Owner",
      "System Analyst",
    ],
    tools: ["Jira", "Confluence", "Miro", "Draw.io", "Excel/SQL"],
    href: "/courses/ba",
  },
  {
    id: "tester",
    name: "Software Testing",
    shortName: "Tester",
    tagline: "Đảm bảo chất lượng phần mềm",
    description:
      "Manual testing đến automation testing với Selenium, Playwright. Hiểu SDLC, viết test case, bug report và làm việc trong môi trường Agile/Scrum.",
    icon: "🧪",
    color: "#34D399",
    gradient: "from-emerald-400 to-teal-500",
    borderColor: "border-emerald-500/30",
    textColor: "text-emerald-400",
    bgColor: "bg-emerald-500/10",
    duration: "2–3 tháng",
    level: "Cơ bản → Automation",
    outcomes: [
      "QA Engineer",
      "QC Tester",
      "Automation Tester",
    ],
    tools: ["Selenium", "Playwright", "Jira", "Postman", "TestRail"],
    href: "/courses/tester",
  },
  {
    id: "devops",
    name: "DevOps & Cloud",
    shortName: "DevOps",
    tagline: "Tự động hóa, deploy và vận hành hệ thống",
    description:
      "CI/CD pipeline, containerization với Docker/K8s, cloud infrastructure trên AWS/Azure. Kỹ năng sẵn sàng cho môi trường enterprise.",
    icon: "🚀",
    color: "#A78BFA",
    gradient: "from-violet-400 to-purple-500",
    borderColor: "border-violet-500/30",
    textColor: "text-violet-400",
    bgColor: "bg-violet-500/10",
    duration: "3–5 tháng",
    level: "Trung cấp → Chuyên sâu",
    outcomes: [
      "DevOps Engineer",
      "Cloud Engineer",
      "SRE",
    ],
    tools: ["Docker", "Kubernetes", "AWS", "GitHub Actions", "Terraform"],
    href: "/courses/devops",
  },
  {
    id: "ai",
    name: "AI / Machine Learning",
    shortName: "AI",
    tagline: "Ứng dụng trí tuệ nhân tạo vào sản phẩm thực",
    description:
      "Python cho data science, machine learning cơ bản đến deep learning và LLM integration. Xây dựng AI features cho sản phẩm của bạn.",
    icon: "🤖",
    color: "#F97316",
    gradient: "from-orange-400 to-red-500",
    borderColor: "border-orange-500/30",
    textColor: "text-orange-400",
    bgColor: "bg-orange-500/10",
    duration: "4–6 tháng",
    level: "Cơ bản → Ứng dụng",
    outcomes: [
      "AI Engineer",
      "ML Engineer",
      "Data Scientist",
    ],
    tools: ["Python", "PyTorch", "scikit-learn", "OpenAI API", "LangChain"],
    href: "/courses/ai",
    popular: true,
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// LEARNING PATH COMBOS
// ─────────────────────────────────────────────────────────────────────────────
export const learningCombos = [
  {
    id: "fullstack",
    name: "Fullstack Developer",
    description: "Làm chủ cả FE lẫn BE để build product từ đầu đến cuối",
    tracks: ["frontend", "backend"],
    duration: "6–9 tháng",
    icon: "⚡",
    color: "from-blue-500 to-green-500",
  },
  {
    id: "product",
    name: "Product Team",
    description: "Làm sản phẩm hoàn chỉnh: thiết kế, phân tích, phát triển",
    tracks: ["uiux", "ba", "frontend"],
    duration: "5–7 tháng",
    icon: "🛍️",
    color: "from-pink-500 to-amber-500",
  },
  {
    id: "quality",
    name: "DevOps & Quality",
    description: "Đảm bảo chất lượng và vận hành hệ thống ổn định",
    tracks: ["tester", "devops"],
    duration: "4–6 tháng",
    icon: "🛡️",
    color: "from-emerald-500 to-violet-500",
  },
  {
    id: "ai-product",
    name: "AI Product Builder",
    description: "Xây dựng sản phẩm tích hợp AI từ backend đến model",
    tracks: ["backend", "ai"],
    duration: "6–10 tháng",
    icon: "🧠",
    color: "from-orange-500 to-purple-500",
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// OUTCOMES / JOB MARKET
// ─────────────────────────────────────────────────────────────────────────────
export const jobOutcomes = [
  {
    track: "Frontend",
    icon: "🖥️",
    color: "text-blue-400",
    borderColor: "border-blue-500/30",
    bgColor: "bg-blue-500/10",
    positions: ["Frontend Dev", "React Dev", "Next.js Dev"],
    salaryRange: "10–25 triệu",
    demand: "Rất cao",
  },
  {
    track: "Backend",
    icon: "⚙️",
    color: "text-green-400",
    borderColor: "border-green-500/30",
    bgColor: "bg-green-500/10",
    positions: ["Backend Dev", "Node.js Dev", ".NET Dev"],
    salaryRange: "12–30 triệu",
    demand: "Rất cao",
  },
  {
    track: "UI/UX",
    icon: "🎨",
    color: "text-pink-400",
    borderColor: "border-pink-500/30",
    bgColor: "bg-pink-500/10",
    positions: ["UI Designer", "UX Designer", "Product Designer"],
    salaryRange: "10–22 triệu",
    demand: "Cao",
  },
  {
    track: "BA",
    icon: "📊",
    color: "text-amber-400",
    borderColor: "border-amber-500/30",
    bgColor: "bg-amber-500/10",
    positions: ["Business Analyst", "Product Owner", "System Analyst"],
    salaryRange: "12–28 triệu",
    demand: "Cao",
  },
  {
    track: "Tester",
    icon: "🧪",
    color: "text-emerald-400",
    borderColor: "border-emerald-500/30",
    bgColor: "bg-emerald-500/10",
    positions: ["QA Engineer", "QC Tester", "Automation Tester"],
    salaryRange: "10–20 triệu",
    demand: "Trung bình",
  },
  {
    track: "DevOps",
    icon: "🚀",
    color: "text-violet-400",
    borderColor: "border-violet-500/30",
    bgColor: "bg-violet-500/10",
    positions: ["DevOps Engineer", "Cloud Engineer", "SRE"],
    salaryRange: "18–40 triệu",
    demand: "Rất cao",
  },
  {
    track: "AI",
    icon: "🤖",
    color: "text-orange-400",
    borderColor: "border-orange-500/30",
    bgColor: "bg-orange-500/10",
    positions: ["AI Engineer", "ML Engineer", "Data Scientist"],
    salaryRange: "20–50 triệu",
    demand: "Rất cao",
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// TESTIMONIALS
// ─────────────────────────────────────────────────────────────────────────────
export const testimonials = [
  {
    id: 1,
    name: "Nguyễn Minh Khoa",
    role: "Frontend Developer tại VNPT",
    track: "Frontend",
    trackColor: "text-blue-400",
    avatar: "NK",
    avatarBg: "bg-blue-500/20",
    content:
      "Trước khi học tôi chỉ biết HTML CSS. Sau 4 tháng đã có công việc Frontend Dev với mức lương hơn 12 triệu. Mentor hỗ trợ rất tận tình, bài tập sát thực tế.",
    rating: 5,
    monthsToJob: 4,
  },
  {
    id: 2,
    name: "Trần Thị Hương",
    role: "Backend Developer tại FPT Software",
    track: "Backend",
    trackColor: "text-green-400",
    avatar: "TH",
    avatarBg: "bg-green-500/20",
    content:
      "Khóa Node.js rất chi tiết từ cơ bản đến nâng cao. Đặc biệt phần Docker và deploy production giúp tôi tự tin khi đi phỏng vấn. Đã nhận offer trong vòng 1 tháng sau khi tốt nghiệp.",
    rating: 5,
    monthsToJob: 5,
  },
  {
    id: 3,
    name: "Lê Hoàng Phúc",
    role: "UI/UX Designer tại Momo",
    track: "UI/UX",
    trackColor: "text-pink-400",
    avatar: "LP",
    avatarBg: "bg-pink-500/20",
    content:
      "Học từ nghề photographer chuyển sang UI/UX. Chương trình rất bài bản, project cuối khóa được mentor review kỹ. Portfolio của tôi được 3 công ty liên hệ sau khi đăng lên Behance.",
    rating: 5,
    monthsToJob: 3,
  },
  {
    id: 4,
    name: "Phạm Văn Đức",
    role: "Business Analyst tại TechComBank",
    track: "BA",
    trackColor: "text-amber-400",
    avatar: "PD",
    avatarBg: "bg-amber-500/20",
    content:
      "Từ vị trí kế toán muốn chuyển sang IT, khóa BA là lựa chọn đúng đắn. Học cách viết BRD, FSD và làm việc với Jira giúp tôi tự tin trong công việc hiện tại.",
    rating: 5,
    monthsToJob: 6,
  },
  {
    id: 5,
    name: "Võ Ngọc Linh",
    role: "QA Engineer tại Tiki",
    track: "Tester",
    trackColor: "text-emerald-400",
    avatar: "VL",
    avatarBg: "bg-emerald-500/20",
    content:
      "Phần automation testing với Playwright thực sự rất hữu ích. Tôi áp dụng ngay vào dự án thực tế. Instructor giải thích rõ ràng, dễ hiểu cho người mới.",
    rating: 5,
    monthsToJob: 4,
  },
  {
    id: 6,
    name: "Đặng Trung Hiếu",
    role: "AI Engineer tại VinAI",
    track: "AI",
    trackColor: "text-orange-400",
    avatar: "DH",
    avatarBg: "bg-orange-500/20",
    content:
      "Background toán, lập trình Python cơ bản. Sau 5 tháng đã tự xây được mô hình ML và tích hợp OpenAI API vào backend. Đây là khóa học tốt nhất tôi từng tham gia.",
    rating: 5,
    monthsToJob: 5,
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// MENTORS
// ─────────────────────────────────────────────────────────────────────────────
export const mentors = [
  {
    id: 1,
    name: "Nguyễn Văn An",
    role: "Senior Frontend Engineer",
    company: "Google",
    track: "Frontend",
    trackColor: "text-blue-400",
    trackBg: "bg-blue-500/10",
    trackBorder: "border-blue-500/30",
    avatar: "NA",
    avatarGradient: "from-blue-400 to-cyan-500",
    experience: "8+ năm",
    specialties: ["React", "Next.js", "Performance"],
  },
  {
    id: 2,
    name: "Trần Minh Tuấn",
    role: "Lead Backend Engineer",
    company: "Shopee",
    track: "Backend",
    trackColor: "text-green-400",
    trackBg: "bg-green-500/10",
    trackBorder: "border-green-500/30",
    avatar: "TT",
    avatarGradient: "from-green-400 to-emerald-500",
    experience: "10+ năm",
    specialties: ["Node.js", "Microservices", "AWS"],
  },
  {
    id: 3,
    name: "Lê Thị Mai",
    role: "Principal UX Designer",
    company: "Grab",
    track: "UI/UX",
    trackColor: "text-pink-400",
    trackBg: "bg-pink-500/10",
    trackBorder: "border-pink-500/30",
    avatar: "LM",
    avatarGradient: "from-pink-400 to-rose-500",
    experience: "7+ năm",
    specialties: ["Design System", "User Research", "Figma"],
  },
  {
    id: 4,
    name: "Phạm Hùng Cường",
    role: "Senior Business Analyst",
    company: "PwC Vietnam",
    track: "BA",
    trackColor: "text-amber-400",
    trackBg: "bg-amber-500/10",
    trackBorder: "border-amber-500/30",
    avatar: "PC",
    avatarGradient: "from-amber-400 to-yellow-500",
    experience: "9+ năm",
    specialties: ["Agile/Scrum", "Requirements", "Stakeholder Mgmt"],
  },
  {
    id: 5,
    name: "Hoàng Thị Thu",
    role: "QA Lead",
    company: "Axon Active",
    track: "Tester",
    trackColor: "text-emerald-400",
    trackBg: "bg-emerald-500/10",
    trackBorder: "border-emerald-500/30",
    avatar: "HT",
    avatarGradient: "from-emerald-400 to-teal-500",
    experience: "6+ năm",
    specialties: ["Automation", "API Testing", "ISTQB"],
  },
  {
    id: 6,
    name: "Bùi Thanh Minh",
    role: "DevOps Architect",
    company: "FPT Cloud",
    track: "DevOps",
    trackColor: "text-violet-400",
    trackBg: "bg-violet-500/10",
    trackBorder: "border-violet-500/30",
    avatar: "BM",
    avatarGradient: "from-violet-400 to-purple-500",
    experience: "11+ năm",
    specialties: ["K8s", "Terraform", "AWS/GCP"],
  },
  {
    id: 7,
    name: "Ngô Đức Khải",
    role: "AI Research Engineer",
    company: "VinAI Research",
    track: "AI",
    trackColor: "text-orange-400",
    trackBg: "bg-orange-500/10",
    trackBorder: "border-orange-500/30",
    avatar: "NK",
    avatarGradient: "from-orange-400 to-red-500",
    experience: "7+ năm",
    specialties: ["LLM", "PyTorch", "MLOps"],
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// FAQ
// ─────────────────────────────────────────────────────────────────────────────
export const faqs = [
  {
    question: "Tôi chưa biết gì về lập trình có học được không?",
    answer:
      "Hoàn toàn được! Tất cả các khóa học đều bắt đầu từ cơ bản nhất. Chúng tôi có mentor đồng hành trong suốt quá trình học và hỗ trợ qua Slack/Zalo 24/7.",
  },
  {
    question: "Thời gian học như thế nào? Có linh hoạt không?",
    answer:
      "Học theo lịch linh hoạt — có thể chọn học buổi tối hoặc cuối tuần. Video bài giảng được ghi lại để bạn xem lại bất kỳ lúc nào. Không yêu cầu nghỉ việc để học.",
  },
  {
    question: "Sau khi học xong có được hỗ trợ tìm việc không?",
    answer:
      "Có. Chúng tôi có Career Center hỗ trợ review CV, mock interview và kết nối với 50+ doanh nghiệp đối tác. Học viên được hỗ trợ đến khi có việc làm.",
  },
  {
    question: "Học phí như thế nào? Có trả góp không?",
    answer:
      "Học phí tùy theo từng track, dao động từ 3–8 triệu. Hỗ trợ trả góp 0% lãi suất qua các ngân hàng đối tác. Có học bổng 20–50% cho học viên xuất sắc.",
  },
  {
    question: "Tôi có thể học nhiều track cùng lúc không?",
    answer:
      "Chúng tôi gợi ý học tuần tự hoặc theo combo để đạt hiệu quả tốt nhất. Bạn có thể đăng ký tư vấn miễn phí để được định hướng lộ trình phù hợp.",
  },
  {
    question: "Chứng chỉ có được công nhận không?",
    answer:
      "Chứng chỉ hoàn thành khóa học được 50+ doanh nghiệp đối tác công nhận. Ngoài ra, chương trình còn hỗ trợ luyện thi các chứng chỉ quốc tế như AWS, Google Cloud, ISTQB.",
  },
];
