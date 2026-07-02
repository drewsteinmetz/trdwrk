import Panel from "./Panel";
import LeaderboardRow from "./LeaderboardRow";

export default function RightSidebar() {
    return (
        <aside className="space-y-6">
            <Panel title="🏆 Weekly leaderboard">
                <LeaderboardRow place="#1" user="@PipeSavage" score="97" note="Electrical" />
                <LeaderboardRow place="#2" user="@MudBoss" score="95" note="Concrete" />
                <LeaderboardRow place="#3" user="@TorchGod" score="93" note="Welding" />
                <LeaderboardRow place="#4" user="@StudStacker" score="91" note="Framing" />
            </Panel>

            <Panel title="⚡ Daily return triggers">
                <div className="rounded-2xl border border-zinc-800 bg-black/30 p-4 text-sm text-white">
                    You moved up 12 spots this week.
                </div>
                <div className="rounded-2xl border border-zinc-800 bg-black/30 p-4 text-sm text-white">
                    Your install was saved by 38 people.
                </div>
                <div className="rounded-2xl border border-zinc-800 bg-black/30 p-4 text-sm text-white">
                    Three contractors viewed your profile.
                </div>
            </Panel>
        </aside>
    );
}