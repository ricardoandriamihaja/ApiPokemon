"use client";

import { useState, useEffect } from "react";
import PokemonCard from "@/components/PokemonCard";
import SearchBar from "@/components/SearchBar";

type Pokemon = {
    id: number;
    name: string;
};

export default function Home() {
    const [pokemons, setPokemons] = useState<Pokemon[]>([]);
    const [search, setSearch] = useState("");

    useEffect(() => {
        const chargerPokemons = async () => {
            try {
                const res = await fetch("https://pokeapi.co/api/v2/pokemon?limit=50");
                const data: { results: { name: string }[] } = await res.json();

                const liste: Pokemon[] = [];

                for (let i = 0; i < data.results.length; i++) {
                    liste.push({ id: i + 1, name: data.results[i].name });
                }

                setPokemons(liste);
            } catch (error) {
                console.error("Erreur de chargement", error);
            }
        };

        chargerPokemons();
    }, []);

    const results: Pokemon[] = [];

    for (let i = 0; i < pokemons.length; i++) {
        const p = pokemons[i];

        if (p.name.includes(search.toLowerCase()) || String(p.id) === search) {
            results.push(p);
        }
    }

    const cartes = [];

    for (const p of results) {
        cartes.push(<PokemonCard key={p.id} id={p.id} name={p.name} />);
    }

    return (
        <main className="min-h-screen bg-slate-100 p-8 text-slate-800">
            <h1 className="mb-6 text-center text-4xl font-bold text-red-500">
                Pokédex
            </h1>

            <SearchBar value={search} onChange={setSearch} />

            <div className="mx-auto grid max-w-5xl grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
                {cartes}
            </div>
        </main>
    );
}
