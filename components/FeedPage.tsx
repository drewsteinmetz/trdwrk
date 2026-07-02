import RightSidebar from "./shared/RightSidebar";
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

            <RightSidebar />
        </div>
    );
}


