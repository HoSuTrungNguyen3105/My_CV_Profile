import { ExperienceData } from '@/interfaces/Experience';

export const experienceData: ExperienceData = {
  experiences: [
    {
      vi: {
        id: 'web-developer-hiweb',
        company: 'HiWeb.Vn Company Limited',
        position: 'Web Developer',
        location: 'Đà Nẵng, Việt Nam',
        startDate: '2025-12',
        endDate: '2026-11',
        description: 'Phát triển và duy trì các ứng dụng web gồm hệ thống ERP, nền tảng thiệp cưới online, website menu và các site WordPress; bàn giao tính năng frontend và hỗ trợ dịch vụ backend.',
        responsibilities: [
          'Xây dựng và nâng cấp tính năng frontend lẫn backend bằng PHP, JavaScript và Node.js; phát triển RESTful API và logic nghiệp vụ, quản lý tương tác cơ sở dữ liệu cho luồng dữ liệu client-server tin cậy',
          'Xây dựng component tái sử dụng, form, modal, giao diện editor và layout responsive theo thiết kế Figma và yêu cầu dự án',
          'Xây dựng và duy trì các workflow tự động hóa bằng n8n để tinh gọn quy trình nghiệp vụ và tích hợp dịch vụ',
          'Cải thiện SEO, dùng công cụ AI để xử lý sự cố và hỗ trợ phát triển, tối ưu hiệu năng và chức năng hệ thống hiện có',
          'Xử lý sự cố ứng dụng, duy trì tính năng hiện tại và phối hợp triển khai với các thành viên trong nhóm'
        ],
        technologies: ['PHP', 'JavaScript', 'Node.js', 'React', 'Next.js', 'TypeScript', 'WordPress', 'n8n', 'REST API'],
        achievements: [
          'Đóng góp cho nền tảng ERP thiệp cưới Hiweb ID, hệ thống menu online và website công ty hiweb.vn',
          'Tự động hóa nhiều quy trình nghiệp vụ bằng workflow n8n'
        ],
        type: 'full-time'
      },
      en: {
        id: 'web-developer-hiweb',
        company: 'HiWeb.Vn Company Limited',
        position: 'Web Developer',
        location: 'Da Nang, Vietnam',
        startDate: '2025-12',
        endDate: '2026-11',
        description: 'Developed and maintained web applications, including ERP systems, online wedding invitation platforms, menu websites, and WordPress sites; delivered frontend features and supported backend services.',
        responsibilities: [
          'Built and enhanced frontend and backend features using PHP, JavaScript, and Node.js; developed RESTful APIs and business logic, and managed database interactions for reliable client-server data flow',
          'Built reusable components, forms, modals, editor interfaces, and responsive layouts based on Figma designs and project requirements',
          'Built and maintained automation workflows with n8n to streamline business processes and integrate services',
          'Implemented SEO improvements, used AI tools to troubleshoot issues and support development, and optimized application performance and existing system functionality',
          'Troubleshot application issues, maintained existing features, and coordinated implementation with team members'
        ],
        technologies: ['PHP', 'JavaScript', 'Node.js', 'React', 'Next.js', 'TypeScript', 'WordPress', 'n8n', 'REST API'],
        achievements: [
          'Contributed to the Hiweb ID wedding ERP platform, the online menu system, and the hiweb.vn company website',
          'Automated business processes with n8n workflows'
        ],
        type: 'full-time'
      }
    },
    {
      vi: {
        id: 'intern-web-developer-fpt-software',
        company: 'FPT Software',
        position: 'Intern Web Developer',
        location: 'Đà Nẵng, Việt Nam',
        startDate: '2025-03',
        endDate: '2025-09',
        description: 'Phát triển giao diện ứng dụng web bằng React và TypeScript, tích hợp với dịch vụ backend Java (Spring Boot).',
        responsibilities: [
          'Phát triển giao diện ứng dụng web bằng React và TypeScript',
          'Triển khai xác thực người dùng, giao diện quản lý dữ liệu và tích hợp RESTful API',
          'Phối hợp với các developer giàu kinh nghiệm về chất lượng và khả năng bảo trì code; sử dụng Git/GitHub, Postman và quy trình Agile/Scrum',
          'Đóng góp cho một dự án nội bộ của LG, tập trung vào phát triển React + TypeScript, cải thiện UI/UX và component tái sử dụng'
        ],
        technologies: ['React', 'TypeScript', 'Java', 'Spring Boot', 'REST API', 'Git', 'Postman'],
        achievements: [
          'Hoàn thành kỳ thực tập với đóng góp cho dự án nội bộ của LG'
        ],
        type: 'internship'
      },
      en: {
        id: 'intern-web-developer-fpt-software',
        company: 'FPT Software',
        position: 'Intern Web Developer',
        location: 'Da Nang, Vietnam',
        startDate: '2025-03',
        endDate: '2025-09',
        description: 'Developed web application interfaces using React and TypeScript, integrating with Java (Spring Boot) backend services.',
        responsibilities: [
          'Developed web application interfaces using React and TypeScript',
          'Implemented user authentication, data management interfaces, and RESTful API integration',
          'Collaborated with senior developers on code quality and maintainability; used Git/GitHub, Postman, and Agile/Scrum workflows',
          'Contributed to an internal LG project, focusing on React + TypeScript development, UI/UX improvements, and reusable components'
        ],
        technologies: ['React', 'TypeScript', 'Java', 'Spring Boot', 'REST API', 'Git', 'Postman'],
        achievements: [
          'Completed the internship contributing to an internal LG project'
        ],
        type: 'internship'
      }
    }
  ]
};
