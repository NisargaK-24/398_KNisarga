"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { getCurrentUser, signOut } from "@/lib/demo-store";
export default function Nav() {
 const [user,setUser]=useState<{name:string;email:string}|null>(null);
 useEffect(()=>{setUser(getCurrentUser())},[]);
 function logout(){signOut();setUser(null);window.location.href="/"}
 return <header className="nav"><Link className="brand" href="/">coursehub.</Link><nav className="navlinks"><Link href="/">Explore</Link>{user?<><Link href="/dashboard">Dashboard</Link><button className="btn secondary" onClick={logout}>Log out</button></>:<><Link href="/login">Log in</Link><Link className="btn" href="/register">Get started</Link></>}</nav></header>;
}