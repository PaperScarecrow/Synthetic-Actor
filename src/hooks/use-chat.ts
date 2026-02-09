"use client";

import { useState } from "react";
import { characterInteraction } from "@/ai/flows/character-interaction";
import type { Character } from "@/lib/characters";
import { useSettingsContext } from "@/context/settings-context";

export interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
}

export function useChat(character: Character) {
  const { settings } = useSettingsContext();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInput(e.target.value);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
    };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const response = await characterInteraction({
        characterName: character.name,
        userInput: input,
        characterSystemPrompt: character.systemPrompt,
        coreInterests: character.coreInterests,
        model: settings.model,
        temperature: settings.temperature,
        topP: settings.topP,
        topK: settings.topK,
      });

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: response.response,
      };
      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      console.error("Error interacting with character:", error);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: "Sorry, I encountered an error. Please try again.",
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return {
    messages,
    input,
    handleInputChange,
    handleSubmit,
    isLoading,
  };
}
