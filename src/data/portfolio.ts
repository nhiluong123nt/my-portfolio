export type OwnershipLevel =
  | "EXECUTION"
  | "COORDINATION"
  | "SUPPORT"
  | "PARTICIPATION";

export interface WorkStep {
  number: string;
  title: string;
  keywords: string;
  description: string;
  accent: "blue" | "red";
}

export interface CompetencyItem {
  label: string;
  description: string;
  accent: "blue" | "red";
}

export interface ExperienceItem {
  id: string;
  company: string;
  shortName: string;
  role: string;
  period: string;
  location?: string;
  summary: string;
  levels: OwnershipLevel[];
  highlights: {
    text: string;
    level: OwnershipLevel;
  }[];
  tools: string[];
}

export interface CaseStudyItem {
  id: string;
  title: string;
  organization: string;
  period: string;
  roleLevel: string;
  tag: string;
  summary: string;
  context: string;
  problem: string;
  actions: string[];
  tools: string[];
  outcome: string;
  lesson: string;
}

export interface CertificateItem {
  id: string;
  title: string;
  shortTitle: string;
  issuer: string;
  date: string;
  credentialId?: string;
  category:
    | "HR & Ngoại ngữ"
    | "MOS 365"
    | "Project Management"
    | "Canva & Digital";
  pdfPath?: string;
  verifyUrl?: string;
  redactedNote?: string;
  highlights?: string[];
}

export const PROFILE = {
  fullName: "Lương Thị Yến Nhi",
  displayName: "LƯƠNG THỊ YẾN NHI",
  shortName: "Yến Nhi",
  year: "2026",
  birthYear: "2004",
  roleBadge: "HR ADMINISTRATION · OFFICE OPERATIONS · ADMIN",
  footerLabel: "LƯƠNG THỊ YẾN NHI · HR & ADMIN OPERATIONS",
  location: "Phường Thủ Đức, TP Hồ Chí Minh",
  phone: "0344 342 454",
  phoneHref: "tel:0344342454",
  email: "nhiluong123nt@gmail.com",
  emailHref: "mailto:nhiluong123nt@gmail.com",
  avatarPath: "/images/avatar.jpg",
  portraits: {
    intro: "/images/portrait-intro.jpg",
    about: "/images/portrait-about.jpg",
    contact: "/images/portrait-contact.jpg",
  },
  pillarsLine1: "HR Admin · Office Operations · Asset & Inventory",
  pillarsLine2: "Recruitment Support · Coordination · Data & Systems",
  flowLine: "ORGANIZE → COORDINATE → EXECUTE → IMPROVE",
  aboutSubtitle: "HR ADMINISTRATION · OFFICE OPERATIONS · IT-DRIVEN ORGANIZATION",
  aboutParagraphs: [
    "Nền tảng đào tạo ngành Công nghệ Thông tin (Chuyên ngành Công nghệ phần mềm, HUTECH — GPA 3.20/4.0) kết hợp với kinh nghiệm thực tế trong vận hành văn phòng, hành chính nhân sự, lễ tân dịch vụ và hỗ trợ tổ chức sự kiện.",
    "Trực tiếp tham gia các nghiệp vụ thực tế tại Inside Bridge Việt Nam (Admin Operations — Fresher & Intern), Công ty phần mềm Mebisoft (HR Intern), Maison de jane Studio (Receptionist) và Khoa CNTT HUTECH (BTC Sự kiện, PG & CTV Văn phòng Khoa).",
    "Thế mạnh ở việc hệ thống hóa dữ liệu, theo dõi tài sản – hàng hóa, điều phối lịch trình và phối hợp liên phòng ban – nhà cung cấp để các đầu việc hằng ngày vận hành rõ ràng, sát sao và đúng tiến độ.",
  ],
  careerDirectionFlow:
    "SUPPORT & EXECUTION → COORDINATION → DATA & PROCESS → RELIABLE OPERATIONS",
  careerDirectionStatement:
    "Phát triển từ nền tảng thực hiện và hỗ trợ nghiệp vụ hành chính – nhân sự thành nhân sự có khả năng chủ động điều phối hoạt động, tổ chức dữ liệu, xây dựng quy trình và ứng dụng công cụ số để giải quyết các bài toán vận hành thực tế.",
  strengths: [
    {
      title: "DATA & SYSTEMS",
      description:
        "Tận dụng nền tảng CNTT để nhập liệu, cập nhật và theo dõi số liệu showroom, hàng hóa, tài sản trên biểu mẫu Google Sheets & Excel có sẵn (ứng dụng AI hỗ trợ xử lý bảng biểu).",
    },
    {
      title: "COORDINATION & OPS",
      description:
        "Phối hợp nhịp nhàng giữa các phòng ban, Quản lý, nhà cung cấp, Ban quản lý tòa nhà và Live Streamer/Host trong vận hành hằng ngày.",
    },
    {
      title: "DOCUMENTATION & DETAIL",
      description:
        "Cẩn thận, tỉ mỉ trong quản lý chứng từ, hồ sơ nhân sự, hỗ trợ chấm công/OT, chuẩn bị onboarding và ghi nhận biên bản cuộc họp.",
    },
  ],
  education: {
    school: "Đại học Công nghệ TP.HCM (HUTECH)",
    major: "Ngành Công nghệ Thông tin — Chuyên ngành Công nghệ phần mềm",
    period: "2022 – 2026",
    gpa: "3.20 / 4.0",
    activity:
      "Thành viên Ban Tổ chức Sự kiện, PG & CTV Văn phòng Khoa CNTT (10/2022 – 06/2024)",
  },
};

