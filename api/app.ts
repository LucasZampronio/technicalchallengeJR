import express from 'express'
import { PrismaClient } from "./generated/prisma"
import cors from 'cors'

const prisma = new PrismaClient()
const app = express()
const port = 3333


app.use(express.json())
app.use(cors())

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/products', async (req, res) => {
  const products = await prisma.product.findMany()
  res.status(200).json(products)
})

app.post('/products', async (req, res) => {

  const {name,description,price,stock_quantity} = req.body
  const newProduct = await prisma.product.create({
    data: {
      name,
      description,
      price,
      stock_quantity
    }
  })
  res.status(201).json(newProduct)
})

app.delete('/products/:id', async (req,res) => {

  const {id} = req.params

  const deleteProduct = await prisma.product.delete({
    where: {
      id
    }
  
  })
  res.status(200).json(deleteProduct)
})

app.put(`/products/:id`, async (req, res) => {

  const {id} = req.params
  const {name,description,price,stock_quantity} = req.body
  const updateProduct = await prisma.product.update({
    

    where: {
      id
    },
    data: {
      id,
      name,
      description,
      price,
      stock_quantity
    }
  })
  res.status(200).json(updateProduct)
})


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})

