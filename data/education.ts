import { EducationData } from '@/interfaces/Education';

export const educationData: EducationData = {
  education: [
    {
      vi: {
        id: 'duy-tan-university',
        institution: 'Đại học Duy Tân',
        degree: 'Cử nhân',
        major: 'Công nghệ Thông tin',
        location: 'Đà Nẵng, Việt Nam',
        startDate: '2019-09',
        endDate: '2024-06',
        gpa: '3.2/4.0',
        description: 'Chuyên ngành Công nghệ Thông tin với trọng tâm về phát triển phần mềm và ứng dụng web',
        achievements: [
          'Hoàn thành khóa học với điểm số khá',
          'Tham gia các dự án nhóm về phát triển web',
          'Thực hiện đồ án tốt nghiệp về hệ thống quản lý khách sạn'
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
        major: 'Information Technology',
        location: 'Da Nang, Vietnam',
        startDate: '2019-09',
        endDate: '2024-06',
        gpa: '3.2/4.0',
        description: 'Information Technology major with focus on software development and web applications',
        achievements: [
          'Completed the program with good academic performance',
          'Participated in group projects on web development',
          'Completed graduation thesis on hotel management system'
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