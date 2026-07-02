import InstallOfWeekCard from "./shared/InstallOfWeekCard";
import LeaderboardRow from "./shared/LeaderboardRow";
import FeedCard from "./shared/FeedCard";
import PortfolioCard from "./shared/PortfolioCard";
import Badge from "./shared/Badge";
import ActionBtn from "./shared/ActionBtn";
import StatBox from "./shared/StatBox";
import Panel from "./shared/Panel";
export default function FeedPage() {
    return (
        <div className="grid gap-6 xl:grid-cols-[1.3fr_0.7fr]">
            <div className="space-y-6">
                <InstallOfWeekCard
                    title="Perfect switchgear install"
                    author="@PipeSavage"
                    trade="Electrical"
                    description="Dead-even gear faces, clean terminations, matching bends, and labeling that doesn't look like it survived a tornado."
                />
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
                            badge="🧠 CODE"
                            badgeColor="text-sky-400"
                            title="Normal + emergency in same enclosure?"
                            desc="Need a real answer, not break-trailer mythology. Looking for code-backed guidance only."
                            score="88"
                            scoreColor="text-sky-400"
                            scoreSub="AHJ-worthy"
                            reactions={["🧠 Helpful 144", "⚖️ AHJ 3", "💬 Replies 26"]}
                            gradient="from-sky-500/20 to-black"
                        />
                    </div>
                </section>
            </div>

            <aside className="space-y-6">
                <Panel title="🏆 Weekly leaderboard">
                    <LeaderboardRow place="#1" user="@PipeSavage" score="97" note="Electrical" />
                    <LeaderboardRow place="#2" user="@MudBoss" score="95" note="Concrete" />
                    <LeaderboardRow place="#3" user="@TorchGod" score="93" note="Welding" />
                    <LeaderboardRow place="#4" user="@StudStacker" score="91" note="Framing" />
                </Panel>

                <Panel title="⚡ Daily return triggers">
                    <AlertLine text="You moved up 12 spots this week." />
                    <AlertLine text="2 contractors viewed your profile." />
                    <AlertLine text="Your install entered the Top 10%." />
                    <AlertLine text="Verified AHJ answered your question." />
                </Panel>

                <Panel title="⚖️ Latest AHJ answer">
                    <div className="rounded-2xl border border-zinc-800 bg-black/30 p-4">
                        <div className="text-sm text-zinc-400">Phoenix · Electrical</div>
                        <div className="mt-2 text-lg font-bold">
                            Can normal + emergency share a box with divider?
                        </div>
                        <p className="mt-3 text-sm leading-6 text-zinc-300">
                            Verified AHJ: Allowed only where separation rules are met and the
                            installation matches the applicable code requirements.
                        </p>
                        <button className="mt-4 rounded-full bg-slate-800 px-4 py-2 text-sm font-bold hover:bg-slate-700">
                            Open thread
                        </button>
                    </div>
                </Panel>

                <Panel title="🔥 Crew wars">
                    <div className="space-y-3">
                        <CrewLine crew="Pipe Savages" points="2,480" />
                        <CrewLine crew="Mud Bosses" points="2,210" />
                        <CrewLine crew="Steel Psychos" points="1,940" />
                    </div>
                </Panel>
            </aside>
        </div>
    );
}
function CrewLine({ crew, points }: { crew: string; points: string }) {
    return (
        <div className="flex items-center justify-between rounded-2xl border border-zinc-800 bg-black/30 p-4">
            <div className="font-bold">{crew}</div>
            <div className="text-yellow-400">{points}</div>
        </div>
    );
}
function AlertLine({ text }: { text: string }) {
    return (
        <div className="rounded-2xl border border-zinc-800 bg-black/30 p-4 text-sm text-zinc-300">
            {text}
        </div>
    );
}
