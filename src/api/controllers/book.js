const book = require('../models/book')
const books = require('../../../books.json')

const insertManyBooks = async (req, res) => {
  try {
    await book.insertMany(books)
    res.status(201).json('Todos los libros han sido insertados correctamente')
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

const getBooks = async (req, res) => {
  try {
    const books = await book.find()
    res.status(200).json(books)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

const putBooks = async (req, res) => {
  try {
    const { id } = req.params
    const { title, img, price } = req.body
    const updatedBook = await book.findByIdAndUpdate(
      id,
      { title, img, price },
      { new: true }
    )
    if (!updatedBook) {
      return res.status(404).json({ message: 'Book not found' })
    }
    res.json(updatedBook)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

const deleteBooks = async (req, res) => {
  try {
    const { id } = req.params
    const deletedBook = await book.findByIdAndDelete(id)
    if (!deletedBook) {
      return res.status(404).json({ message: 'Book not found' })
    }
    res.json({ message: 'Book deleted successfully' })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

module.exports = { insertManyBooks, getBooks, putBooks, deleteBooks }
