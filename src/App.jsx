import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [products, setProducts] = useState([])
  const [filteredProducts, setFilteredProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('all')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then(res => res.json())
      .then(data => {
        setProducts(data)
        setFilteredProducts(data)
        setCategories(['all', ...Array.from(new Set(data.map(p => p.category)))])
        setLoading(false)
      })
  }, [])

  useEffect(() => {
    const filtered = products.filter(p => {
      const matchesSearch = p.title.toLowerCase().includes(search.toLowerCase())
      const matchesCategory = category === 'all' || p.category === category
      return matchesSearch && matchesCategory
    })
    setFilteredProducts(filtered)
  }, [search, category, products])

  return (
    <div className="app">
      <header>
        <h1>Products</h1>
        <div className="filters">
          <input
            type="search"
            placeholder="Search products..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          <select value={category} onChange={e => setCategory(e.target.value)}>
            {categories.map(cat => (
              <option key={cat} value={cat}>
                {cat === 'all' ? 'All Categories' : cat}
              </option>
            ))}
          </select>
        </div>
      </header>

      {loading ? (
        <p className="loading">Loading...</p>
      ) : (
        <div className="grid">
          {filteredProducts.map(product => (
            <article key={product.id} className="card">
              <img src={product.image} alt={product.title} />
              <div className="card-body">
                <h3>{product.title}</h3>
                <p className="price">${product.price}</p>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  )
}

export default App