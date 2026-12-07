import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { works, libraryRows } from "@/lib/work";
import { FeaturedCarousel } from "./FeaturedCarousel";
import { GameExhibit } from "./GameExhibit";
import styles from "./Exhibition.module.css";
import studio from "./StudioSpreads.module.css";

const programme = [
  ["meridian","Meridian","Security tooling","A map and timeline for reviewing public advisories alongside authorised event records."],
  ["desk-ai-tutor","Desk AI Tutor","Local AI","A study workspace that brings documents, speech and a local language model into one session."],
  ["neoncut","NEONCUT","Creative software","Turn a long recording into a batch of captioned clips, then review each export."],
  ["live-sticky-wall","Live Sticky Wall","Collaborative web","Participants draw or type notes on their phones and watch them appear on a shared wall."],
  ["fuze-frenzy","Fuze Frenzy","Game development","Two players, separate lanes and one ticking core to pass between them."],
  ["tracepoint","Tracepoint","Security tooling","Follow a finding through a timeline and back to its source evidence."],
  ["survive-mamagaga","Survive Mamagaga","Game development","A combat lab for testing whether a boss attack stays readable amid overlapping effects."],
];
function Head({n,title,href,action}:{n:string;title:string;href:string;action:string}){
  return <div className={styles.sectionHead}><div><small>{n}</small><h2>{title}</h2></div><Link href={href}>{action} <ArrowUpRight size={17}/></Link></div>
}
export function StudioHome(){
  const all=works(), slides=programme.map(([slug,title,category,caption])=>{
    const p=all.find(p=>p.slug===slug)!;
    return {slug,title,category,caption,image:p.image,alt:p.gallery.find(g=>g.src===p.image)?.alt??title+" project capture"};
  });
  const library=libraryRows().filter((_,i)=>[0,1,4,8,13,18].includes(i));
  return <div className={styles.exhibition}>
    <FeaturedCarousel slides={slides}/>
    <section id="studio" className={studio.collection}><span id="featured-apps"/><Head n="02 / Product collection" title="Software studio" action="View collection" href="/work?collection=Studio"/>
      <div className={studio.spreads}>{all.filter(p=>p.group==="Studio").map((p,i)=>{
        const image=p.slug==="postmark"?p.gallery[1]:p.gallery[0];
        return <article className={studio.spread} key={p.slug}>
          <Link className={studio.plate} href={"/projects/"+p.slug} aria-label={"Explore "+p.title} prefetch={false}>
            <Image src={image.src} alt={image.alt} width={1440} height={900} sizes="(min-width:1280px) 740px,(min-width:760px) 58vw,94vw"/>
          </Link>
          <div className={studio.note}><small><span>0{i+1}</span> {p.category}</small><h3>{p.title}</h3><p>{p.description}</p>
            <Link href={"/projects/"+p.slug} prefetch={false}>Inside the project <ArrowUpRight size={17}/></Link>
          </div>
        </article>})}</div>
    </section>
    <GameExhibit/>
    <section id="university"><Head n="04 / University investigations" title="Case files" href="/cybersecurity" action="All case files"/>
      <div className={styles.evidence}>{all.filter(p=>["network-forensics","codeqa","azure-networking"].includes(p.slug)).map((p,i)=><Link href={"/projects/"+p.slug} key={p.slug}>
        <div className={styles.evidenceImage}><Image src={p.image} alt={p.gallery[0]?.alt??p.title} fill sizes="(min-width:800px) 30vw,90vw"/></div>
        <small>File / 0{i+1}</small><h3>{p.title} <ArrowUpRight size={17}/></h3>
      </Link>)}</div>
    </section>
    <section id="library"><Head n="05 / Application library" title="26 app prototypes" href="/apps" action="Browse all 26"/>
      <div className={styles.ribbon}><div className={styles.track}>{[0,1].map(copy=><div key={copy} className={styles.run} aria-hidden={copy===1||undefined}>{library.map(p=><Link key={p.href} href={p.href} tabIndex={copy?-1:undefined} prefetch={false}><div><Image src={p.image} alt="" fill sizes="225px"/></div><span>{p.title} <ArrowUpRight size={15}/></span></Link>)}</div>)}</div></div>
    </section>
  </div>
}