export const HOW_I_WORK: WorkStep[] = [
  {
    number: "01",
    title: "RECEIVE & CLARIFY",
    keywords: "Yêu cầu · Thời hạn · Đầu mối liên quan",
    description:
      "Tiếp nhận đầy đủ yêu cầu từ phòng ban, quản lý hoặc khách hàng; làm rõ đầu việc, thời hạn và các bên liên quan trước khi triển khai.",
    accent: "blue",
  },
  {
    number: "02",
    title: "STRUCTURE DATA",
    keywords: "Google Sheets · Biểu mẫu · Hồ sơ",
    description:
      "Chuyển thông tin rời rạc thành bảng theo dõi, danh mục tài sản, hồ sơ ứng viên hoặc checklist có cấu trúc rõ ràng, dễ tra cứu.",
    accent: "red",
  },
  {
    number: "03",
    title: "PLAN & SCHEDULE",
    keywords: "Lịch phỏng vấn · Ca Livestream · Phòng họp",
    description:
      "Sắp xếp lịch làm việc, lịch phỏng vấn, lịch sử dụng khu vực livestream và phân bổ hậu cần – thiết bị hợp lý theo tiến độ.",
    accent: "blue",
  },
  {
    number: "04",
    title: "COORDINATE",
    keywords: "Nội bộ · Nhà cung cấp · BQL Tòa nhà",
    description:
      "Kết nối thông tin liên phòng ban, làm việc với nhà cung cấp, Ban quản lý tòa nhà và Live Streamer/Host để công việc diễn ra thông suốt.",
    accent: "red",
  },
  {
    number: "05",
    title: "EXECUTE & TRACK",
    keywords: "Onboarding · Tài sản · Chấm công · Sự kiện",
    description:
      "Trực tiếp thực hiện và bám sát từng đầu việc từ bàn giao thiết bị, kiểm kê hàng hóa, hỗ trợ chấm công/OT đến vận hành sự kiện.",
    accent: "blue",
  },
  {
    number: "06",
    title: "REVIEW & IMPROVE",
    keywords: "Kiểm tra · Cập nhật · Chuẩn hóa",
    description:
      "Kiểm tra tình trạng hoàn tất, cập nhật dữ liệu kịp thời và rút kinh nghiệm để tối ưu cách theo dõi, biểu mẫu cho các đợt tiếp theo.",
    accent: "red",
  },
];

export const COMPETENCIES_LEFT: CompetencyItem[] = [
  {
    label: "HR ADMINISTRATION",
    description:
      "Hỗ trợ onboarding (chỗ ngồi, thiết bị, tài khoản, hồ sơ), hỗ trợ theo dõi chấm công, phối hợp tổng hợp ngày công/OT và cập nhật dữ liệu nhân sự.",
    accent: "blue",
  },
  {
    label: "RECRUITMENT SUPPORT",
    description:
      "Hỗ trợ đăng tin tuyển dụng đa khối (IT, Sales, Marketing, HR), tiếp đón ứng viên, điều phối lịch phỏng vấn, hỗ trợ quá trình phỏng vấn và cập nhật hồ sơ tuyển dụng.",
    accent: "red",
  },
  {
    label: "OFFICE OPERATIONS",
    description:
      "Điều phối vận hành văn phòng, showroom và khu vực livestream; sắp xếp lịch làm việc, ca livestream/Hot Live và xử lý vấn đề phát sinh hằng ngày.",
    accent: "blue",
  },
  {
    label: "ASSET & INVENTORY",
    description:
      "Theo dõi tài sản, trang thiết bị, vật tư và hàng hóa showroom: nhập kho, cấp phát, mượn – trả, điều chuyển, thu hồi, quản lý thẻ giữ xe và kiểm kê.",
    accent: "blue",
  },
  {
    label: "DOCUMENTATION",
    description:
      "Scan, phân loại, lưu trữ và cập nhật hồ sơ, biểu mẫu trên hệ thống; soạn thảo thông báo, hướng dẫn nội bộ và ghi nhận nội dung cuộc họp.",
    accent: "blue",
  },
];

