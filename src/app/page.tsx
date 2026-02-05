"use client";

import { CharacterCard } from "@/components/character-card";
import { useCharacterContext } from "@/context/character-context";

export default function Home() {
  const { characters } = useCharacterContext();

  return (
    <div className="container max-w-screen-2xl py-8">
      <div className="mb-8 text-center">
        <h1 className="text-4xl font-bold font-headline tracking-tight text-primary md:text-5xl">
          Choose Your Actor
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Select an AI character to interact with and manage.
        </p>
      </div>
      {characters.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {characters.map((character) => (
            <CharacterCard key={character.id} character={character} />
          ))}
        </div>
      ) : (
        <div className="text-center text-muted-foreground py-16">
            <h2 className="text-2xl font-semibold">No Actors Found</h2>
            <p className="mt-2">Create your first AI actor by clicking "Add Actor" in the header.</p>
        </div>
      )}
    </div>
  );
}
