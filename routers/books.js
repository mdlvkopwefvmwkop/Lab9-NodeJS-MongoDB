const express = require('express')
const router = express.Router()
const Book = require('../models/books.js')

router.get('/', async (req, res) => {
    const books = await Book.find()
    res.json(books)
})

router.post('/', async (req, res) => {
    const book = new Book(req.body)
    await book.save()
    res.status(201).json(book)
})

module.exports = router