export const COMPETENCIES_RIGHT: CompetencyItem[] = [
  {
    label: "DATA & SPREADSHEETS",
    description:
      "Nhập liệu, cập nhật và theo dõi số liệu hàng hóa, tài sản, vị trí trưng bày trên biểu mẫu Google Sheets & Microsoft Excel có sẵn (ứng dụng AI hỗ trợ xử lý bảng biểu).",
    accent: "blue",
  },
  {
    label: "STAKEHOLDERS",
    description:
      "Phối hợp liên phòng ban, Quản lý/Trưởng phòng, nhà cung cấp (vệ sinh, bảo trì, sửa chữa), Ban quản lý tòa nhà, ứng viên và khách hàng.",
    accent: "red",
  },
  {
    label: "EVENT LOGISTICS",
    description:
      "Chuẩn bị không gian, tài liệu, hậu cần, tiếp đón và hỗ trợ điều phối người tham gia cho các sự kiện nội bộ và chương trình của Khoa CNTT.",
    accent: "blue",
  },
  {
    label: "DIGITAL & AI TOOLS",
    description:
      "Microsoft Office 365 (Word, Excel, PowerPoint — MOS 365), Google Workspace (Docs, Sheets, Drive, Calendar), Canva AI, ChatGPT & Gemini.",
    accent: "blue",
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "inside-bridge",
    company: "Công ty TNHH Inside Bridge Việt Nam",
    shortName: "Inside Bridge VN",
    role: "Admin Operations – Hành chính & Vận hành (Fresher: 11–12/2026 | Intern: 08–11/2026)",
    period: "08/2026 – 12/2026",
    summary:
      "Phát triển từ Admin Intern lên Fresher: điều phối vận hành văn phòng, showroom và khu vực livestream; quản lý tài sản – vật tư, thu mua & đề nghị thanh toán chi phí vận hành, theo dõi chấm công Livestreamer/Host và cập nhật dữ liệu trên biểu mẫu Google Sheets.",
    levels: ["EXECUTION", "COORDINATION", "SUPPORT"],
    highlights: [
      {
        text: "Điều phối hoạt động hành chính – vận hành văn phòng, showroom và phòng họp; làm việc trực tiếp với nhà cung cấp, Ban quản lý tòa nhà và tham gia góp ý chỉnh sửa quy trình vận hành.",
        level: "COORDINATION",
      },
      {
        text: "Thực hiện quy trình thu mua vật tư/thiết bị và đề nghị thanh toán chi phí vận hành; theo dõi quản lý tài sản, trang thiết bị, văn phòng phẩm và hàng hóa trưng bày (nhập kho, cấp phát, mượn – trả, điều chuyển, kiểm kê định kỳ).",
        level: "EXECUTION",
      },
      {
        text: "Điều phối lịch làm việc, các ca livestream và Hot Live cho đội ngũ Livestreamer/Host; theo dõi chấm công, phân bổ khu vực/phòng làm việc và xử lý yêu cầu phát sinh.",
        level: "COORDINATION",
      },
      {
        text: "Cập nhật, theo dõi số liệu hàng hóa, thương hiệu, sản phẩm và vị trí trưng bày tại showroom trên biểu mẫu Google Sheets có sẵn (ứng dụng AI hỗ trợ xử lý bảng biểu).",
        level: "EXECUTION",
      },
      {
        text: "Hỗ trợ onboarding (chỗ ngồi, thiết bị, điều kiện làm việc); cập nhật lưu trữ hồ sơ, biểu mẫu, soạn thảo thông báo/hướng dẫn nội bộ và phối hợp tổ chức, lo hậu cần cho sự kiện nội bộ.",
        level: "SUPPORT",
      },
    ],
    tools: [
      "Google Sheets",
      "Thu mua & Đề nghị thanh toán",
      "Google Workspace",
      "Showroom Tracker",
    ],
  },
  {
    id: "mebisoft",
    company: "Công ty Phần mềm Mebisoft (Startup công nghệ)",
    shortName: "Mebisoft",
    role: "HR Intern | Thực tập sinh Nhân sự",
    period: "12/2025 – 04/2026",
    summary:
      "Hỗ trợ tuyển dụng & tiếp đón ứng viên, tham gia hỗ trợ xây dựng quy trình & nội quy công ty (phỏng vấn, onboarding, offboarding), hỗ trợ chấm công/OT, quản trị phần mềm chấm công và vận hành văn phòng.",
    levels: ["EXECUTION", "COORDINATION", "SUPPORT"],
    highlights: [
      {
        text: "Hỗ trợ xây dựng quy trình & nội quy công ty: tham gia hỗ trợ xây dựng quy trình phỏng vấn, tiếp nhận nhân sự mới (onboarding), nghỉ việc (offboarding), nội quy văn phòng và các quy định nội bộ.",
        level: "SUPPORT",
      },
      {
        text: "Hỗ trợ tuyển dụng & điều phối ứng viên: hỗ trợ đăng tin tuyển dụng đa khối (Sales, Marketing, IT, HR); tiếp đón ứng viên, sắp xếp & điều phối lịch phỏng vấn, hỗ trợ quá trình phỏng vấn và cập nhật hồ sơ tuyển dụng.",
        level: "SUPPORT",
      },
      {
        text: "Phối hợp tiếp nhận nhân sự mới (chỗ ngồi, thiết bị, tài khoản, hồ sơ) và hỗ trợ thủ tục nhận việc – bàn giao – nghỉ việc (onboarding/offboarding).",
        level: "SUPPORT",
      },
      {
        text: "Hỗ trợ theo dõi dữ liệu chấm công, phối hợp tổng hợp ngày công/OT; hỗ trợ quản trị phần mềm chấm công, hệ thống nội bộ và xử lý vấn đề hành chính của nhân viên.",
        level: "SUPPORT",
      },
      {
        text: "Theo dõi tài sản, thiết bị văn phòng (bàn giao, thu hồi, thẻ giữ xe); chuẩn bị phòng họp, ghi nhận biên bản cuộc họp (meeting minutes) với Quản lý, Trưởng phòng, Phó Giám đốc và làm việc với nhà cung cấp, BQL tòa nhà.",
        level: "COORDINATION",
      },
    ],
    tools: [
      "Phần mềm chấm công",
      "Quy trình Onboarding/Offboarding",
      "Hệ thống nội bộ",
      "Excel & Google Workspace",
    ],
  },
  {
    id: "maison-de-jane",
    company: "Maison de jane - Eyebrows And Lips Studio",
    shortName: "Maison de jane",
    role: "Receptionist | Nhân viên Lễ tân",
    period: "06/2023 – 01/2026",
    summary:
      "Đảm nhiệm tiếp đón khách hàng, cập nhật hồ sơ dịch vụ, điều phối lịch hẹn và xử lý linh hoạt các tình huống phát sinh trong quá trình vận hành studio.",
    levels: ["EXECUTION", "COORDINATION"],
    highlights: [
      {
        text: "Tiếp đón khách hàng, cung cấp thông tin rõ ràng và hỗ trợ xuyên suốt quá trình sử dụng dịch vụ.",
        level: "EXECUTION",
      },
      {
        text: "Tiếp nhận, cập nhật chính xác thông tin khách hàng, biểu mẫu và hồ sơ dịch vụ liên quan.",
        level: "EXECUTION",
      },
      {
        text: "Sắp xếp lịch hẹn, phối hợp hoạt động giữa các bộ phận dịch vụ và đảm bảo quy trình tiếp đón diễn ra thuận lợi.",
        level: "COORDINATION",
      },
      {
        text: "Tiếp nhận yêu cầu, bình tĩnh xử lý tình huống phát sinh và phối hợp giải quyết vấn đề trong quá trình vận hành.",
        level: "COORDINATION",
      },
    ],
    tools: ["Quản lý lịch hẹn", "Hồ sơ khách hàng", "Giao tiếp dịch vụ"],
  },
  {
    id: "hutech-it",
    company: "Khoa Công nghệ Thông tin – Đại học HUTECH",
    shortName: "Khoa CNTT HUTECH",
    role: "Thành viên Ban Tổ chức Sự kiện, PG & CTV Văn phòng Khoa",
    period: "10/2022 – 06/2024",
    summary:
      "Tham gia Ban Tổ chức & điều phối hậu cần cho các chương trình lớn của Khoa (HUTECH IT Open Day, HUTECH IT Got Talent, Hội thảo & Talkshow doanh nghiệp), trực tiếp đảm nhận vai trò PG/Lễ tân đón tiếp đối tác và hỗ trợ hành chính Văn phòng Khoa.",
    levels: ["EXECUTION", "COORDINATION", "SUPPORT"],
    highlights: [
      {
        text: "Ban Tổ chức & Điều phối sự kiện: Tham gia tổ chức, chuẩn bị hậu cần, setup không gian, tài liệu, quà tặng và vật phẩm sự kiện (backdrop, standee, ấn phẩm truyền thông) cho các chương trình lớn của Khoa (HUTECH IT Open Day, HUTECH IT Got Talent, chuỗi Hội thảo & Talkshow doanh nghiệp).",
        level: "COORDINATION",
      },
      {
        text: "Vai trò PG & Tiếp đón đối tác: Trực tiếp đảm nhận vai trò PG/Lễ tân đón tiếp khách mời, diễn giả và đại diện doanh nghiệp; hỗ trợ check-in, hướng dẫn người tham gia và duy trì hình ảnh chuyên nghiệp xuyên suốt chương trình.",
        level: "EXECUTION",
      },
      {
        text: "Vận hành hiện trường & Xử lý phát sinh: Phối hợp cùng đội ngũ CTV kiểm soát tiến độ theo kịch bản, phân luồng người tham gia và xử lý kịp thời các tình huống phát sinh tại điểm tổ chức.",
        level: "COORDINATION",
      },
      {
        text: "Hỗ trợ hành chính Văn phòng Khoa: Tiếp nhận thông tin, hướng dẫn sinh viên, sắp xếp và lưu trữ hồ sơ, tài liệu theo yêu cầu.",
        level: "SUPPORT",
      },
    ],
    tools: [
      "Tổ chức & Hậu cần sự kiện",
      "PG & Tiếp đón đối tác",
      "Điều phối hiện trường",
      "Hành chính văn phòng",
    ],
  },
];

