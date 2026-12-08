import { EducationData } from '@/interfaces/Education';

export const educationData: EducationData = {
  education: [
    {
      vi: {
        id: 'duy-tan-university',
        institution: 'Đại học Duy Tân',
        degree: 'Cử nhân',
        major: 'Kỹ thuật phần mềm (Software Engineering)',
        location: 'Đà Nẵng, Việt Nam',
        startDate: '2020-09',
        endDate: '2024-06',
        description: 'Ngành Công nghệ Thông tin, chuyên ngành Kỹ thuật phần mềm, với trọng tâm về phát triển phần mềm và ứng dụng web',
        achievements: [
          'Hoàn thành khóa học với điểm số khá',
          'Tham gia các dự án nhóm về phát triển web',
          'Thực hiện khóa luận tốt nghiệp về phát triển ứng dụng web'
        ],
        relevantCourses: [
          'Lập trình Web',
          'Cơ sở dữ liệu',
          'Kỹ thuật phần mềm',
          'Cấu trúc dữ liệu và giải thuật',
          'Hệ điều hành',
          'Mạng máy tính'
        ],
        status: 'completed'
      },
      en: {
        id: 'duy-tan-university',
        institution: 'Duy Tan University',
        degree: 'Bachelor of Science',
        major: 'Software Engineering',
        location: 'Da Nang, Vietnam',
        startDate: '2020-09',
        endDate: '2024-06',
        description: 'Information Technology program, Software Engineering major, with focus on software development and web applications',
        achievements: [
          'Completed the program with good academic performance',
          'Participated in group projects on web development',
          'Completed graduation thesis on web application development'
        ],
        relevantCourses: [
          'Web Programming',
          'Database Systems',
          'Software Engineering',
          'Data Structures and Algorithms',
          'Operating Systems',
          'Computer Networks'
        ],
        status: 'completed'
      }
    }
  ]
};