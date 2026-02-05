'use client';

import { createContext, useContext, useState, ReactNode } from 'react';
import { characters as initialCharacters, Character } from '@/lib/characters';

interface CharacterContextType {
  characters: Character[];
  getCharacter: (id: string) => Character | undefined;
  addCharacter: (character: Omit<Character, 'id' | 'postHistory'>) => void;
  updateCharacter: (character: Character) => void;
}

const CharacterContext = createContext<CharacterContextType | undefined>(undefined);

export function CharacterProvider({ children }: { children: ReactNode }) {
  const [characters, setCharacters] = useState<Character[]>(initialCharacters);

  const getCharacter = (id: string) => {
    return characters.find((c) => c.id === id);
  };

  const addCharacter = (characterData: Omit<Character, 'id' | 'postHistory'>) => {
    const newCharacter: Character = {
      ...characterData,
      id: characterData.name.toLowerCase().replace(/\s+/g, '-'),
      postHistory: [],
    };
    setCharacters((prev) => [...prev, newCharacter]);
  };

  const updateCharacter = (updatedCharacter: Character) => {
    setCharacters((prev) =>
      prev.map((c) => (c.id === updatedCharacter.id ? updatedCharacter : c))
    );
  };

  return (
    <CharacterContext.Provider value={{ characters, getCharacter, addCharacter, updateCharacter }}>
      {children}
    </CharacterContext.Provider>
  );
}

export function useCharacterContext() {
  const context = useContext(CharacterContext);
  if (context === undefined) {
    throw new Error('useCharacterContext must be used within a CharacterProvider');
  }
  return context;
}
