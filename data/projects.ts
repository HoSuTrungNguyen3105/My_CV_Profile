import { ProjectsData } from '@/interfaces/Projects';

export const projectsData: ProjectsData = {
  projects: [
    {
      vi: {
        id: 'eduplay',
        name: 'EduPlay — Nền tảng Game Giáo dục',
        description: 'Web app vừa học vừa chơi đang chạy thật cho học sinh, giáo viên và phụ huynh',
        longDescription: 'Xây dựng và liên tục mở rộng một web app học qua chơi có người dùng thật: hơn 70 game online/offline, bài học đủ 10 môn, bài tập, bảng xếp hạng, thành tựu, thế giới trường học 3D, avatar/pet tùy biến và dashboard theo vai trò cho admin, giáo viên, học sinh, phụ huynh. Kèm Teacher Document Studio (soạn Word/PowerPoint, sửa PDF, thư viện mẫu), AI Studio và AI Lesson Creator dùng Groq, module đọc truyện với TTS tiếng Việt và cơ chế phụ huynh vào đúng phòng của con bằng mã mời.',
        technologies: ['React', 'Vite', 'JavaScript', 'Node.js', 'Express.js', 'MongoDB', 'Socket.IO', 'Groq AI'],
        startDate: '2026-10',
        status: 'in-progress',
        type: 'web-application',
        role: 'Full-stack Developer',
        teamSize: 1,
        responsibilities: [
          'Thiết kế và phát triển toàn bộ hệ thống frontend và backend',
          'Xây dựng dashboard theo vai trò (admin, giáo viên, học sinh, phụ huynh) và phân quyền chi tiết',
          'Tích hợp AI Groq cho trợ lý học tập, tạo bài học và phân tích dữ liệu học tập',
          'Triển khai production trên GitHub Pages và Render'
        ],
        achievements: [
          'Hơn 70 game và bài học đủ 10 môn học đang chạy production',
          'Có người dùng thật: con và vợ (giáo viên) của tác giả sử dụng hằng ngày'
        ],
        links: {
          demo: 'https://hosutrungnguyen3105.github.io/educational-games',
          repository: 'https://github.com/HoSuTrungNguyen3105/educational-games'
        },
        featured: true
      },
      en: {
        id: 'eduplay',
        name: 'EduPlay — Educational Games Platform',
        description: 'Live learn-through-play web app used by students, teachers, and parents',
        longDescription: 'Built and continuously expanded a learn-through-play web app used by real users: 70+ online/offline games, lessons across 10 subjects, assignments, leaderboards, achievements, a 3D school world, customizable avatars/pets, and role-based dashboards for admin, teacher, student, and parent. Includes a Teacher Document Studio (Word/PowerPoint-style editor, PDF editor, template library), an AI Studio and AI Lesson Creator powered by Groq, a novel reader with Vietnamese TTS, and parent–child invite-code room joining.',
        technologies: ['React', 'Vite', 'JavaScript', 'Node.js', 'Express.js', 'MongoDB', 'Socket.IO', 'Groq AI'],
        startDate: '2026-10',
        status: 'in-progress',
        type: 'web-application',
        role: 'Full-stack Developer',
        teamSize: 1,
        responsibilities: [
          'Designed and developed the entire frontend and backend system',
          'Built role-based dashboards (admin, teacher, student, parent) with granular permissions',
          'Integrated Groq AI for the learning assistant, lesson generation, and learning analytics',
          'Deployed to production on GitHub Pages and Render'
        ],
        achievements: [
          '70+ games and lessons covering all 10 subjects running in production',
          'Used daily by real users, including the author’s child and teacher wife'
        ],
        links: {
          demo: 'https://hosutrungnguyen3105.github.io/educational-games',
          repository: 'https://github.com/HoSuTrungNguyen3105/educational-games'
        },
        featured: true
      }
    },
    {
      vi: {
        id: 'mindflow-ai',
        name: 'MindFlow AI — AI Knowledge Hub',
        description: 'Nền tảng AI workspace với chat đa model và AI Agent Studio',
        longDescription: 'Xây dựng AI workspace full-stack với chat đa model (OpenAI, Gemini, Groq), streaming phản hồi thời gian thực và so sánh song song 2–4 output của model. Phát triển AI Agent Studio với function calling và thực thi công cụ (Calculator, DateTime, Data Analyzer) kèm lịch sử và dấu vết thực thi; mở rộng thêm cộng tác đa Agent, thư viện workflow template, tích hợp nền tảng n8n và phân tích mức dùng/chi phí AI. Triển khai xác thực người dùng và quản lý khóa nhà cung cấp.',
        technologies: ['Next.js', 'React', 'TypeScript', 'FastAPI', 'Python', 'MongoDB', 'Zustand', 'Tailwind CSS', 'Docker Compose'],
        startDate: '2026-11',
        status: 'in-progress',
        type: 'web-application',
        role: 'Full-stack Developer',
        teamSize: 1,
        responsibilities: [
          'Phát triển frontend Next.js và backend FastAPI',
          'Tích hợp đa nhà cung cấp AI (Groq, OpenAI, Gemini, Ollama, DeepSeek)',
          'Xây dựng hệ thống Agent, workflow và cầu nối với n8n tự host bằng Docker',
          'Triển khai production trên Render với MongoDB Atlas'
        ],
        achievements: [
          'Chat đa model với so sánh song song và streaming thời gian thực',
          'Hệ Agent đa vai trò chạy workflow end-to-end và xuất sản phẩm dạng ZIP'
        ],
        links: {
          demo: 'https://ai-knowledge-hub-intelligent-document-cmfu.onrender.com/dashboard',
          repository: 'https://github.com/HoSuTrungNguyen3105/AI_Knowledge_Hub_Intelligent_Document_Assistant'
        },
        featured: true
      },
      en: {
        id: 'mindflow-ai',
        name: 'MindFlow AI — AI Knowledge Hub',
        description: 'Full-stack AI workspace with multi-model chat and an AI Agent Studio',
        longDescription: 'Built a full-stack AI workspace featuring multi-model chat with OpenAI, Gemini, and Groq, real-time response streaming, and side-by-side comparison of 2–4 model outputs. Developed an AI Agent Studio with function calling and tool execution for Calculator, DateTime, and Data Analyzer, including execution history and tool traces; extended it with multi-agent collaboration, workflow templates, an n8n integration platform, and AI usage/cost analytics. Implemented user authentication and provider-key management.',
        technologies: ['Next.js', 'React', 'TypeScript', 'FastAPI', 'Python', 'MongoDB', 'Zustand', 'Tailwind CSS', 'Docker Compose'],
        startDate: '2026-11',
        status: 'in-progress',
        type: 'web-application',
        role: 'Full-stack Developer',
        teamSize: 1,
        responsibilities: [
          'Developed the Next.js frontend and FastAPI backend',
          'Integrated multiple AI providers (Groq, OpenAI, Gemini, Ollama, DeepSeek)',
          'Built the Agent system, workflows, and a bridge to a self-hosted Docker n8n',
          'Deployed to production on Render with MongoDB Atlas'
        ],
        achievements: [
          'Multi-model chat with side-by-side comparison and real-time streaming',
          'Multi-role Agent system running end-to-end workflows and exporting ZIP deliverables'
        ],
        links: {
          demo: 'https://ai-knowledge-hub-intelligent-document-cmfu.onrender.com/dashboard',
          repository: 'https://github.com/HoSuTrungNguyen3105/AI_Knowledge_Hub_Intelligent_Document_Assistant'
        },
        featured: true
      }
    },
    {
      vi: {
        id: 'reusehub-marketplace',
        name: 'ReUseHub — Marketplace Tái sử dụng (GIVE / SWAP / SELL)',
        description: 'Marketplace tái sử dụng với bảng Lost & Found và Admin Dashboard',
        longDescription: 'Chuyển đổi đồ án marketplace thành nền tảng tái sử dụng với tin đăng GIVE/SWAP/SELL, bảng Lost & Found, dashboard và admin console, cùng tính năng hỗ trợ AI. Di chuyển lớp API sang GraphQL (Apollo Server) song song REST, dùng MongoDB (Atlas) làm cơ sở dữ liệu chính.',
        technologies: ['JavaScript', 'Node.js', 'GraphQL', 'Apollo Server', 'MongoDB Atlas', 'REST API'],
        startDate: '2025-01',
        status: 'in-progress',
        type: 'web-application',
        role: 'Full-stack Developer',
        teamSize: 1,
        responsibilities: [
          'Thiết kế và phát triển toàn bộ hệ thống',
          'Di chuyển API sang GraphQL (Apollo Server) song song REST',
          'Xây dựng Admin Dashboard/Console và tính năng Lost & Found'
        ],
        achievements: [
          'Hoàn thành chuyển đổi Phase 0–7 qua các PR được review và merge',
          'Kết nối MongoDB Atlas thật và vận hành trên database reusehub'
        ],
        links: {
          repository: 'https://github.com/HoSuTrungNguyen3105/MarketPlace'
        },
        featured: true
      },
      en: {
        id: 'reusehub-marketplace',
        name: 'ReUseHub — Reuse Marketplace (GIVE / SWAP / SELL)',
        description: 'Reuse marketplace with a Lost & Found board and Admin Dashboard',
        longDescription: 'Transformed a course marketplace project into a reuse marketplace with GIVE/SWAP/SELL listings, a Lost & Found board, an admin dashboard/console, and AI-assisted features. Migrated the API layer to GraphQL (Apollo Server) alongside REST, with MongoDB (Atlas) as the primary database.',
        technologies: ['JavaScript', 'Node.js', 'GraphQL', 'Apollo Server', 'MongoDB Atlas', 'REST API'],
        startDate: '2025-01',
        status: 'in-progress',
        type: 'web-application',
        role: 'Full-stack Developer',
        teamSize: 1,
        responsibilities: [
          'Designed and developed the entire system',
          'Migrated the API to GraphQL (Apollo Server) alongside REST',
          'Built the Admin Dashboard/Console and Lost & Found features'
        ],
        achievements: [
          'Completed the Phase 0–7 transformation through reviewed and merged PRs',
          'Connected a real MongoDB Atlas database (reusehub)'
        ],
        links: {
          repository: 'https://github.com/HoSuTrungNguyen3105/MarketPlace'
        },
        featured: true
      }
    },
    {
      vi: {
        id: 'iphone-smart-hub',
        name: 'iPhone Smart Hub — Hub Shortcuts & Workflows iOS',
        description: 'Hub chia sẻ iOS Shortcuts và workflow tự động hóa, dữ liệu qua MongoDB',
        longDescription: 'Xây dựng hub cho iOS shortcuts và workflow tự động hóa với toàn bộ dữ liệu phục vụ từ MongoDB qua API server (không dùng localStorage), theo envelope phản hồi thống nhất {status, code, msg, data}. Triển khai đăng ký với tự chọn vai trò và quản lý người dùng cho admin, AI Assistant (Groq) trong trình sửa shortcut sinh action iOS thật, cùng Shortcut Studio toàn màn hình với kiểm tra tương thích và hướng dẫn cài đặt.',
        technologies: ['TypeScript', 'Node.js', 'MongoDB', 'Groq AI', 'REST API'],
        startDate: '2026-12',
        status: 'in-progress',
        type: 'web-application',
        role: 'Full-stack Developer',
        teamSize: 1,
        responsibilities: [
          'Thiết kế API server và schema MongoDB gom 4 collection theo field type',
          'Xây dựng đăng ký/phân quyền và quản lý người dùng cho admin',
          'Tích hợp AI Assistant sinh action iOS và Shortcut Studio'
        ],
        achievements: [
          'AI Assistant sinh action iOS thật ngay trong trình sửa shortcut',
          'Shortcut Studio toàn màn hình với Compatibility Checker và Installation Guide'
        ],
        links: {
          repository: 'https://github.com/HoSuTrungNguyen3105/iPhone-Smart-Hub'
        },
        featured: true
      },
      en: {
        id: 'iphone-smart-hub',
        name: 'iPhone Smart Hub — iOS Shortcuts & Workflows Hub',
        description: 'Hub for iOS shortcuts and automation workflows, data served from MongoDB',
        longDescription: 'Built a hub for iOS shortcuts and automation workflows with all data served from MongoDB through a server API (no localStorage), using a uniform {status, code, msg, data} response envelope. Implemented registration with role selection and an admin user-management flow, plus an AI Assistant (Groq) inside the shortcut editor that generates real iOS actions, and a full-screen Shortcut Studio with compatibility checker and installation guide.',
        technologies: ['TypeScript', 'Node.js', 'MongoDB', 'Groq AI', 'REST API'],
        startDate: '2026-12',
        status: 'in-progress',
        type: 'web-application',
        role: 'Full-stack Developer',
        teamSize: 1,
        responsibilities: [
          'Designed the server API and a MongoDB schema grouping 4 collections by a type field',
          'Built registration, role selection, and admin user management',
          'Integrated the AI Assistant for iOS action generation and the Shortcut Studio'
        ],
        achievements: [
          'AI Assistant generating real iOS actions inside the shortcut editor',
          'Full-screen Shortcut Studio with Compatibility Checker and Installation Guide'
        ],
        links: {
          repository: 'https://github.com/HoSuTrungNguyen3105/iPhone-Smart-Hub'
        },
        featured: true
      }
    },
    {
      vi: {
        id: 'daily-ui-lab',
        name: 'Daily UI Lab — AI-Powered Creative Component Studio',
        description: 'Studio component giao diện client-only với thư viện Concepts và funnel nội dung qua n8n',
        longDescription: 'Xây dựng studio component hoàn toàn client-only (không backend) với hơn 20 UI component, gồm thư viện Concepts kiểu Atheros: 88 concept với bộ lọc danh mục/framework và trang chi tiết từng concept có demo tương tác trực tiếp cùng cửa sổ code HTML/CSS/JS copy được. Bổ sung funnel nội dung bằng n8n: AI sinh component → n8n ghi vào Google Doc để duyệt → webhook phê duyệt đẩy component lên GitHub → GitHub Actions deploy lên Pages.',
        technologies: ['TypeScript', 'React', 'Vite', 'n8n', 'GitHub Actions'],
        startDate: '2026-11',
        status: 'in-progress',
        type: 'web-application',
        role: 'Full-stack Developer',
        teamSize: 1,
        responsibilities: [
          'Phát triển thư viện component và trang Concepts/chi tiết concept',
          'Dựng funnel duyệt nội dung AI qua n8n, Google Docs và GitHub',
          'Thiết lập deploy tự động bằng GitHub Actions lên GitHub Pages'
        ],
        achievements: [
          '88 concept với demo tương tác thật và code copy được',
          'Quy trình AI sinh → duyệt → publish hoàn toàn qua n8n'
        ],
        links: {
          demo: 'https://hosutrungnguyen3105.github.io/daily-UI-lab',
          repository: 'https://github.com/HoSuTrungNguyen3105/daily-UI-lab'
        },
        featured: false
      },
      en: {
        id: 'daily-ui-lab',
        name: 'Daily UI Lab — AI-Powered Creative Component Studio',
        description: 'Client-only UI component studio with a Concepts library and an n8n content funnel',
        longDescription: 'Built a fully client-only component studio (no backend) with 20+ UI components, including an Atheros-style Concepts library: 88 concept entries with category/framework filters and interactive per-concept detail pages with live demos and copyable HTML/CSS/JS code windows. Added an n8n-powered content funnel: AI generates components → n8n writes them to a Google Doc for review → an approval webhook pushes approved components to GitHub → GitHub Actions deploys to Pages.',
        technologies: ['TypeScript', 'React', 'Vite', 'n8n', 'GitHub Actions'],
        startDate: '2026-11',
        status: 'in-progress',
        type: 'web-application',
        role: 'Full-stack Developer',
        teamSize: 1,
        responsibilities: [
          'Developed the component library and the Concepts list/detail pages',
          'Built the AI content review funnel across n8n, Google Docs, and GitHub',
          'Set up automated deployment with GitHub Actions to GitHub Pages'
        ],
        achievements: [
          '88 concepts with real interactive demos and copyable code',
          'Full AI generate → review → publish pipeline through n8n'
        ],
        links: {
          demo: 'https://hosutrungnguyen3105.github.io/daily-UI-lab',
          repository: 'https://github.com/HoSuTrungNguyen3105/daily-UI-lab'
        },
        featured: false
      }
    },
    {
      vi: {
        id: 'local-manga-translator',
        name: 'Local Manga Translator',
        description: 'Công cụ dịch manga chạy trên trình duyệt',
        longDescription: 'Xây dựng công cụ dịch manga chạy trên trình duyệt; khóa API và lựa chọn model được nạp từ cấu hình môi trường với danh sách model tự động lấy về. Triển khai trên GitHub Pages.',
        technologies: ['TypeScript', 'GitHub Pages'],
        startDate: '2026-12',
        status: 'in-progress',
        type: 'tool',
        role: 'Full-stack Developer',
        teamSize: 1,
        responsibilities: [
          'Phát triển toàn bộ ứng dụng và luồng dịch',
          'Tích hợp đa model AI với cấu hình qua biến môi trường'
        ],
        achievements: [
          'Deploy live trên GitHub Pages'
        ],
        links: {
          demo: 'https://hosutrungnguyen3105.github.io/local-manga-translator-ts',
          repository: 'https://github.com/HoSuTrungNguyen3105/local-manga-translator-ts'
        },
        featured: false
      },
      en: {
        id: 'local-manga-translator',
        name: 'Local Manga Translator',
        description: 'Browser-based manga translation tool',
        longDescription: 'Built a browser-based manga translation tool; API keys and model selection are loaded from environment configuration with auto-fetched model lists. Deployed on GitHub Pages.',
        technologies: ['TypeScript', 'GitHub Pages'],
        startDate: '2026-12',
        status: 'in-progress',
        type: 'tool',
        role: 'Full-stack Developer',
        teamSize: 1,
        responsibilities: [
          'Developed the whole application and translation flow',
          'Integrated multiple AI models configured via environment variables'
        ],
        achievements: [
          'Live deployment on GitHub Pages'
        ],
        links: {
          demo: 'https://hosutrungnguyen3105.github.io/local-manga-translator-ts',
          repository: 'https://github.com/HoSuTrungNguyen3105/local-manga-translator-ts'
        },
        featured: false
      }
    },
    {
      vi: {
        id: 'hiweb-wedding-editor',
        name: 'Hiweb ID ERP — Wedding Website Editor',
        description: 'Trình soạn thảo thiệp cưới và template trong nền tảng ERP Hiweb ID',
        longDescription: 'Đóng góp cho trình soạn thảo thiệp cưới và frontend template của nền tảng ERP Hiweb ID, cho phép chỉnh sửa nội dung, điều chỉnh hình ảnh và bố cục, typography responsive. Cải thiện hành vi xem trước, hiệu ứng mở thiệp và các giao diện liên quan đến xuất bản để hỗ trợ quy trình tạo thiệp mời.',
        technologies: ['PHP', 'JavaScript', 'HTML/CSS'],
        startDate: '2026-01',
        status: 'in-progress',
        type: 'web-application',
        role: 'Web Developer',
        responsibilities: [
          'Phát triển frontend cho trình soạn thảo thiệp cưới và template',
          'Cải thiện xem trước, hiệu ứng mở và giao diện xuất bản'
        ],
        achievements: [
          'Hỗ trợ trọn quy trình tạo và xuất bản thiệp mời trong ERP'
        ],
        links: {
          demo: 'https://id.hiweb.vn'
        },
        featured: true
      },
      en: {
        id: 'hiweb-wedding-editor',
        name: 'Hiweb ID ERP — Wedding Website Editor',
        description: 'Wedding invitation editor and templates in the Hiweb ID ERP platform',
        longDescription: 'Contributed to the wedding invitation editor and template frontend of the Hiweb ID ERP platform, enabling content editing, image and layout adjustments, and responsive typography. Improved preview behavior, opening effects, and publishing-related interfaces to support the invitation creation workflow.',
        technologies: ['PHP', 'JavaScript', 'HTML/CSS'],
        startDate: '2026-01',
        status: 'in-progress',
        type: 'web-application',
        role: 'Web Developer',
        responsibilities: [
          'Developed the frontend for the wedding invitation editor and templates',
          'Improved preview, opening effects, and publishing interfaces'
        ],
        achievements: [
          'Supported the full invitation creation and publishing workflow in the ERP'
        ],
        links: {
          demo: 'https://id.hiweb.vn'
        },
        featured: true
      }
    },
    {
      vi: {
        id: 'menu-online',
        name: 'Menu Online and Management',
        description: 'Nền tảng menu online: hiển thị menu cho khách và quản trị nội dung cho admin',
        longDescription: 'Phát triển tính năng frontend cho nền tảng menu online, bao gồm trình bày menu hướng tới khách hàng và quản lý nội dung phía admin. Hỗ trợ quy trình nội dung menu và trình bày các menu đã xuất bản để khách xem online, ví dụ menu tại qr.hiweb.vn/190606307114.',
        technologies: ['TypeScript', 'React', 'Node.js'],
        startDate: '2026-01',
        status: 'in-progress',
        type: 'web-application',
        role: 'Web Developer',
        responsibilities: [
          'Phát triển giao diện menu công khai và trang quản trị nội dung',
          'Hỗ trợ quy trình xuất bản menu cho khách hàng'
        ],
        achievements: [
          'Menu đã xuất bản chạy thật cho khách truy cập qua QR'
        ],
        links: {
          demo: 'https://qr.hiweb.vn/190606307114',
          repository: 'https://github.com/HoSuTrungNguyen3105/hiweb_menu_digital'
        },
        featured: false
      },
      en: {
        id: 'menu-online',
        name: 'Menu Online and Management',
        description: 'Online menu platform: public menu presentation and admin content management',
        longDescription: 'Developed frontend features for an online menu platform, covering public-facing menu presentation and admin-side content management. Supported menu content workflows and the presentation of published menus for customers to browse online, for example the menu at qr.hiweb.vn/190606307114.',
        technologies: ['TypeScript', 'React', 'Node.js'],
        startDate: '2026-01',
        status: 'in-progress',
        type: 'web-application',
        role: 'Web Developer',
        responsibilities: [
          'Developed the public menu presentation and admin content pages',
          'Supported the menu publishing workflow for customers'
        ],
        achievements: [
          'Published menus live for customers via QR access'
        ],
        links: {
          demo: 'https://qr.hiweb.vn/190606307114',
          repository: 'https://github.com/HoSuTrungNguyen3105/hiweb_menu_digital'
        },
        featured: false
      }
    },
    {
      vi: {
        id: 'hiweb-company-homepage',
        name: 'Company Homepage — hiweb.vn',
        description: 'Website công ty trên WordPress, tối ưu on-page SEO',
        longDescription: 'Xây dựng và duy trì trang chủ công ty trên WordPress, tối ưu nội dung cho on-page SEO bằng cách cải thiện cấu trúc heading, cấu trúc trang, metadata và trình bày nội dung. Cập nhật thuộc tính ALT của hình ảnh và liên kết nội bộ để cải thiện tổ chức nội dung và khả năng được tìm thấy của website.',
        technologies: ['WordPress', 'SEO', 'HTML/CSS'],
        startDate: '2026-01',
        status: 'in-progress',
        type: 'web-application',
        role: 'Web Developer',
        responsibilities: [
          'Xây dựng và duy trì trang chủ công ty trên WordPress',
          'Tối ưu on-page SEO: heading, metadata, ALT hình ảnh và internal link'
        ],
        achievements: [
          'Cải thiện tổ chức nội dung và khả năng hiển thị tìm kiếm của website công ty'
        ],
        links: {
          demo: 'https://hiweb.vn'
        },
        featured: false
      },
      en: {
        id: 'hiweb-company-homepage',
        name: 'Company Homepage — hiweb.vn',
        description: 'Company homepage on WordPress, optimized for on-page SEO',
        longDescription: 'Built and maintained the company homepage on WordPress, optimizing content for on-page SEO by improving heading hierarchy, page structure, metadata, and content presentation. Updated image ALT attributes and internal links to improve content organization and support website discoverability.',
        technologies: ['WordPress', 'SEO', 'HTML/CSS'],
        startDate: '2026-01',
        status: 'in-progress',
        type: 'web-application',
        role: 'Web Developer',
        responsibilities: [
          'Built and maintained the company homepage on WordPress',
          'Optimized on-page SEO: headings, metadata, image ALT, and internal links'
        ],
        achievements: [
          'Improved content organization and search discoverability of the company website'
        ],
        links: {
          demo: 'https://hiweb.vn'
        },
        featured: false
      }
    },
    {
      vi: {
        id: 'digital-menu',
        name: 'Menu Số Hóa',
        description: 'Hệ thống menu số hóa cho nhà hàng với TypeScript',
        longDescription: 'Ứng dụng menu số hóa hiện đại cho nhà hàng, cho phép khách hàng xem menu, đặt món và thanh toán trực tuyến. Được phát triển với TypeScript để đảm bảo tính ổn định và dễ bảo trì.',
        technologies: ['TypeScript', 'React', 'Node.js', 'MongoDB'],
        startDate: '2025-12',
        endDate: '2026-01',
        status: 'completed',
        type: 'web-application',
        role: 'Full-stack Developer',
        teamSize: 1,
        responsibilities: [
          'Thiết kế giao diện menu tương tác',
          'Phát triển hệ thống đặt món',
          'Tích hợp thanh toán trực tuyến',
          'Xây dựng dashboard quản lý cho nhà hàng'
        ],
        achievements: [
          'Tạo ra giao diện menu trực quan và dễ sử dụng',
          'Tích hợp thành công hệ thống thanh toán',
          'Phát triển tính năng quản lý đơn hàng real-time'
        ],
        links: {
          repository: 'https://github.com/HoSuTrungNguyen3105/digital_menu'
        },
        featured: false
      },
      en: {
        id: 'digital-menu',
        name: 'Digital Menu System',
        description: 'Digital menu system for restaurants built with TypeScript',
        longDescription: 'A modern digital menu application for restaurants, allowing customers to view menus, place orders, and make payments online. Developed with TypeScript to ensure stability and maintainability.',
        technologies: ['TypeScript', 'React', 'Node.js', 'MongoDB'],
        startDate: '2025-12',
        endDate: '2026-01',
        status: 'completed',
        type: 'web-application',
        role: 'Full-stack Developer',
        teamSize: 1,
        responsibilities: [
          'Designed interactive menu interface',
          'Developed ordering system',
          'Integrated online payment',
          'Built restaurant management dashboard'
        ],
        achievements: [
          'Created intuitive and user-friendly menu interface',
          'Successfully integrated payment system',
          'Developed real-time order management features'
        ],
        links: {
          repository: 'https://github.com/HoSuTrungNguyen3105/digital_menu'
        },
        featured: false
      }
    },
    {
      vi: {
        id: 'nail-pos-erp',
        name: 'Nail POS ERP',
        description: 'Hệ thống quản lý salon nail với TypeScript',
        longDescription: 'Hệ thống ERP hoàn chỉnh cho salon nail bao gồm quản lý khách hàng, lịch hẹn, dịch vụ, nhân viên và báo cáo doanh thu. Được phát triển với TypeScript để đảm bảo chất lượng code.',
        technologies: ['TypeScript', 'React', 'Node.js', 'PostgreSQL'],
        startDate: '2026-01',
        endDate: '2026-02',
        status: 'completed',
        type: 'web-application',
        role: 'Full-stack Developer',
        teamSize: 1,
        responsibilities: [
          'Phát triển hệ thống quản lý khách hàng',
          'Xây dựng module lịch hẹn',
          'Tích hợp hệ thống thanh toán POS',
          'Phát triển báo cáo doanh thu'
        ],
        achievements: [
          'Tạo ra hệ thống ERP chuyên biệt cho ngành nail',
          'Tích hợp thành công hệ thống POS',
          'Phát triển giao diện quản lý trực quan'
        ],
        links: {
          repository: 'https://github.com/HoSuTrungNguyen3105/nail_pos_erp'
        },
        featured: false
      },
      en: {
        id: 'nail-pos-erp',
        name: 'Nail POS ERP',
        description: 'Nail salon management system built with TypeScript',
        longDescription: 'A complete ERP system for nail salons including customer management, appointment scheduling, service management, staff management, and revenue reporting. Developed with TypeScript to ensure code quality.',
        technologies: ['TypeScript', 'React', 'Node.js', 'PostgreSQL'],
        startDate: '2026-01',
        endDate: '2026-02',
        status: 'completed',
        type: 'web-application',
        role: 'Full-stack Developer',
        teamSize: 1,
        responsibilities: [
          'Developed customer management system',
          'Built appointment scheduling module',
          'Integrated POS payment system',
          'Developed revenue reporting'
        ],
        achievements: [
          'Created specialized ERP system for nail industry',
          'Successfully integrated POS system',
          'Developed intuitive management interface'
        ],
        links: {
          repository: 'https://github.com/HoSuTrungNguyen3105/nail_pos_erp'
        },
        featured: false
      }
    },
  ]
};
