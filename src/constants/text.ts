import { Text } from "@/constants/locale";

/** Every text on the page that is not part of a list. The lists (navigation, about, skills, projects) are in index.tsx. */
export const Page_Text = {
  metaDescription: {
    en: "A showcase of Tuan Anh's work and skills",
    vi: "Giới thiệu các dự án và kỹ năng của Tuấn Anh",
  },

  // Header and menu
  mainNavigation: { en: "Main", vi: "Menu chính" },
  logo: { en: "Personal Logo for NTA", vi: "Logo cá nhân của NTA" },
  menu: { en: "Menu", vi: "Menu" },
  openMenu: { en: "Open menu", vi: "Mở menu" },
  closeMenu: { en: "Close menu", vi: "Đóng menu" },

  // First screen
  jobTitle: { en: "Web Developer", vi: "Lập trình viên web" },
  intro: {
    en: "I'm a Front-End Developer specializing in building fast, accessible, and responsive web applications using ReactJS and Next.js.",
    vi: "Tôi là lập trình viên front-end chuyên về ReactJS và Next.js, xây dựng ứng dụng web nhanh, dễ tiếp cận và hiển thị tốt trên mọi thiết bị.",
  },
  viewWork: { en: "View my work", vi: "Xem dự án" },
  downloadCv: { en: "Download CV", vi: "Tải CV" },

  // Avatar and colour picker
  avatarAlt: { en: "3D avatar of", vi: "Ảnh đại diện 3D của" },
  sayHi: { en: "Say hi", vi: "Gửi lời chào" },
  next: { en: "Next", vi: "Tiếp" },
  nextMessage: { en: "Next message", vi: "Câu tiếp theo" },
  close: { en: "Close", vi: "Đóng" },
  closeChat: { en: "Close chat", vi: "Đóng hội thoại" },
  pickColor: { en: "Pick a color", vi: "Chọn màu" },

  // About
  aboutTitle: { en: "About me", vi: "Về tôi" },
  aboutPhotoAlt: { en: "looking into a large aquarium", vi: "đang ngắm một bể cá lớn" },
  aboutHeading: {
    en: "Precision in Code, Passion in Craft",
    vi: "Chỉn chu từng dòng code, tâm huyết từng sản phẩm",
  },
  aboutWork: {
    en: "With a keen eye for detail and a commitment to clean, maintainable code, I strive to deliver high-quality solutions that enhance user experience.",
    vi: "Tôi chú ý đến từng chi tiết và coi trọng code sạch, dễ bảo trì. Tôi luôn cố gắng tạo ra những sản phẩm chất lượng, mang lại trải nghiệm tốt hơn cho người dùng.",
  },
  aboutFreeTime: {
    en: "In my free time, I enjoy exploring new technologies, contributing to open-source projects, and sharing my knowledge with the community.",
    vi: "Khi rảnh, tôi thích tìm hiểu công nghệ mới, đóng góp cho các dự án mã nguồn mở và chia sẻ kiến thức với cộng đồng.",
  },

  // Skills and projects
  skillsTitle: { en: "Skills", vi: "Kỹ năng" },
  projectsTitle: { en: "Projects", vi: "Dự án" },
  screenshotOf: { en: "Screenshot of", vi: "Ảnh chụp màn hình" },
  technologies: { en: "Technologies", vi: "Công nghệ sử dụng" },
  liveDemo: { en: "Live demo", vi: "Xem demo" },
  sourceCode: { en: "Source code", vi: "Mã nguồn" },
  moreOnGithub: { en: "See more on GitHub", vi: "Xem thêm trên GitHub" },

  // Footer
  contactTitle: { en: "Connect with me", vi: "Kết nối với tôi" },
  contact: {
    en: "I'm seeking to join a cross-functional team passionate about improving lives through accessible, thoughtful design. Have a project in mind? Reach out via email or connect with me on social media.",
    vi: "Tôi đang tìm cơ hội làm việc trong một đội ngũ đa chức năng, tâm huyết với những sản phẩm chỉn chu, dễ tiếp cận và có ích cho cuộc sống. Nếu bạn có dự án muốn trao đổi, hãy liên hệ qua email hoặc kết nối với tôi trên mạng xã hội.",
  },
  copyEmail: { en: "Copy email", vi: "Sao chép email" },
  copied: { en: "Copied", vi: "Đã sao chép" },
  copyFailed: { en: "Copy failed", vi: "Lỗi sao chép" },
  copiedStatus: { en: "Email address copied", vi: "Đã sao chép địa chỉ email" },
  copyFailedStatus: { en: "Could not copy the email address", vi: "Không thể sao chép địa chỉ email" },
  rights: { en: "All rights reserved.", vi: "Bảo lưu mọi quyền." },

  // Unknown address
  notFound: { en: "This page could not be found.", vi: "Không tìm thấy trang này." },
  backHome: { en: "Back to the home page", vi: "Về trang chủ" },
} satisfies Record<string, Text>;
