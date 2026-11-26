import { z } from "zod";

export const createBookSchema = z.strictObject({
  title: z.string().trim().min(1),
  author: z.string().trim().min(1),
  genre: z.string().trim().min(1),
  available: z.boolean(),
});

export const updateBookSchema = createBookSchema.partial().refine(
  (book) => Object.keys(book).length > 0,
  { message: "Provide at least one field to update." },
);

export type Book = z.infer<typeof createBookSchema> & { id: string };