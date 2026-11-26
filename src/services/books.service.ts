import { randomUUID } from "node:crypto";
import type { Book } from "../models/book.js";

const books: Book[] = [];
export function listBooks(): Book[] {
  return books;
}

export function findBook(id: string): Book | undefined {
  return books.find((book) => book.id === id);
}

export function updateBook(
  id: string,
  changes: Partial<Omit<Book, "id">>,
): Book | undefined {
  const book = findBook(id);

  if (!book) {
    return undefined;
  }

  Object.assign(book, changes);
  return book;
}

export function deleteBook(id: string): boolean {
  const index = books.findIndex((book) => book.id === id);

  if (index === -1) {
    return false;
  }

  books.splice(index, 1);
  return true;
}


export function createBook(input: Omit<Book, "id">): Book {
  const book = { ...input, id: randomUUID() };
  books.push(book);
  return book;
}