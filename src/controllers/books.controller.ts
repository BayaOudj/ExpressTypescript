import type { RequestHandler } from "express";
import { createBookSchema, updateBookSchema } from "../models/book.js";
import {
  createBook,
  deleteBook,
  findBook,
  listBooks,
  updateBook,
} from "../services/books.service.js";

export const postBook: RequestHandler = (req, res) => {
  const result = createBookSchema.safeParse(req.body);

  if (!result.success) {
    res.status(400).json({
      error: "Invalid book",
      issues: result.error.issues,
    });
    return;
  }

  res.status(201).json(createBook(result.data));
};

export const getBooks: RequestHandler = (_req, res) => {
  res.status(200).json(listBooks());
};

export const getBook: RequestHandler<{ id: string }> = (req, res) => {
  const book = findBook(req.params.id);

  if (!book) {
    res.status(404).json({ error: "Book not found" });
    return;
  }

  res.status(200).json(book);
};

export const patchBook: RequestHandler<{ id: string }> = (req, res) => {
  const result = updateBookSchema.safeParse(req.body);

  if (!result.success) {
    res.status(400).json({
      error: "Invalid book",
      issues: result.error.issues,
    });
    return;
  }

  const book = updateBook(req.params.id, result.data);

  if (!book) {
    res.status(404).json({ error: "Book not found" });
    return;
  }

  res.status(200).json(book);
};

export const removeBook: RequestHandler<{ id: string }> = (req, res) => {
  if (!deleteBook(req.params.id)) {
    res.status(404).json({ error: "Book not found" });
    return;
  }

  res.status(204).end();
};
