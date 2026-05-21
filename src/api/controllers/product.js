const Product = require('../models/product')
const products = require('../../../products.json')

const insertManyProducts = async (req, res) => {
  try {
    await Promise.all(
      products.map((product) =>
        Product.updateOne(
          { title: product.title },
          { $setOnInsert: product },
          { upsert: true }
        )
      )
    )
    res
      .status(201)
      .json(
        `Todos los productos han sido insertados correctamente. ${products.length}`
      )
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

const getProducts = async (req, res) => {
  try {
    const products = await product.find()
    res.status(200).json(products)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

const putProducts = async (req, res) => {
  try {
    const { id } = req.params
    const { title, img, price } = req.body
    const updatedProduct = await product.findByIdAndUpdate(
      id,
      { title, img, price },
      { new: true }
    )
    if (!updatedProduct) {
      return res.status(404).json({ message: 'Product not found' })
    }
    res.json(updatedProduct)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

const deleteProducts = async (req, res) => {
  try {
    const { id } = req.params
    const deletedProduct = await product.findByIdAndDelete(id)
    if (!deletedProduct) {
      return res.status(404).json({ message: 'Product not found' })
    }
    res.json({ message: 'Product deleted successfully' })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

module.exports = {
  insertManyProducts,
  getProducts,
  putProducts,
  deleteProducts
}
