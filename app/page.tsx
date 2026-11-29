"use client";
import Link from "next/link";
import { useEffect,useState } from "react";
import Nav from "@/components/Nav";
import CourseCard from "@/components/CourseCard";
import { courses,getCurrentUser,enroll,getEnrollments } from "@/lib/demo-store";
export default function Home(){
 const [user,setUser]=useState<{name:string;email:string}|null>(null); const [joined,setJoined]=useState<string[]>([]);
 useEffect(()=>{setUser(getCurrentUser());setJoined(getEnrollments().map(e=>e.courseId))},[]);
 function join(id:string){if(!user){window.location.href="/login";return}enroll(id);setJoined(getEnrollments().map(e=>e.courseId))}
 return <><Nav/><main className="wrap"><section className="hero"><div><div className="eyebrow">Learn something new today</div><h1>Build skills.<br/>Shape your future.</h1><p>Explore practical courses, learn at your own pace, and keep track of your progress — all in one simple place.</p><Link className="btn" href="/register">Start learning&nbsp; →</Link></div><div className="hero-card"><span className="eyebrow">Your next chapter</span><strong>Small steps.<br/>Big possibilities.</strong><span className="muted">Discover a course that moves you forward.</span></div></section><div className="section-head"><div><div className="eyebrow">Explore our library</div><h2>Popular courses</h2></div><span className="muted">{courses.length} courses</span></div><section className="grid">{courses.map(course=><CourseCard key={course.id} course={course} action={<button className="btn secondary" onClick={()=>join(course.id)}>{joined.includes(course.id)?"Enrolled":"Enroll"}</button>}/>)}</section></main><footer>CourseHub Demo · Your learning journey starts here.</footer></>;
}