type HeaderProps = {
    title: string;
    subtitle: string;
};

export default function Header({ title, subtitle }: HeaderProps) {
    return (
        <div className="mb-4 flex items-center justify-between">
            <div>
                <h3 className="text-xl font-black">{title}</h3>
                <div className="text-sm text-zinc-500">{subtitle}</div>
            </div>
        </div>
    );
}