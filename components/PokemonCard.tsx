type Props = {
    id: number;
    name: string;
};

export default function PokemonCard({ id, name }: Props) {
    const image = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;

    return (
        <div className="flex flex-col items-center rounded-xl bg-white p-4 shadow transition hover:scale-105 hover:shadow-lg">
            <img src={image} alt={name} className="h-24 w-24" />
            <p className="text-sm text-slate-400">#{id}</p>
            <p className="font-semibold capitalize">{name}</p>
        </div>
    );
}
