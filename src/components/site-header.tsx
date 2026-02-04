import Link from "next/link";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { BrainCircuit } from "lucide-react";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 max-w-screen-2xl items-center">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <BrainCircuit className="h-6 w-6 text-primary" />
          <span className="font-bold font-headline text-2xl sm:inline-block">
            PersonaVerse
          </span>
        </Link>
        <div className="flex flex-1 items-center justify-end space-x-4">
          <nav className="flex items-center space-x-4">
             <div className="w-[200px]">
                <Select defaultValue="gemini-2.5-flash">
                  <SelectTrigger>
                    <SelectValue placeholder="Select LLM Model" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="gemini-2.5-flash">Gemini 2.5 Flash</SelectItem>
                    <SelectItem value="llama-3" disabled>Llama 3 (local)</SelectItem>
                    <SelectItem value="mistral-7b" disabled>Mistral 7B (local)</SelectItem>
                  </SelectContent>
                </Select>
             </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
