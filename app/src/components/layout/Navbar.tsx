"use client";
import {useEffect,useRef,useState} from "react";
import {usePathname} from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import * as Dialog from "@radix-ui/react-dialog";
import {Menu,X,ChevronDown,ArrowUpRight,ArrowRight} from "lucide-react";
import {ThemeToggle} from "@/components/ui/ThemeToggle";
const core=[{label:"Resources",href:"/blog"},{label:"About",href:"/about"},{label:"Contact",href:"/contact"}];
type NavTrack = {label:string;route:string;audienceDetail:string};
export default function Navbar({financeTracks,aiTracks}:{financeTracks:NavTrack[];aiTracks:NavTrack[]}){
 const [menu,setMenu]=useState(false),[dropdown,setDropdown]=useState<"finance"|"ai"|null>(null);
 const pathname=usePathname(), nav=useRef<HTMLElement>(null), proposal=useRef<HTMLButtonElement>(null), openProposalAfterClose=useRef(false);
 useEffect(()=>{setMenu(false);setDropdown(null)},[pathname]);
 useEffect(()=>{
   const key=(e:KeyboardEvent)=>{if(e.key==="Escape")setDropdown(null)};
   const outside=(e:PointerEvent)=>{if(e.target instanceof Node&&!nav.current?.contains(e.target))setDropdown(null)};
   const resize=()=>{if(window.innerWidth>950)setMenu(false)};
   window.addEventListener("keydown",key);document.addEventListener("pointerdown",outside);window.addEventListener("resize",resize);
   return()=>{window.removeEventListener("keydown",key);document.removeEventListener("pointerdown",outside);window.removeEventListener("resize",resize)};
 },[]);
 return <Dialog.Root open={menu} onOpenChange={setMenu}>
 <header className="p4-nav" ref={nav}><div className="p4-nav-inner"><Link className="p4-logo" href="/" aria-label="RupeeValcore home"><span className="p47-logo-mark" aria-hidden="true"><Image quality={85} src="/brand/rupeevalcore-logo.webp" alt="" width={1024} height={682} sizes="96px" priority/></span><span className="p47-logo-name" aria-hidden="true">Rupee<span>Valcore</span></span></Link>
 <nav className="p4-desktop-nav" aria-label="Main navigation">
 <div className="p4-nav-drop"><button type="button" aria-expanded={dropdown==="finance"} onClick={()=>setDropdown(dropdown==="finance"?null:"finance")}>Programmes <ChevronDown size={15}/></button>{dropdown==="finance"&&<div className="p4-drop-menu"><Link href="/programmes" onClick={()=>setDropdown(null)}>All financial education programmes <ArrowUpRight size={15}/></Link>{financeTracks.map(t=><Link key={t.route} href={t.route} onClick={()=>setDropdown(null)}>{t.label}<small>{t.audienceDetail}</small></Link>)}</div>}</div>
 <div className="p4-nav-drop"><button type="button" aria-expanded={dropdown==="ai"} onClick={()=>setDropdown(dropdown==="ai"?null:"ai")}>AI education <ChevronDown size={15}/></button>{dropdown==="ai"&&<div className="p4-drop-menu"><Link href="/ai" onClick={()=>setDropdown(null)}>AI education overview <ArrowUpRight size={15}/></Link>{aiTracks.map(t=><Link key={t.route} href={t.route} onClick={()=>setDropdown(null)}>{t.label}</Link>)}<Link href="/ai/resources" onClick={()=>setDropdown(null)}>AI resources</Link></div>}</div>
 {core.map(l=><Link key={l.href} href={l.href} onClick={()=>setDropdown(null)} aria-current={pathname===l.href?"page":undefined}>{l.label}</Link>)}
 </nav><div className="p4-nav-right"><ThemeToggle/><button ref={proposal} className="p4-button p4-nav-cta" data-program-selector="true" onClick={()=>setDropdown(null)} type="button">Request proposal <ArrowUpRight size={17}/></button><Dialog.Trigger asChild><button type="button" className="p4-mobile-toggle" aria-label="Open navigation menu"><Menu size={24}/></button></Dialog.Trigger></div></div></header>
 <Dialog.Portal><Dialog.Overlay className="p41-nav-overlay"/><Dialog.Content className="p41-mobile-drawer" onCloseAutoFocus={()=>{if(openProposalAfterClose.current){openProposalAfterClose.current=false;window.setTimeout(()=>proposal.current?.click(),0)}}}>
 <div className="p41-drawer-head"><Dialog.Title>RupeeValcore</Dialog.Title><Dialog.Close aria-label="Close navigation menu"><X size={24}/></Dialog.Close></div><Dialog.Description className="sr-only">Choose a programme or explore RupeeValcore.</Dialog.Description>
 <nav className="p41-drawer-nav" aria-label="Mobile navigation"><div className="p41-drawer-group"><Link className="p41-drawer-label" href="/programmes" onClick={()=>setMenu(false)}>Financial education <ArrowUpRight size={18}/></Link>{financeTracks.map(t=><Link key={t.route} href={t.route} onClick={()=>setMenu(false)} aria-current={pathname===t.route?"page":undefined}>{t.label}<ArrowRight size={16}/></Link>)}</div>
 <div className="p41-drawer-group"><Link className="p41-drawer-label" href="/ai" onClick={()=>setMenu(false)}>AI education <ArrowUpRight size={18}/></Link>{aiTracks.map(t=><Link key={t.route} href={t.route} onClick={()=>setMenu(false)}>{t.label}<ArrowRight size={16}/></Link>)}</div>
 <div className="p41-drawer-group p41-drawer-more">{core.map(l=><Link key={l.href} href={l.href} onClick={()=>setMenu(false)} aria-current={pathname===l.href?"page":undefined}>{l.label}<ArrowUpRight size={16}/></Link>)}<Link href="/careers" onClick={()=>setMenu(false)}>Careers<ArrowUpRight size={16}/></Link></div></nav>
 <div className="p41-drawer-foot"><button type="button" className="p4-button" onClick={()=>{openProposalAfterClose.current=true;setMenu(false)}}>Request proposal <ArrowUpRight size={18}/></button></div>
 </Dialog.Content></Dialog.Portal></Dialog.Root>
}
