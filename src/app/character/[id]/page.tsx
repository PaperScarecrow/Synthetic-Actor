'use client';

import { notFound } from "next/navigation";
import { useCharacterContext } from "@/context/character-context";
import { CharacterProfile } from "@/components/character-profile";

interface CharacterPageProps {
  params: {
    id: string;
  };
}

export default function CharacterPage({ params }: CharacterPageProps) {
  const { getCharacter } = useCharacterContext();
  const character = getCharacter(params.id);

  if (!character) {
    notFound();
  }

  return (
    <div className="container max-w-screen-2xl py-8">
      <CharacterProfile character={character} />
    </div>
  );
}
