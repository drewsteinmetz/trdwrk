type PortfolioCardProps = {title:string;author:string;trade:string;description:string};
export default function PortfolioCard({title,author,trade,description}:PortfolioCardProps) {
 return <article className="rounded-2xl border border-zinc-800 bg-black p-5">
 <p className="text-xs font-bold uppercase tracking-widest text-orange-400">{trade} / Featured installation</p>
 <h3 className="mt-3 text-3xl font-black text-amber-100">{title}</h3>
 <p className="mt-2 text-sm text-zinc-400">{author} · Demo profile</p>
 <p className="mt-4 leading-relaxed text-zinc-300">{description}</p>
 <div className="mt-5 border-t border-zinc-800 pt-4 text-sm text-zinc-400">Community scoring and voting coming online after backend integration.</div>
 </article>;
}
