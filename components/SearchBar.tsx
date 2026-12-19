type Props = {
    value: string;
    onChange: (value: string) => void;
};

export default function SearchBar({ value, onChange }: Props) {
    return (
        <input
            placeholder="Search"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="mx-auto mb-8 block w-full max-w-md rounded-full border border-slate-300 bg-white px-5 py-3 outline-none focus:border-red-400"
        />
    );
}
