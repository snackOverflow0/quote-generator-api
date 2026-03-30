import { Router } from "express";
import {
  getAllQuotes,
  getRandomQuote,
  addQuote,
  deleteQuote
} from "../controllers/quotes.controller.js"

const router = Router()

router.get("/", getAllQuotes)
router.get("/random", getRandomQuote)
router.post("/", addQuote)
router.delete("/:id", deleteQuote)

export default router