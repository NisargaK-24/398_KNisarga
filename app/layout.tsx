import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title:"CourseHub | Learn at your pace", description:"A simple course learning demo." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}