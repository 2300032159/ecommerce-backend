import products from './products'
import { useState } from 'react'

function App() {
  const [category, setCategory] = useState('all')
  const categories = ['all', ...new Set(products.map(p => p.category))]

  const filtered = category === 'all' ? products : products.filter(p => p.category === category)

  return (
    <div>
      <header className="header">
        <h1>Electronics Store</h1>
      </header>

      <nav className="category-nav">
        {categories.map(cat => (
          <button key={cat} onClick={() => setCategory(cat)}>{cat}</button>
        ))}
      </nav>

      <div className="product-grid">
        {filtered.map(product => (
          <div className="product-card" key={product.id}>
            <img src={product.image} alt={product.name} />
            <h3>{product.name}</h3>
            <p>₹{product.price}</p>
            <button>Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default App