export const CASE_STUDIES: CaseStudyItem[] = [
  {
    id: "showroom-sheets-system",
    title: "Cập nhật & Theo dõi Dữ liệu Showroom, Hàng hóa & Tài sản trên Google Sheets",
    organization: "Công ty TNHH Inside Bridge Việt Nam",
    period: "08/2026 – 12/2026",
    roleLevel: "EXECUTION & COORDINATION",
    tag: "DATA & INVENTORY OPS",
    summary:
      "Cập nhật, đối chiếu và theo dõi số liệu hàng hóa, thương hiệu, vị trí trưng bày showroom cùng nhật ký tài sản nhập – mượn – trả – kiểm kê trên biểu mẫu Google Sheets có sẵn.",
    context:
      "Văn phòng kết hợp showroom trưng bày nhiều thương hiệu/sản phẩm cùng khu vực livestream có tần suất mượn – trả thiết bị và luân chuyển hàng hóa liên tục mỗi ngày.",
    problem:
      "Hàng mẫu và thiết bị luân chuyển liên tục cho các ca livestream đòi hỏi việc nhập liệu, cập nhật trạng thái và đối chiếu kiểm kê phải sát sao, tránh thất thoát hoặc sai lệch số liệu.",
    actions: [
      "Cập nhật đầy đủ, chính xác số liệu theo thương hiệu, danh mục sản phẩm, vị trí trưng bày tại showroom và tình trạng sử dụng trên biểu mẫu Google Sheets có sẵn.",
      "Theo dõi sát các lượt nhập kho, cấp phát, mượn – trả, điều chuyển và thực hiện kiểm kê định kỳ; ứng dụng AI hỗ trợ xử lý bảng biểu và rà soát thông tin.",
      "Phối hợp với đội vận hành và Live Streamer/Host để cập nhật trạng thái thiết bị, hàng mẫu trước và sau mỗi ca livestream/Hot Live; tham gia góp ý chỉnh sửa quy trình vận hành thực tế.",
    ],
    tools: ["Google Sheets", "Google Drive", "Checklist kiểm kê", "Quy trình mượn – trả"],
    outcome:
      "Giúp dữ liệu hàng hóa và thiết bị được cập nhật xuyên suốt, dễ tra cứu vị trí trưng bày và hỗ trợ công tác kiểm kê định kỳ chủ động, rõ ràng hơn.",
    lesson:
      "Một bảng theo dõi hiệu quả không cần quá phức tạp về kỹ thuật, mà cần sát luồng vận hành thực tế để mọi bên liên quan dễ cập nhật và tin tưởng sử dụng hằng ngày.",
  },
  {
    id: "recruitment-interview-coordination",
    title: "Hỗ trợ tuyển dụng, tiếp đón ứng viên & xây dựng quy trình nhân sự",
    organization: "Công ty Phần mềm Mebisoft",
    period: "12/2025 – 04/2026",
    roleLevel: "SUPPORT & COORDINATION",
    tag: "RECRUITMENT & HR SOP",
    summary:
      "Hỗ trợ đăng tin tuyển dụng, tiếp đón ứng viên, điều phối lịch phỏng vấn đa phòng ban và tham gia hỗ trợ xây dựng quy trình phỏng vấn, onboarding, offboarding cùng nội quy văn phòng.",
    context:
      "Doanh nghiệp startup công nghệ tuyển dụng nhiều khối vị trí (IT, Sales, Marketing, HR) đồng thời cần chuẩn hóa các quy trình nhân sự nội bộ và trải nghiệm tiếp đón ứng viên.",
    problem:
      "Lịch phỏng vấn giữa nhiều phòng ban dễ bị chồng chéo, hồ sơ ứng viên cần được cập nhật kịp thời và các bước từ phỏng vấn đến nhận việc – nghỉ việc cần có quy trình thống nhất.",
    actions: [
      "Hỗ trợ đăng tin tuyển dụng, tiếp nhận thông tin và liên hệ xác nhận lịch phỏng vấn giữa ứng viên với các trưởng bộ phận.",
      "Trực tiếp tiếp đón ứng viên đến văn phòng, chuẩn bị phòng phỏng vấn, hỗ trợ quá trình phỏng vấn và cập nhật hồ sơ tuyển dụng đầy đủ.",
      "Tham gia hỗ trợ xây dựng quy trình phỏng vấn, quy trình tiếp nhận nhân sự mới (onboarding), quy trình nghỉ việc (offboarding) và nội quy văn phòng.",
    ],
    tools: [
      "Tracking Sheet tuyển dụng",
      "Google Calendar",
      "Quy trình Onboarding / Offboarding",
    ],
    outcome:
      "Góp phần giữ trải nghiệm tiếp đón ứng viên chuyên nghiệp, hạn chế trùng lịch phỏng vấn và hỗ trợ hoàn thiện bộ quy trình – nội quy nhân sự rõ ràng hơn cho văn phòng.",
    lesson:
      "Sự chỉn chu ở khâu tiếp đón, sắp xếp lịch và cập nhật hồ sơ là nền tảng giúp bộ phận nhân sự vận hành mượt mà và tạo ấn tượng tốt ngay từ lần đầu ứng viên đến công ty.",
  },
  {
    id: "onboarding-workplace-ops",
    title: "Chuẩn hóa điều phối Onboarding & Tiện ích vận hành văn phòng",
    organization: "Mebisoft & Inside Bridge Việt Nam",
    period: "12/2025 – 12/2026",
    roleLevel: "SUPPORT & COORDINATION",
    tag: "HR & WORKPLACE OPS",
    summary:
      "Phối hợp chuẩn bị đầy đủ chỗ ngồi, thiết bị, tài khoản, hồ sơ và hướng dẫn nội bộ cho nhân sự mới song song với điều phối nhà cung cấp và Ban quản lý tòa nhà.",
    context:
      "Quá trình tiếp nhận nhân sự mới và duy trì không gian làm việc liên quan đến nhiều đầu mối cùng lúc: IT/thiết bị, hành chính, bảo vệ/thẻ giữ xe, nhà cung cấp và Ban quản lý tòa nhà.",
    problem:
      "Các đầu việc nhỏ nhưng phụ thuộc chéo (chỗ ngồi, máy tính, tài khoản, hồ sơ, thẻ xe, phòng họp) dễ bị thiếu sót nếu không có đầu mối kiểm tra và theo sát trước ngày nhận việc.",
    actions: [
      "Lập danh mục chuẩn bị trước ngày onboarding: vị trí ngồi, trang thiết bị bàn giao, tài khoản nội bộ, biểu mẫu và hồ sơ nhân sự.",
      "Phối hợp với nhà cung cấp và Ban quản lý tòa nhà xử lý kịp thời các nhu cầu vệ sinh, bảo trì, sửa chữa, thẻ giữ xe và dịch vụ văn phòng.",
      "Soạn thảo thông báo, hướng dẫn nội bộ và ghi nhận nội dung các cuộc họp điều hành để theo dõi đầu việc liên phòng ban.",
    ],
    tools: ["Checklist Onboarding", "Biểu mẫu nội bộ", "Vendor & Building Coordination"],
    outcome:
      "Đảm bảo nhân sự mới có đầy đủ điều kiện làm việc ngay từ ngày đầu và không gian văn phòng – phòng họp luôn sẵn sàng cho hoạt động hằng ngày.",
    lesson:
      "Hành chính – nhân sự hiệu quả nằm ở sự chủ động chuẩn bị trước một bước và giữ thông tin thông suốt giữa tất cả các bên liên quan.",
  },
];

