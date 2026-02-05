"use client";

import Link from "next/link";
import { useState } from 'react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { BrainCircuit, PlusCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { CharacterForm } from "./character-form";


export function SiteHeader() {
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 max-w-screen-2xl items-center">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <BrainCircuit className="h-6 w-6 text-primary" />
          <span className="font-bold font-headline text-2xl sm:inline-block">
            Actor-Action
          </span>
        </Link>
        <div className="flex flex-1 items-center justify-end space-x-4">
          <nav className="flex items-center space-x-4">
            <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
              <DialogTrigger asChild>
                <Button variant="ghost">
                  <PlusCircle className="h-5 w-5 mr-2" />
                  Add Actor
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[600px]">
                <DialogHeader>
                  <DialogTitle className="font-headline text-2xl">Add New Actor</DialogTitle>
                  <DialogDescription>
                    Create a new AI character to interact with.
                  </DialogDescription>
                </DialogHeader>
                <CharacterForm onFinished={() => setIsAddDialogOpen(false)} />
              </DialogContent>
            </Dialog>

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
