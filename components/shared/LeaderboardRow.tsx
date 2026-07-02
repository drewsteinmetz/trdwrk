type LeaderboardRowProps = {
    place: string;
    user: string;
    score: string;
    note: string;
};

export default function LeaderboardRow({
    place,
    user,
    score,
    note,
}: LeaderboardRowProps) {
    return (
        <div className="flex items-center justify-between rounded-2xl border border-zinc-800 bg-black/30 p-4">
            <div>
                <div className="text-sm text-zinc-500">{place}</div>
                <div className="text-lg font-bold">{user}</div>
                <div className="text-sm text-zinc-400">{note}</div>
            </div>
            <div className="text-2xl font-black text-emerald-400">{score}</div>
        </div>
    );
}