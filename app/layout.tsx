import './globals.css';
import RoundCursor from './RoundCursor';
import UnlockScreen from './UnlockScreen';
import type { Metadata } from 'next';
export const metadata: Metadata = {title:{default:'Abdul Basit Qureshi | Full Stack Developer',template:'%s | Abdul Basit Qureshi'},description:'Portfolio of Abdul Basit Qureshi, a full stack developer building React applications, WordPress websites, and e-commerce experiences.'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body><UnlockScreen>{children}</UnlockScreen><RoundCursor /></body></html>}
