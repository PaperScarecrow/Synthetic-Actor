'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';

import { Character } from '@/lib/characters';
import { useCharacterContext } from '@/context/character-context';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters.'),
  age: z.coerce.number().int().positive('Age must be a positive number.'),
  imageUrl: z.string().url('Please enter a valid URL.'),
  imageHint: z.string().min(2, 'Image hint must be at least 2 characters.'),
  likes: z.string().min(1, 'Please enter at least one like.'),
  dislikes: z.string().min(1, 'Please enter at least one dislike.'),
  coreInterests: z.string().min(1, 'Please enter at least one core interest.'),
  systemPrompt: z.string().min(10, 'System prompt must be at least 10 characters.'),
  twitter: z.string().url().optional().or(z.literal('')),
  instagram: z.string().url().optional().or(z.literal('')),
  facebook: z.string().url().optional().or(z.literal('')),
  telegram: z.string().url().optional().or(z.literal('')),
});

interface CharacterFormProps {
  character?: Character;
  onFinished: () => void;
}

export function CharacterForm({ character, onFinished }: CharacterFormProps) {
  const { addCharacter, updateCharacter } = useCharacterContext();
  const { toast } = useToast();
  const isEditMode = !!character;

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: character?.name ?? '',
      age: character?.age ?? 0,
      imageUrl: character?.image.imageUrl ?? '',
      imageHint: character?.image.imageHint ?? '',
      likes: character?.likes.join(', ') ?? '',
      dislikes: character?.dislikes.join(', ') ?? '',
      coreInterests: character?.coreInterests.join(', ') ?? '',
      systemPrompt: character?.systemPrompt ?? '',
      twitter: character?.socials.twitter ?? '',
      instagram: character?.socials.instagram ?? '',
      facebook: character?.socials.facebook ?? '',
      telegram: character?.socials.telegram ?? '',
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    const characterData = {
        name: values.name,
        age: values.age,
        image: { 
            id: character?.image.id ?? values.name.toLowerCase(),
            description: `Profile picture for a character named ${values.name}`,
            imageUrl: values.imageUrl,
            imageHint: values.imageHint,
        },
        likes: values.likes.split(',').map(s => s.trim()),
        dislikes: values.dislikes.split(',').map(s => s.trim()),
        coreInterests: values.coreInterests.split(',').map(s => s.trim()),
        systemPrompt: values.systemPrompt,
        socials: {
            twitter: values.twitter,
            instagram: values.instagram,
            facebook: values.facebook,
            telegram: values.telegram,
        },
    };

    if (isEditMode) {
      updateCharacter({ ...characterData, id: character.id, postHistory: character.postHistory });
      toast({ title: 'Character updated!', description: `${character.name} has been updated.` });
    } else {
      addCharacter(characterData);
      toast({ title: 'Character added!', description: `${values.name} has been added.` });
    }
    onFinished();
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 max-h-[80vh] overflow-y-auto p-1 pr-4">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Name</FormLabel>
              <FormControl>
                <Input placeholder="Alex Morgan" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="age"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Age</FormLabel>
              <FormControl>
                <Input type="number" placeholder="28" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
         <FormField
          control={form.control}
          name="imageUrl"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Image URL</FormLabel>
              <FormControl>
                <Input placeholder="https://images.unsplash.com/..." {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
         <FormField
          control={form.control}
          name="imageHint"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Image Hint</FormLabel>
              <FormControl>
                <Input placeholder="woman portrait" {...field} />
              </FormControl>
               <FormDescription>
                One or two keywords for AI to find a similar image.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="likes"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Likes</FormLabel>
              <FormControl>
                <Input placeholder="Espresso, Indie rock" {...field} />
              </FormControl>
              <FormDescription>Comma-separated list.</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="dislikes"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Dislikes</FormLabel>
              <FormControl>
                <Input placeholder="Small talk, Crowds" {...field} />
              </FormControl>
               <FormDescription>Comma-separated list.</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="coreInterests"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Core Interests</FormLabel>
              <FormControl>
                <Input placeholder="Digital privacy, Media criticism" {...field} />
              </FormControl>
               <FormDescription>Comma-separated list of prime passions.</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="systemPrompt"
          render={({ field }) => (
            <FormItem>
              <FormLabel>System Prompt</FormLabel>
              <FormControl>
                <Textarea placeholder="You are Alex, a sharp-witted journalist..." {...field} className="min-h-[100px]" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
         <h3 className="text-lg font-medium pt-4">Socials (Optional)</h3>
         <FormField
          control={form.control}
          name="twitter"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Twitter URL</FormLabel>
              <FormControl>
                <Input placeholder="https://twitter.com/..." {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="instagram"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Instagram URL</FormLabel>
              <FormControl>
                <Input placeholder="https://instagram.com/..." {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="facebook"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Facebook URL</FormLabel>
              <FormControl>
                <Input placeholder="https://facebook.com/..." {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="telegram"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Telegram URL</FormLabel>
              <FormControl>
                <Input placeholder="https://t.me/..." {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit">{isEditMode ? 'Save Changes' : 'Add Character'}</Button>
      </form>
    </Form>
  );
}
