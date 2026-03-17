import { ProjectsData } from '@/interfaces/Projects';

export const projectsData: ProjectsData = {
  projects: [
    {
      vi: {
        id: 'hiweb-website',
        name: 'Hiweb.id Website',
        description: 'Website chính thức của Hiweb Company với giao diện hiện đại',
        longDescription: 'Dự án phát triển website chính thức cho Hiweb Company với giao diện hiện đại, responsive và tối ưu hóa SEO. Website được xây dựng với Next.js và Tailwind CSS để đảm bảo hiệu suất cao và trải nghiệm người dùng tốt nhất.',
        technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Vercel'],
        startDate: '2024-06',
        endDate: '2024-12',
        status: 'completed',
        type: 'web-application',
        role: 'Frontend Developer',
        teamSize: 3,
        responsibilities: [
          'Thiết kế và phát triển giao diện người dùng',
          'Tối ưu hóa hiệu suất và SEO',
          'Đảm bảo responsive design',
          'Tích hợp với backend APIs',
          'Testing và deployment'
        ],
        achievements: [
          'Website đạt điểm PageSpeed Insights 95+',
          'Responsive hoàn hảo trên mọi thiết bị',
          'Tích hợp thành công các tính năng động'
        ],
        challenges: [
          'Tối ưu hóa hiệu suất cho nhiều loại content',
          'Đảm bảo tương thích cross-browser',
          'Xử lý các yêu cầu UX/UI phức tạp'
        ],
        links: {
          demo: 'https://hiweb.id',
          repository: 'https://github.com/HoSuTrungNguyen3105/hiweb_menu_digital'
        },
        featured: true
      },
      en: {
        id: 'hiweb-website',
        name: 'Hiweb.id Website',
        description: 'Official website for Hiweb Company with modern interface',
        longDescription: 'Official website development project for Hiweb Company featuring modern interface, responsive design, and SEO optimization. Built with Next.js and Tailwind CSS to ensure high performance and optimal user experience.',
        technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Vercel'],
        startDate: '2024-06',
        endDate: '2024-12',
        status: 'completed',
        type: 'web-application',
        role: 'Frontend Developer',
        teamSize: 3,
        responsibilities: [
          'Designed and developed user interface',
          'Optimized performance and SEO',
          'Ensured responsive design',
          'Integrated with backend APIs',
          'Testing and deployment'
        ],
        achievements: [
          'Website achieved PageSpeed Insights score 95+',
          'Perfect responsive design across all devices',
          'Successfully integrated dynamic features'
        ],
        challenges: [
          'Performance optimization for various content types',
          'Ensuring cross-browser compatibility',
          'Handling complex UX/UI requirements'
        ],
        links: {
          demo: 'https://hiweb.id',
          repository: 'https://github.com/HoSuTrungNguyen3105/hiweb_menu_digital'
        },
        featured: true
      }
    },
    {
      vi: {
        id: 'khoa-luan-tn',
        name: 'Khóa Luận Tốt Nghiệp',
        description: 'Dự án khóa luận tốt nghiệp với công nghệ JavaScript hiện đại',
        longDescription: 'Dự án khóa luận tốt nghiệp được phát triển bằng JavaScript với các tính năng hiện đại. Đây là một ứng dụng web hoàn chỉnh thể hiện khả năng phát triển full-stack của tôi.',
        technologies: ['JavaScript', 'Node.js', 'HTML', 'CSS'],
        startDate: '2024-12',
        endDate: '2026-03',
        status: 'completed',
        type: 'web-application',
        role: 'Full-stack Developer',
        teamSize: 1,
        responsibilities: [
          'Thiết kế và phát triển toàn bộ hệ thống',
          'Xây dựng API RESTful cho backend',
          'Phát triển giao diện người dùng responsive',
          'Triển khai và bảo trì ứng dụng'
        ],
        achievements: [
          'Hoàn thành đúng thời hạn với đầy đủ tính năng',
          'Ứng dụng các công nghệ JavaScript hiện đại',
          'Triển khai thành công lên production'
        ],
        challenges: [
          'Tối ưu hóa hiệu suất ứng dụng',
          'Đảm bảo tính bảo mật của hệ thống',
          'Xử lý các tình huống phức tạp'
        ],
        links: {
          repository: 'https://github.com/HoSuTrungNguyen3105/khoa_luan_tn'
        },
        featured: true
      },
      en: {
        id: 'khoa-luan-tn',
        name: 'Graduation Thesis Project',
        description: 'Graduation thesis project built with modern JavaScript technologies',
        longDescription: 'A graduation thesis project developed using JavaScript with modern features. This is a complete web application showcasing my full-stack development capabilities.',
        technologies: ['JavaScript', 'Node.js', 'HTML', 'CSS'],
        startDate: '2024-12',
        endDate: '2026-03',
        status: 'completed',
        type: 'web-application',
        role: 'Full-stack Developer',
        teamSize: 1,
        responsibilities: [
          'Designed and developed the entire system',
          'Built RESTful API for backend services',
          'Developed responsive user interface',
          'Deployed and maintained the application'
        ],
        achievements: [
          'Completed on time with all required features',
          'Applied modern JavaScript technologies',
          'Successfully deployed to production'
        ],
        challenges: [
          'Optimizing application performance',
          'Ensuring system security',
          'Handling complex scenarios'
        ],
        links: {
          repository: 'https://github.com/HoSuTrungNguyen3105/khoa_luan_tn'
        },
        featured: true
      }
    },
    {
      vi: {
        id: 'booking-flight',
        name: 'Hệ thống Đặt vé Máy bay',
        description: 'Ứng dụng đặt vé máy bay trực tuyến với TypeScript',
        longDescription: 'Một hệ thống đặt vé máy bay hoàn chỉnh được phát triển bằng TypeScript. Ứng dụng cung cấp tính năng tìm kiếm chuyến bay, đặt vé, quản lý booking và thanh toán trực tuyến.',
        technologies: ['TypeScript', 'React', 'Node.js', 'Express.js'],
        startDate: '2025-06',
        endDate: '2025-12',
        status: 'completed',
        type: 'web-application',
        role: 'Full-stack Developer',
        teamSize: 1,
        responsibilities: [
          'Phát triển hệ thống tìm kiếm chuyến bay',
          'Xây dựng module đặt vé và thanh toán',
          'Thiết kế giao diện người dùng',
          'Tích hợp API của các hãng hàng không'
        ],
        achievements: [
          'Xây dựng thành công hệ thống booking phức tạp',
          'Tích hợp nhiều API bên thứ ba',
          'Đạt 1 star trên GitHub'
        ],
        links: {
          repository: 'https://github.com/HoSuTrungNguyen3105/booking_Flight'
        },
        featured: true
      },
      en: {
        id: 'booking-flight',
        name: 'Flight Booking System',
        description: 'Online flight booking application built with TypeScript',
        longDescription: 'A complete flight booking system developed using TypeScript. The application provides flight search, ticket booking, booking management, and online payment features.',
        technologies: ['TypeScript', 'React', 'Node.js', 'Express.js'],
        startDate: '2025-06',
        endDate: '2025-12',
        status: 'completed',
        type: 'web-application',
        role: 'Full-stack Developer',
        teamSize: 1,
        responsibilities: [
          'Developed flight search system',
          'Built booking and payment modules',
          'Designed user interface',
          'Integrated airline APIs'
        ],
        achievements: [
          'Successfully built complex booking system',
          'Integrated multiple third-party APIs',
          'Achieved 1 star on GitHub'
        ],
        links: {
          repository: 'https://github.com/HoSuTrungNguyen3105/booking_Flight'
        },
        featured: true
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
        featured: true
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
        featured: true
      }
    },
    {
      vi: {
        id: 'hshop2024',
        name: 'HShop 2024',
        description: 'Website thương mại điện tử hiện đại',
        longDescription: 'Một website thương mại điện tử hoàn chỉnh với giao diện hiện đại, tính năng mua sắm trực tuyến, quản lý sản phẩm và hệ thống thanh toán. Được triển khai trên Vercel với hiệu suất cao.',
        technologies: ['HTML', 'CSS', 'JavaScript', 'Bootstrap'],
        startDate: '2024-08',
        endDate: '2025-01',
        status: 'completed',
        type: 'web-application',
        role: 'Frontend Developer',
        teamSize: 1,
        responsibilities: [
          'Thiết kế giao diện người dùng responsive',
          'Phát triển tính năng giỏ hàng',
          'Tích hợp hệ thống thanh toán',
          'Tối ưu hóa SEO và hiệu suất'
        ],
        achievements: [
          'Triển khai thành công trên Vercel',
          'Tạo ra giao diện mua sắm trực quan',
          'Tối ưu hóa trải nghiệm người dùng'
        ],
        links: {
          demo: 'https://h-shop2024.vercel.app',
          repository: 'https://github.com/HoSuTrungNguyen3105/HShop2024'
        },
        featured: false
      },
      en: {
        id: 'hshop2024',
        name: 'HShop 2024',
        description: 'Modern e-commerce website',
        longDescription: 'A complete e-commerce website with modern interface, online shopping features, product management, and payment system. Deployed on Vercel with high performance.',
        technologies: ['HTML', 'CSS', 'JavaScript', 'Bootstrap'],
        startDate: '2024-08',
        endDate: '2025-01',
        status: 'completed',
        type: 'web-application',
        role: 'Frontend Developer',
        teamSize: 1,
        responsibilities: [
          'Designed responsive user interface',
          'Developed shopping cart functionality',
          'Integrated payment system',
          'Optimized SEO and performance'
        ],
        achievements: [
          'Successfully deployed on Vercel',
          'Created intuitive shopping interface',
          'Optimized user experience'
        ],
        links: {
          demo: 'https://h-shop2024.vercel.app',
          repository: 'https://github.com/HoSuTrungNguyen3105/HShop2024'
        },
        featured: false
      }
    },
    {
      vi: {
        id: 'marketplace',
        name: 'MarketPlace',
        description: 'Nền tảng thương mại điện tử đa người bán',
        longDescription: 'Một nền tảng marketplace cho phép nhiều người bán đăng ký và bán sản phẩm. Hệ thống bao gồm quản lý người bán, sản phẩm, đơn hàng và hoa hồng.',
        technologies: ['JavaScript', 'Node.js', 'Express.js', 'MongoDB'],
        startDate: '2025-01',
        endDate: '2025-02',
        status: 'completed',
        type: 'web-application',
        role: 'Full-stack Developer',
        teamSize: 1,
        responsibilities: [
          'Phát triển hệ thống đa người bán',
          'Xây dựng dashboard quản lý',
          'Tích hợp hệ thống hoa hồng',
          'Phát triển API cho mobile app'
        ],
        achievements: [
          'Xây dựng thành công hệ thống marketplace phức tạp',
          'Tích hợp nhiều phương thức thanh toán',
          'Phát triển hệ thống báo cáo chi tiết'
        ],
        links: {
          repository: 'https://github.com/HoSuTrungNguyen3105/MarketPlace'
        },
        featured: false
      },
      en: {
        id: 'marketplace',
        name: 'MarketPlace',
        description: 'Multi-vendor e-commerce platform',
        longDescription: 'A marketplace platform that allows multiple vendors to register and sell products. The system includes vendor management, product management, order processing, and commission handling.',
        technologies: ['JavaScript', 'Node.js', 'Express.js', 'MongoDB'],
        startDate: '2025-01',
        endDate: '2025-02',
        status: 'completed',
        type: 'web-application',
        role: 'Full-stack Developer',
        teamSize: 1,
        responsibilities: [
          'Developed multi-vendor system',
          'Built management dashboard',
          'Integrated commission system',
          'Developed API for mobile app'
        ],
        achievements: [
          'Successfully built complex marketplace system',
          'Integrated multiple payment methods',
          'Developed detailed reporting system'
        ],
        links: {
          repository: 'https://github.com/HoSuTrungNguyen3105/MarketPlace'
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