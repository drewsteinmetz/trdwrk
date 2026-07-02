import LatestFromFieldSection from "./shared/LatestFromFieldSection";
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
                <LatestFromFieldSection />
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
