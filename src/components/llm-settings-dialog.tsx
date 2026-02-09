'use client';

import { useState } from 'react';
import { Cog } from 'lucide-react';
import { useSettingsContext, LlmSettings } from '@/context/settings-context';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Slider } from '@/components/ui/slider';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';

export function LlmSettingsDialog() {
  const { settings, setSettings } = useSettingsContext();
  const [localSettings, setLocalSettings] = useState<LlmSettings>(settings);
  const [isOpen, setIsOpen] = useState(false);
  const { toast } = useToast();

  const handleSave = () => {
    setSettings(localSettings);
    toast({ title: 'Settings Saved', description: 'LLM settings have been updated.' });
    setIsOpen(false);
  };

  const handleOpenChange = (open: boolean) => {
    if (open) {
      setLocalSettings(settings); // Reset local state to global state when opening
    }
    setIsOpen(open);
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button variant="ghost" size="icon">
          <Cog className="h-5 w-5" />
          <span className="sr-only">LLM Settings</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px] bg-background border-primary/50 text-foreground">
        <DialogHeader>
          <DialogTitle className="font-headline text-2xl text-primary">LLM Configuration</DialogTitle>
          <DialogDescription className="text-muted-foreground">
            Adjust the parameters for the language model.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-6 py-4 font-code">
          <div className="space-y-2">
            <Label htmlFor="model">Model</Label>
            <Select
              value={localSettings.model}
              onValueChange={(value) => setLocalSettings(s => ({ ...s, model: value }))}
            >
              <SelectTrigger id="model" className="w-full">
                <SelectValue placeholder="Select LLM Model" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="gemini-2.5-flash">Gemini 2.5 Flash</SelectItem>
                <SelectItem value="llama-3" disabled>Llama 3 (local)</SelectItem>
                <SelectItem value="mistral-7b" disabled>Mistral 7B (local)</SelectItem>
              </SelectContent>
            </Select>
            <p className="text-xs text-muted-foreground">Select the generative model to use.</p>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="api-key">API Key (Optional)</Label>
            <Input 
              id="api-key" 
              type="password"
              placeholder="••••••••••••••••••••"
              value={localSettings.apiKey}
              onChange={(e) => setLocalSettings(s => ({ ...s, apiKey: e.target.value }))}
            />
            <p className="text-xs text-muted-foreground">For local development, use the .env file. This setting is for deployed environments.</p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="api-url">API URL (Optional)</Label>
            <Input 
              id="api-url" 
              type="url"
              placeholder="http://localhost:8080/v1"
              value={localSettings.apiUrl}
              onChange={(e) => setLocalSettings(s => ({ ...s, apiUrl: e.target.value }))}
            />
            <p className="text-xs text-muted-foreground">Provide a URL for a local or custom-hosted model API.</p>
          </div>
          
          <div className="space-y-2">
            <div className="flex justify-between">
              <Label htmlFor="temperature">Temperature</Label>
              <span>{localSettings.temperature.toFixed(2)}</span>
            </div>
            <Slider
              id="temperature"
              min={0}
              max={1}
              step={0.01}
              value={[localSettings.temperature]}
              onValueChange={([value]) => setLocalSettings(s => ({ ...s, temperature: value }))}
            />
             <p className="text-xs text-muted-foreground">Controls randomness. Lower values make the model more deterministic.</p>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between">
              <Label htmlFor="top-p">Top P</Label>
              <span>{localSettings.topP.toFixed(2)}</span>
            </div>
            <Slider
              id="top-p"
              min={0}
              max={1}
              step={0.01}
              value={[localSettings.topP]}
              onValueChange={([value]) => setLocalSettings(s => ({ ...s, topP: value }))}
            />
            <p className="text-xs text-muted-foreground">Nucleus sampling. The model considers tokens with a cumulative probability of top_p.</p>
          </div>
          
           <div className="space-y-2">
            <div className="flex justify-between">
              <Label htmlFor="top-k">Top K</Label>
              <span>{localSettings.topK}</span>
            </div>
            <Slider
              id="top-k"
              min={1}
              max={100}
              step={1}
              value={[localSettings.topK]}
              onValueChange={([value]) => setLocalSettings(s => ({ ...s, topK: value }))}
            />
            <p className="text-xs text-muted-foreground">The model considers the top_k most likely tokens.</p>
          </div>
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Cancel</Button>
          </DialogClose>
          <Button onClick={handleSave}>Save Settings</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
