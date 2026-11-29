import type { Course } from "@/lib/demo-store";
export default function CourseCard({course,action}:{course:Course;action:React.ReactNode}) {
 const symbols:Record<string,string>={Development:"⌘",Programming:"{ }",Data:"▥",Design:"✳",Technology:"◈"};
 return <article className="course"><div className="course-top"><div className="course-icon">{symbols[course.category]||"✦"}</div><span className="tag">{course.category}</span></div><h3>{course.title}</h3><p>{course.description}</p><div className="course-foot"><span>{course.instructor} · {course.duration}</span>{action}</div></article>;
}