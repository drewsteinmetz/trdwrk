import Image from "next/image";
import metallic from "../b6a458f3-100d-4a1b-8599-3c438e7b98f0.png";
export type Tab = "feed" | "compete" | "post" | "ahj" | "profile" | "toolbox" | "jobs" | "notifications" | "admin";

type HeaderProps = {
    activeTab: Tab;
    setActiveTab: (tab: Tab) => void;
    admin?: boolean;
};

export default function Header({ activeTab, setActiveTab, admin }: HeaderProps) {
    const tabs: { key: Tab; label: string }[] = [
        { key: "feed", label: "FEED" },
        { key: "compete", label: "COMPETE" },
        { key: "post", label: "POST" },
        { key: "ahj", label: "AHJ" },
        { key: "profile", label: "PROFILE" },
        { key: "toolbox", label: "TOOLBOX" },
        { key: "jobs", label: "JOBS" },
        { key: "notifications", label: "ALERTS" },
        ...(admin ? [{ key: "admin" as const, label: "ADMIN" }] : []),
    ];

    return (
        <header className="mb-6 flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
            <div className="flex items-center gap-4"><div className="relative h-16 w-20 shrink-0 overflow-hidden bg-black"><Image src={metallic} alt="Metallic TW emblem" className="absolute max-w-none" style={{width:350,height:525,left:-34,top:-202}} /></div><div>
                <h1 className="text-3xl font-black tracking-tight text-amber-100 md:text-4xl">
                    TRDWRKS
                </h1>
                <p className="mt-1 text-sm uppercase tracking-[0.25em] text-zinc-300">
                    Built right. Built strong. No compromise.
                </p>
                <p className="mt-2 text-xs font-bold tracking-widest text-amber-500">EST. 2026 / ALL TRADES. ONE STANDARD.</p>
            </div></div>

            <div className="flex flex-wrap gap-3">
                {tabs.map((item) => (
                    <button
                        key={item.key}
                        onClick={() => setActiveTab(item.key)}
                        className={`rounded-md px-4 py-3 text-sm font-bold transition ${activeTab === item.key
                                ? "bg-orange-500 text-black"
                                : "bg-zinc-900 text-amber-100 hover:bg-zinc-800"
                            }`}
                    >
                        {item.label}
                    </button>
                ))}
            </div>
        </header>
    );
}
