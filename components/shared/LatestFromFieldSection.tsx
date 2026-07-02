import FeedCard from "./FeedCard";

export default function LatestFromFieldSection() {
    return (
        <section className="rounded-[28px] border border-zinc-800 bg-zinc-950/80 p-6">
            <div className="mb-4 flex items-center justify-between">
                <h3 className="text-xl font-black">Latest from the field</h3>
                <div className="text-sm text-zinc-500">Filtered to what actually matters</div>
            </div>

            <div className="space-y-5">
                <FeedCard
                    imageLabel="Install Photo"
                    user="@PipeSavage"
                    trade="Electrical"
                    badge="🔥 ELITE"
                    badgeColor="text-yellow-400"
                    title="Clean 480V gear install"
                    desc="Hospital job. Straight runs, clean bends, labeled everything."
                    score="94"
                    scoreColor="text-emerald-400"
                    scoreSub="Top 2% Electrical"
                    reactions={["🔥 Clean 412", "💪 Strong 179", "🧠 Smart 96"]}
                    gradient="from-yellow-500/20 to-black"
                />

                <FeedCard
                    imageLabel="Bad Install"
                    user="@StudFinder"
                    trade="Framing"
                    badge="💀 HACK"
                    badgeColor="text-red-400"
                    title="Hack of the day"
                    desc="Framed around ductwork like physics isn’t real."
                    score="23"
                    scoreColor="text-red-400"
                    scoreSub="Bottom 5%"
                    reactions={["💀 Hack 522", "😂 Funny 210", "📸 Saved 61"]}
                    gradient="from-red-500/20 to-black"
                />

                <FeedCard
                    imageLabel="Code Question"
                    user="@AZForeman"
                    trade="Electrical"
                    badge="💬 CODE"
                    badgeColor="text-sky-400"
                    title="Normal + emergency in same enclosure?"
                    desc="Need a real answer, not break-trailer mythology. Looking for code-backed guidance only."
                    score="88"
                    scoreColor="text-sky-400"
                    scoreSub="High engagement"
                    reactions={["📘 Code 188", "⚡ NEC 92", "🧠 Smart 51"]}
                    gradient="from-sky-500/20 to-black"
                />
            </div>
        </section>
    );
}