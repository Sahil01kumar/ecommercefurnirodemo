import Image from 'next/image';
import Link from 'next/link';
import logo from '@/assets/logo.svg';
import { site } from '@/lib/data';
export function Logo({className=''}:{className?:string}) {
 return <Link href="/" aria-label={site.name+' home'} className={`flex items-center gap-2 text-black no-underline ${className}`}><Image src={logo} alt="" width={50} height={32} priority className="h-8 w-[3.125rem]"/><span className="flex flex-col"><span className="font-brand text-[2rem] leading-none font-bold">{site.name}</span><span className="mt-1 text-[0.56rem] leading-tight font-medium tracking-[0.015em] text-[#777]">Designed by YoungXCode Private Limited</span></span></Link>;
}
