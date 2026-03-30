import { quotes } from "../data/quotes.js";

// GET ALL QUOTES
export const getAllQuotes = (req, res) => {
  const { category } = req.query

  if(category){
    const filtered = quotes.filter(q => q.category.toLowerCase() === category.toLowerCase())
    return res.json(filtered)
  }

  res.json(quotes)
}

// GET RANDOM QUOTE
export const getRandomQuote = (req, res) => {
  const randomIndex = Math.floor(Math.random() * quotes.length)
  res.json(quotes[randomIndex])
}

// POST add new quote
export const addQuote = (req, res) => {
  const { text, category } = req.body

  if(!text || !category){
    return res.status(400).json({ message: "Text and category required" })
  }

  const newQuote = {
    id: quotes.length + 1,
    text,
    category
  }

  quotes.push(newQuote)
  res.status(201).json(newQuote)
}

// DELETE quote
export const deleteQuote = (req, res) => {
  const id = parseInt(req.params.id)

  const index = quotes.findIndex(q => q.id === id)

  if(index === -1){
    return res.status(404).json({ message: "Quote not found" })
  }

  const deleted = quotes.splice(index, 1)
  res.json(deleted[0])
}