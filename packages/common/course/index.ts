// 课程接口
export interface Course {
  id: string; // 课程id
  name: string; // 课程名称
  value: string; // 课程标识
  description: string; // 课程描述
  teacher: string; // 教师
  url: string; // 课程url
  price: string; // 课程价格
}

// 课程列表接口
export type CourseList = Course[]