export const VERIFIED_CERTIFICATES: CertificateItem[] = [
  {
    id: "vinatrain-hr",
    title: "Chứng nhận Đào tạo Hành Chính Nhân Sự (Human Resource Administration)",
    shortTitle: "Hành Chính Nhân Sự (Giỏi · 8.6)",
    issuer: "Công ty TNHH VinaTrain Việt Nam",
    date: "10/07/2026",
    credentialId: "VNT/HR-37152",
    category: "HR & Ngoại ngữ",
    redactedNote:
      "Đã ẩn ngày sinh chi tiết và nguyên quán trên bản hiển thị công khai để bảo vệ quyền riêng tư.",
    highlights: [
      "Xếp loại tốt nghiệp: Giỏi — Điểm trung bình toàn khóa: 8.6 / 10 (Thi cuối khóa: 8.4/10)",
      "Tuyển Dụng & Đào Tạo: 10 / 10",
      "Bảo Hiểm Xã Hội (8.5/10) · Hợp Đồng Lao Động (8.5/10) · Tiền Lương, Thuế TNCN (8.5/10)",
      "Thời lượng đào tạo: 53 tiết (13/05/2026 – 06/07/2026) — Cấp theo Thông tư 43/2015/BLĐTBXH",
    ],
  },
  {
    id: "hutech-b1",
    title: "Certificate of English Proficiency — CEF Level B1 (Intermediate)",
    shortTitle: "Tiếng Anh CEF B1",
    issuer: "Đại học Công nghệ TP.HCM (HUTECH)",
    date: "10/06/2024",
    credentialId: "DKC24B102161",
    category: "HR & Ngoại ngữ",
    redactedNote:
      "Đã ẩn ngày sinh chi tiết và số sê-ri phôi bằng để bảo vệ quyền riêng tư.",
    highlights: [
      "General English Test at Intermediate Level — Chuẩn CEF Level B1",
      "Ngày thi: 28/05/2024 · Ngày cấp: 10/06/2024 tại Đại học Công nghệ TP.HCM (HUTECH)",
    ],
  },
  {
    id: "mos-associate",
    title: "Microsoft Office Specialist — Associate (Microsoft 365 Apps)",
    shortTitle: "MOS 365 Associate",
    issuer: "Microsoft / Certiport",
    date: "05/06/2026",
    credentialId: "4Q9c-XaNk",
    category: "MOS 365",
    verifyUrl: "https://verify.certiport.com",
    redactedNote: "Đã ẩn số định danh cá nhân (CCCD) để bảo vệ quyền riêng tư.",
  },
  {
    id: "mos-excel",
    title: "Excel Associate (Microsoft 365 Apps)",
    shortTitle: "Excel Associate",
    issuer: "Microsoft / Certiport",
    date: "05/06/2026",
    credentialId: "PoUL-uSze",
    category: "MOS 365",
    verifyUrl: "https://verify.certiport.com",
    redactedNote: "Đã ẩn số định danh cá nhân (CCCD) để bảo vệ quyền riêng tư.",
  },
  {
    id: "mos-word",
    title: "Word Associate (Microsoft 365 Apps)",
    shortTitle: "Word Associate",
    issuer: "Microsoft / Certiport",
    date: "29/05/2026",
    credentialId: "4Jub-XaA7",
    category: "MOS 365",
    verifyUrl: "https://verify.certiport.com",
    redactedNote: "Đã ẩn số định danh cá nhân (CCCD) để bảo vệ quyền riêng tư.",
  },
  {
    id: "mos-powerpoint",
    title: "PowerPoint Associate (Microsoft 365 Apps)",
    shortTitle: "PowerPoint Associate",
    issuer: "Microsoft / Certiport",
    date: "05/06/2026",
    credentialId: "w9neT-H9J4",
    category: "MOS 365",
    verifyUrl: "https://verify.certiport.com",
    redactedNote: "Đã ẩn số định danh cá nhân (CCCD) để bảo vệ quyền riêng tư.",
  },
  {
    id: "seongon-pm",
    title: "Khóa đào tạo Quản lý Dự án Cơ bản",
    shortTitle: "Basic Project Management",
    issuer: "SEONGON (Google Partner)",
    date: "28/08/2026",
    category: "Project Management",
    pdfPath: "/certificates/seongon-pm.pdf",
  },
  {
    id: "canva-ai",
    title: "Làm việc hiệu quả với Canva AI (Module 2)",
    shortTitle: "Canva AI (Module 2)",
    issuer: "Canva Academy for SMEs × SIHUB",
    date: "2026",
    credentialId: "Canva-CERT-4SPS4W8B-Module2",
    category: "Canva & Digital",
    pdfPath: "/certificates/canva-ai.pdf",
  },
  {
    id: "canva-brand",
    title: "Xây dựng thương hiệu uy tín (Module 1)",
    shortTitle: "Brand Building (Module 1)",
    issuer: "Canva Academy for SMEs × SIHUB",
    date: "2026",
    credentialId: "Canva-CERT-4SPSGDLT-Module1",
    category: "Canva & Digital",
    pdfPath: "/certificates/canva-brand.pdf",
  },
  {
    id: "canva-social",
    title: "Tạo nội dung thu hút trên mạng xã hội (Module 3)",
    shortTitle: "Social Media Content (Module 3)",
    issuer: "Canva Academy for SMEs × SIHUB",
    date: "2026",
    credentialId: "Canva-CERT-4SPSSPH5-Module3",
    category: "Canva & Digital",
    pdfPath: "/certificates/canva-social.pdf",
  },
];

