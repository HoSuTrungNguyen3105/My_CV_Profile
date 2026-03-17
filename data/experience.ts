import { ExperienceData } from '@/interfaces/Experience';

export const experienceData: ExperienceData = {
  experiences: [
    {
      vi: {
        id: 'frontend-dev-hiweb',
        company: 'Hiweb Company',
        position: 'Frontend Developer',
        location: 'Đà Nẵng, Việt Nam',
        startDate: '2024-06',
        endDate: '2024-12',
        description: 'Phát triển và duy trì website Hiweb.id với các công nghệ frontend hiện đại',
        responsibilities: [
          'Phát triển giao diện người dùng cho website Hiweb.id',
          'Tối ưu hóa hiệu suất và trải nghiệm người dùng',
          'Làm việc với team backend để tích hợp API',
          'Đảm bảo responsive design trên mọi thiết bị',
          'Thực hiện code review và maintain code quality'
        ],
        technologies: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'JavaScript', 'HTML/CSS'],
        achievements: [
          'Xây dựng thành công website Hiweb.id với giao diện hiện đại',
          'Cải thiện tốc độ tải trang 40% thông qua tối ưu hóa',
          'Đảm bảo website responsive 100% trên mobile và desktop'
        ],
        type: 'full-time'
      },
      en: {
        id: 'frontend-dev-hiweb',
        company: 'Hiweb Company',
        position: 'Frontend Developer',
        location: 'Da Nang, Vietnam',
        startDate: '2024-06',
        endDate: '2024-12',
        description: 'Developed and maintained Hiweb.id website using modern frontend technologies',
        responsibilities: [
          'Developed user interface for Hiweb.id website',
          'Optimized performance and user experience',
          'Collaborated with backend team for API integration',
          'Ensured responsive design across all devices',
          'Conducted code reviews and maintained code quality'
        ],
        technologies: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'JavaScript', 'HTML/CSS'],
        achievements: [
          'Successfully built Hiweb.id website with modern interface',
          'Improved page loading speed by 40% through optimization',
          'Achieved 100% responsive design on mobile and desktop'
        ],
        type: 'full-time'
      }
    },
    {
      vi: {
        id: 'intern-tech-company-1',
        company: 'Công ty Công nghệ ABC',
        position: 'Thực tập sinh Phát triển Web',
        location: 'Đà Nẵng, Việt Nam',
        startDate: '2023-06',
        endDate: '2023-08',
        description: 'Thực tập phát triển ứng dụng web với React và Node.js',
        responsibilities: [
          'Phát triển giao diện người dùng với React và TypeScript',
          'Tích hợp API RESTful với backend',
          'Tối ưu hóa hiệu suất ứng dụng web',
          'Làm việc nhóm theo phương pháp Agile'
        ],
        technologies: ['React', 'TypeScript', 'Node.js', 'MongoDB', 'Git'],
        achievements: [
          'Hoàn thành dự án thực tập với đánh giá xuất sắc',
          'Cải thiện hiệu suất tải trang 30%'
        ],
        type: 'internship'
      },
      en: {
        id: 'intern-tech-company-1',
        company: 'ABC Technology Company',
        position: 'Web Development Intern',
        location: 'Da Nang, Vietnam',
        startDate: '2023-06',
        endDate: '2023-08',
        description: 'Internship in web application development with React and Node.js',
        responsibilities: [
          'Developed user interfaces with React and TypeScript',
          'Integrated RESTful APIs with backend services',
          'Optimized web application performance',
          'Worked in team using Agile methodology'
        ],
        technologies: ['React', 'TypeScript', 'Node.js', 'MongoDB', 'Git'],
        achievements: [
          'Completed internship project with excellent evaluation',
          'Improved page loading performance by 30%'
        ],
        type: 'internship'
      }
    },
    {
      vi: {
        id: 'intern-tech-company-2',
        company: 'Công ty Phần mềm XYZ',
        position: 'Thực tập sinh Full-stack Developer',
        location: 'Đà Nẵng, Việt Nam',
        startDate: '2024-01',
        endDate: '2024-03',
        description: 'Phát triển ứng dụng quản lý khách sạn với stack MERN',
        responsibilities: [
          'Thiết kế và phát triển database với MongoDB',
          'Xây dựng API backend với Express.js',
          'Phát triển frontend responsive với React',
          'Triển khai ứng dụng lên cloud platform'
        ],
        technologies: ['React', 'Node.js', 'Express.js', 'MongoDB', 'HTML/CSS', 'JavaScript'],
        achievements: [
          'Phát triển thành công hệ thống đặt phòng khách sạn',
          'Tích hợp thành công hệ thống thanh toán online'
        ],
        type: 'internship'
      },
      en: {
        id: 'intern-tech-company-2',
        company: 'XYZ Software Company',
        position: 'Full-stack Developer Intern',
        location: 'Da Nang, Vietnam',
        startDate: '2024-01',
        endDate: '2024-03',
        description: 'Developed hotel management application with MERN stack',
        responsibilities: [
          'Designed and developed database with MongoDB',
          'Built backend API with Express.js',
          'Developed responsive frontend with React',
          'Deployed application to cloud platform'
        ],
        technologies: ['React', 'Node.js', 'Express.js', 'MongoDB', 'HTML/CSS', 'JavaScript'],
        achievements: [
          'Successfully developed hotel booking system',
          'Successfully integrated online payment system'
        ],
        type: 'internship'
      }
    }
  ]
};