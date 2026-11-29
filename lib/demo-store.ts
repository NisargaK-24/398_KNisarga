export type Course = { id: string; title: string; category: string; instructor: string; duration: string; lessons: number; description: string; color: string };
export type User = { name: string; email: string };
export type Enrollment = { courseId: string; progress: number };
type Store = { user: User | null; enrollments: Enrollment[]; users: Array<User & { password: string }> };

export const DEMO_EMAIL = "student@coursehub.demo";
export const DEMO_PASSWORD = "demo1234";
const KEY = "coursehub-demo-v1";

export const courses: Course[] = [
  { id:"web", title:"Web Development Essentials", category:"Development", instructor:"Ananya Rao", duration:"8 weeks", lessons:24, description:"Build a strong foundation in HTML, CSS and modern web development.", color:"blue" },
  { id:"python", title:"Python for Everybody", category:"Programming", instructor:"Rahul Mehta", duration:"6 weeks", lessons:18, description:"Learn Python fundamentals through practical, beginner-friendly examples.", color:"violet" },
  { id:"data", title:"Data Analytics Foundations", category:"Data", instructor:"Meera Nair", duration:"7 weeks", lessons:21, description:"Explore data cleaning, analysis and meaningful visual storytelling.", color:"green" },
  { id:"design", title:"UI/UX Design Basics", category:"Design", instructor:"Kavya Shetty", duration:"5 weeks", lessons:15, description:"Understand user journeys, wireframes and clean interface design.", color:"pink" },
  { id:"database", title:"Database Management", category:"Technology", instructor:"Arjun Kumar", duration:"6 weeks", lessons:20, description:"Understand relational databases, SQL queries and data modelling.", color:"orange" },
  { id:"react", title:"React & Next.js", category:"Development", instructor:"Sanjay Rao", duration:"8 weeks", lessons:26, description:"Create interactive web applications with React and Next.js.", color:"cyan" }
];
const initial: Store = {
  user: null,
  users: [{ name:"Demo Student", email:DEMO_EMAIL, password:DEMO_PASSWORD }],
  enrollments: [{ courseId:"web", progress:65 }, { courseId:"python", progress:30 }, { courseId:"data", progress:100 }]
};
function read(): Store {
  if (typeof window === "undefined") return initial;
  try { const saved = window.localStorage.getItem(KEY); return saved ? { ...initial, ...JSON.parse(saved) } : initial; }
  catch { return initial; }
}
function write(store: Store) { if (typeof window !== "undefined") window.localStorage.setItem(KEY, JSON.stringify(store)); }
export function getCurrentUser() { return read().user; }
export function getEnrollments() { return read().enrollments; }
export function signIn(email: string, password: string) {
  const store = read(); const found = store.users.find(u => u.email.toLowerCase() === email.toLowerCase());
  if (!found || !password.trim()) return false;
  store.user = { name: found.name, email: found.email }; write(store); return true;
}
export function signUp(name: string, email: string, password: string) {
  const store = read();
  if (store.users.some(u => u.email.toLowerCase() === email.toLowerCase())) return false;
  const user = { name: name.trim(), email: email.trim(), password };
  store.users.push(user); store.user = { name:user.name, email:user.email }; write(store); return true;
}
export function signOut() { const store = read(); store.user = null; write(store); }
export function enroll(courseId: string) {
  const store = read();
  if (!store.enrollments.some(e => e.courseId === courseId)) store.enrollments.push({ courseId, progress: 0 });
  write(store);
}