export const ADDITIONAL_CREDENTIALS: {
  title: string;
  issuer: string;
  note: string;
}[] = [];

export interface JobPhotoItem {
  id: string;
  jobId: string;
  company: string;
  caption: string;
  detail: string;
  imagePath: string;
  objectPosition?: string;
}

export interface CvDownloadItem {
  id: string;
  label: string;
  subtitle: string;
  filePath: string;
  fileName: string;
}

export const JOB_PHOTOS: JobPhotoItem[] = [
  // Mebisoft Software (4 photos — landscape)
  {
    id: "mebi-jobfair",
    jobId: "mebisoft",
    company: "Công ty Phần mềm Mebisoft",
    caption: "Ngày hội Tuyển dụng & Tiếp đón ứng viên",
    detail:
      "Hỗ trợ gian hàng tuyển dụng Mebisoft tại Job Fair: đón tiếp sinh viên/ứng viên, hướng dẫn nộp hồ sơ và điều phối khu vực trao đổi.",
    imagePath: "/images/jobs/mebisoft-jobfair.jpg",
    objectPosition: "50% 60%",
  },
  {
    id: "mebi-training",
    jobId: "mebisoft",
    company: "Công ty Phần mềm Mebisoft",
    caption: "Hội thảo & Đào tạo nội bộ Mebisoft",
    detail:
      "Chuẩn bị phòng họp, sắp xếp chỗ ngồi và hỗ trợ công tác tổ chức các buổi đào tạo chuyên môn, hội nhập toàn công ty.",
    imagePath: "/images/jobs/mebisoft-training.png",
    objectPosition: "50% 50%",
  },
  {
    id: "mebi-event",
    jobId: "mebisoft",
    company: "Công ty Phần mềm Mebisoft",
    caption: "Sự kiện & Hoạt động quà tặng nội bộ",
    detail:
      "Tham gia chuẩn bị hậu cần, quà tặng và đồng hành cùng các hoạt động sự kiện nội bộ gắn kết nhân sự tại văn phòng Mebisoft.",
    imagePath: "/images/jobs/mebisoft-event.png",
    objectPosition: "50% 52%",
  },
  {
    id: "mebi-office-work",
    jobId: "mebisoft",
    company: "Công ty Phần mềm Mebisoft",
    caption: "Làm việc nhóm tại văn phòng Mebisoft",
    detail:
      "Phối hợp chặt chẽ cùng đội ngũ Hành chính – Nhân sự trong các đầu việc hỗ trợ tuyển dụng, chấm công và vận hành văn phòng hằng ngày.",
    imagePath: "/images/jobs/mebisoft-office-work.jpg",
    objectPosition: "50% 55%",
  },
  {
    id: "mebi-team-bonding",
    jobId: "mebisoft",
    company: "Công ty Phần mềm Mebisoft",
    caption: "Gắn kết cùng Team HR – Admin",
    detail:
      "Hoạt động giao lưu, gắn kết đội ngũ nhân sự trong quá trình thực tập và đồng hành tại Mebisoft.",
    imagePath: "/images/jobs/mebisoft-team-bonding.jpg",
    objectPosition: "50% 62%",
  },

  // Maison de jane Studio (4 photos — portrait)
  {
    id: "mdj-consult",
    jobId: "maison-de-jane",
    company: "Maison de jane Studio",
    caption: "Phối hợp tư vấn dịch vụ",
    detail:
      "Tiếp đón khách hàng và phối hợp trực tiếp cùng chuyên viên trong quá trình tư vấn dịch vụ tại studio.",
    imagePath: "/images/jobs/reception-consult-team.jpg",
    objectPosition: "50% 82%",
  },
  {
    id: "mdj-form",
    jobId: "maison-de-jane",
    company: "Maison de jane Studio",
    caption: "Hướng dẫn hồ sơ & biểu mẫu",
    detail:
      "Tiếp nhận thông tin, hướng dẫn khách hàng điền biểu mẫu và cập nhật hồ sơ dịch vụ chính xác.",
    imagePath: "/images/jobs/reception-form.jpg",
    objectPosition: "50% 78%",
  },
  {
    id: "mdj-gift",
    jobId: "maison-de-jane",
    company: "Maison de jane Studio",
    caption: "Chăm sóc & tri ân khách hàng",
    detail:
      "Chủ động hỗ trợ xuyên suốt trải nghiệm dịch vụ và gửi quà tri ân với tác phong lịch sự, chỉn chu.",
    imagePath: "/images/jobs/reception-gift.jpg",
    objectPosition: "50% 72%",
  },
  {
    id: "mdj-checkin",
    jobId: "maison-de-jane",
    company: "Maison de jane Studio",
    caption: "Tiếp đón & check-in lịch hẹn",
    detail:
      "Xác nhận lịch hẹn, ghi nhận nhu cầu khách hàng tại quầy lễ tân và điều phối luồng dịch vụ thuận lợi.",
    imagePath: "/images/jobs/reception-checkin.jpg",
    objectPosition: "50% 76%",
  },

  // Khoa CNTT — Đại học HUTECH (4 photos — landscape)
  {
    id: "hutech-pg",
    jobId: "hutech-it",
    company: "Khoa CNTT – Đại học HUTECH",
    caption: "PG Lễ cắt băng — HUTECH IT Welcome Day",
    detail:
      "Trực tiếp đảm nhận vai trò PG/Lễ tân trong nghi thức cắt băng khánh thành cùng Ban Giám hiệu và đại diện đối tác doanh nghiệp (Intel, Logitech, ViewSonic).",
    imagePath: "/images/jobs/hutech-pg-ceremony.jpg",
    objectPosition: "50% 58%",
  },
  {
    id: "hutech-openday",
    jobId: "hutech-it",
    company: "Khoa CNTT – Đại học HUTECH",
    caption: "Ban Tổ chức HUTECH IT Open Day 2023",
    detail:
      "Tham gia Ban Tổ chức, chuẩn bị hậu cần, gian hàng và điều phối ngày hội Tuyển dụng & Triển lãm Công nghệ Thông tin quy mô lớn của Khoa.",
    imagePath: "/images/jobs/hutech-open-day.jpg",
    objectPosition: "50% 52%",
  },
  {
    id: "hutech-welcome-freshmen",
    jobId: "hutech-it",
    company: "Khoa CNTT – Đại học HUTECH",
    caption: "Chào đón Tân sinh viên — HUTECH IT Welcome Day",
    detail:
      "Tham gia Ban Tổ chức, tiếp đón khách mời – giảng viên, hỗ trợ check-in và điều phối chương trình Chào đón Tân sinh viên Khoa Công nghệ Thông tin.",
    imagePath: "/images/jobs/hutech-welcome-freshmen.jpg",
    objectPosition: "50% 62%",
  },
  {
    id: "hutech-club-seminar",
    jobId: "hutech-it",
    company: "Khoa CNTT – Đại học HUTECH",
    caption: "Tổ chức Hội thảo Bộ môn & Sinh hoạt CLB",
    detail:
      "Chuẩn bị không gian, hậu cần, tài liệu và hỗ trợ điều phối người tham gia cho các buổi hội thảo bộ môn và sinh hoạt câu lạc bộ của Khoa.",
    imagePath: "/images/jobs/hutech-club-seminar.jpg",
    objectPosition: "50% 72%",
  },
  {
    id: "hutech-volunteer",
    jobId: "hutech-it",
    company: "Khoa CNTT – Đại học HUTECH",
    caption: "Xuân Tình Nguyện — Gói quà Tết yêu thương",
    detail:
      "Tham gia hoạt động tình nguyện & hậu cần chuẩn bị quà Tết cùng tập thể sinh viên, CTV Khoa Công nghệ Thông tin.",
    imagePath: "/images/jobs/hutech-volunteer.jpg",
    objectPosition: "50% 68%",
  },
];

