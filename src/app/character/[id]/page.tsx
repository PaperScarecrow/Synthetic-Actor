import { notFound } from "next/navigation";
import { getCharacter } from "@/lib/characters";
import { CharacterProfile } from "@/components/character-profile";

interface CharacterPageProps {
  params: {
    id: string;
  };
}

export default function CharacterPage({ params }: CharacterPageProps) {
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
