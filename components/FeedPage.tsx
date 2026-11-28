import Image from "next/image";
import gremlin from "../3f5015c1-1318-4a53-b27a-f659a8beddaa.png";
import skull from "../187f613f-6f4d-4ad2-ab8f-8f2ab62a85ea.png";
import RightSidebar from "./shared/RightSidebar";
import LatestFromFieldSection from "./shared/LatestFromFieldSection";
import InstallOfWeekCard from "./shared/InstallOfWeekCard";

const challenges = [
 "Show us your cleanest installation.",
 "Share a detail that separates good work from great work.",
 "Teach another trade a trick you learned in the field.",
 "Show the preparation nobody sees after the job is finished."
];

export default function FeedPage() {
 const challenge = challenges[Math.floor(Date.now()/86400000)%challenges.length];
 return (
 <div className="space-y-6">
 <section className="relative overflow-hidden rounded-3xl border border-orange-900 bg-gradient-to-br from-zinc-900 via-black to-orange-950/40 p-6 md:p-10">
 <div className="grid items-center gap-6 md:grid-cols-[1fr_0.8fr]"><div><div className="mb-5 h-2 w-32 bg-[repeating-linear-gradient(135deg,#d97706_0px,#d97706_10px,#18181b_10px,#18181b_20px)]" />
 <p className="text-xs font-bold uppercase tracking-[0.3em] text-orange-400">The field / EST. 2026</p>
 <h2 className="mt-3 text-4xl font-black italic uppercase tracking-tight text-amber-100 md:text-6xl">Built by the trades.</h2>
 <p className="mt-2 text-xl font-bold text-orange-400">Built right. Built strong. No compromise.</p>
 <p className="mt-4 max-w-xl text-zinc-300">Show your craftsmanship. Learn from the field. Earn respect across every trade.</p>
 <div className="mt-6 rounded-xl border-l-4 border-orange-500 bg-zinc-900/80 p-4">
 <p className="text-xs font-bold uppercase tracking-widest text-orange-400">Shop Gremlin HQ / Daily challenge</p>
 <p className="mt-2 font-bold text-amber-100">{challenge}</p>
 <p className="mt-1 text-sm text-zinc-400">Coffee. Tools. Chaos. Quality is non-negotiable.</p>
 </div>
 </div><div className="relative mx-auto aspect-square w-full max-w-[420px] overflow-hidden rounded-2xl bg-black"><Image src={gremlin} alt="Original TRDWRKS Shop Gremlin with coffee and tools" className="h-full w-full object-cover object-top" style={{clipPath:"inset(0 0 5% 0)"}} priority /></div></div>
 </section>
 <div className="grid gap-6 xl:grid-cols-[1.3fr_0.7fr]">
 <div className="space-y-6">
 <section className="rounded-3xl border border-orange-900/70 bg-zinc-950 p-5">
 <Image src={skull} alt="TRDWRKS skull and crossed wrench competition badge" className="float-right ml-3 mb-3 h-24 w-20 object-cover object-left" />
 <h2 className="mb-4 text-2xl font-black uppercase tracking-tight text-amber-100">Install of the week <span className="text-orange-400">/ Showcase</span></h2>
 <p className="mb-4 text-xs text-zinc-400">Demo installation — community voting is not connected yet.</p>
 <InstallOfWeekCard title="Perfect switchgear install" author="@PipeSavage" trade="Electrical" description="Dead-even gear faces, clean terminations, matching bends, and labeling that doesn't look like it survived a tornado." />
 </section>
 <LatestFromFieldSection />
 </div>
 <RightSidebar />
 </div>
 </div>
 );
}
