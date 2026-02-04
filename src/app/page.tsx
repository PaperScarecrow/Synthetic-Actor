import { CharacterCard } from "@/components/character-card";
import { characters } from "@/lib/characters";

export default function Home() {
  return (
    <div className="container max-w-screen-2xl py-8">
      <div className="mb-8 text-center">
        <h1 className="text-4xl font-bold font-headline tracking-tight text-primary md:text-5xl">
          Choose Your Persona
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Select an AI character to interact with and manage.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {characters.map((character) => (
          <CharacterCard key={character.id} character={character} />
        ))}
      </div>
    </div>
  );
}
