
import { Router } from "express";
import {
  getBook,
  getBooks,
  patchBook,
  postBook,
  removeBook,
} from "../controllers/books.controller.js";

export const booksRouter = Router();

booksRouter.post("/", postBook);
booksRouter.get("/", getBooks);
booksRouter.get("/:id", getBook);
booksRouter.patch("/:id", patchBook);
booksRouter.delete("/:id", removeBook);

