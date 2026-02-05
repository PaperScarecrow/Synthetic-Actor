'use client';

import { notFound, useParams } from "next/navigation";
import { useCharacterContext } from "@/context/character-context";
import { CharacterProfile } from "@/components/character-profile";

export default function CharacterPage() {
  const params = useParams<{ id: string }>();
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
