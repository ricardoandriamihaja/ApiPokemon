type Pokemon = {
  name: string;
  url: string;
};

type PokemonResponse = {
  results: Pokemon[];
};

export default async function Home() {
  const res = await fetch("https://pokeapi.co/api/v2/pokemon?limit=100");
  const data: PokemonResponse = await res.json();

  const liste = [];

  for (let i = 0; i < data.results.length; i++) {
    const id = i + 1;
    const nom = data.results[i].name;

    liste.push(
        <div key={id}>
          <img
              src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`}
              alt={nom}
              width={96}
              height={96}
          />
          <p>{nom}</p>
        </div>
    );
  }

  return (
      <main>
        <h1>100 Pokémon</h1>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
          {liste}
        </div>
      </main>
  );
}