export const CV_DOWNLOADS: CvDownloadItem[] = [
  {
    id: "cv-hcns-tong-hop",
    label: "CV Hành chính Nhân sự Tổng hợp",
    subtitle: "HR & Admin Operations · C&B · Tuyển dụng (Mới nhất)",
    filePath: "/cv/CV_LuongThiYenNhi_HCNS_TongHop.pdf",
    fileName: "CV_LuongThiYenNhi_HCNS_TongHop.pdf",
  },
  {
    id: "cv-admin-hanh-chinh",
    label: "CV Admin – Hành chính Văn phòng",
    subtitle: "Vận hành văn phòng · Thu mua · Vật tư & Tài sản",
    filePath: "/cv/CV_LuongThiYenNhi_Admin_HanhChinh.pdf",
    fileName: "CV_LuongThiYenNhi_Admin_HanhChinh.pdf",
  },
  {
    id: "cv-le-tan-hanh-chinh",
    label: "CV Lễ tân – Hành chính",
    subtitle: "Tiếp đón chuyên nghiệp · Điều phối lịch hẹn · Hỗ trợ văn phòng",
    filePath: "/cv/CV_LuongThiYenNhi_LeTan_HanhChinh.pdf",
    fileName: "CV_LuongThiYenNhi_LeTan_HanhChinh.pdf",
  },
  {
    id: "cv-tro-ly",
    label: "CV Trợ lý Bộ phận – Trợ lý Vận hành",
    subtitle: "Admin & Operation Assistant · Điều phối lịch trình & Dữ liệu",
    filePath: "/cv/CV_LuongThiYenNhi_TroLy.pdf",
    fileName: "CV_LuongThiYenNhi_TroLy.pdf",
  },
];

export const SLIDE_NAV_ITEMS = [
  { id: "cover", label: "Cover", num: "00" },
  { id: "intro", label: "Intro", num: "01" },
  { id: "about", label: "About", num: "02" },
  { id: "how-i-work", label: "Workflow", num: "03" },
  { id: "competencies", label: "Skills", num: "04" },
  { id: "experience", label: "Timeline", num: "05" },
  { id: "inside-bridge", label: "Inside Bridge", num: "06" },
  { id: "mebisoft", label: "Mebisoft", num: "07" },
  { id: "early-exp", label: "Foundation", num: "08" },
  { id: "case-studies", label: "Case Studies", num: "09" },
  { id: "certificates", label: "Certificates", num: "10" },
  { id: "contact", label: "Contact", num: "11" },
];
