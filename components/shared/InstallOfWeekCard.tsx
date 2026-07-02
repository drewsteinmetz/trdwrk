import PortfolioCard from "./PortfolioCard";

type InstallOfWeekCardProps = {
    title: string;
    author: string;
    trade: string;
    description: string;
};

export default function InstallOfWeekCard({
    title,
    author,
    trade,
    description,
}: InstallOfWeekCardProps) {
    return (
        <div className="grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="relative h-72 overflow-hidden rounded-2xl border border-yellow-500/20 bg-[radial-gradient(circle_at_top_left,rgba(250,204,21,0.20),transparent_30%),linear-gradient(135deg,rgba(250,204,21,0.15),black)]">
                <div className="absolute left-4 top-4 rounded-full bg-black/50 px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] text-yellow-300">
                    Winning Install Photo
                </div>

                <div className="absolute inset-0 flex items-center justify-center text-lg text-zinc-500">
                    [Winning Install]
                </div>

                <div className="absolute bottom-4 left-4 rounded-full bg-emerald-500/15 px-3 py-1 text-sm font-bold text-emerald-300">
                    Field Score 97
                </div>
            </div>

            <PortfolioCard
                title={title}
                author={author}
                trade={trade}
                description={description}
            />
        </div>
    );
}