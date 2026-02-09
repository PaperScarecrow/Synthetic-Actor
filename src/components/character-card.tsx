import type { Character } from "@/lib/characters";
import Link from "next/link";
import Image from "next/image";
import {
  Card,
  CardContent,
  CardHeader,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface CharacterCardProps {
  character: Character;
}

export function CharacterCard({ character }: CharacterCardProps) {
  return (
    <Link href={`/character/${character.id}`} className="group block">
      <Card className="h-full transform overflow-hidden rounded-lg bg-card shadow-md transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-xl border-2 border-accent/30 hover:border-accent">
        <CardHeader className="p-0">
          <div className="relative h-64 w-full">
            <Image
              src={character.image.imageUrl}
              alt={`Profile of ${character.name}`}
              fill
              className="object-cover"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              data-ai-hint={character.image.imageHint}
            />
             <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          </div>
        </CardHeader>
        <CardContent className="absolute bottom-0 w-full p-4">
            <h2 className="text-2xl font-bold font-headline text-accent" style={{ textShadow: '0 0 5px black' }}>
              {character.name}
            </h2>
             <p className="text-sm text-card-foreground/80">
              {character.likes[0]} &bull; {character.likes[1]}
            </p>
        </CardContent>
      </Card>
    </Link>
  );
}
