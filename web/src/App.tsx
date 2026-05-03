import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

const API = 'http://localhost:3333/products'

function App() {
  const [count, setCount] = useState(0)

  const [produtos,setprodutos] = useState([])

  async function loadProducts(){
    const response  = await fetch(`${API}`)
    const data = await response.json()
    setprodutos(data)
    console.log(data)
  }

  useEffect(() => {
    loadProducts()
  }, [])



  return (
    <>
    <section>
      <div>
        <h1>My Products</h1>
        <ul>
          {produtos.map((product: any) => (
            <li key={product.id}> {product.name} - {product.description} - {product.stock_quantity} - {product.price} - {product.created_at}</li>
          ))}
        </ul>
      </div>
    </section>
    </>
  )
}

export default App
