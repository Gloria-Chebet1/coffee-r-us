import { useState } from 'react'
import useCoffee from '../hooks/useCoffee'
import CoffeeCard from './CoffeeCard'

function Shop() {
  const { coffees, loading, error, updateCoffee, deleteCoffee } = useCoffee()
  const [search, setSearch] = useState('')

  const filteredCoffees = coffees.filter(coffee =>
    coffee.name.toLowerCase().includes(search.toLowerCase()) ||
    coffee.origin.toLowerCase().includes(search.toLowerCase())
  )

  if (loading) return <p>Loading...</p>
  if (error) return <p>Error loading coffees</p>

  return (
    <div className="shop">
      <input
        type="text"
        placeholder="Search..."
        value={search}
        onChange={e => setSearch(e.target.value)}
        className="search-bar"
      />
      <div className="coffee-grid">
        {filteredCoffees.map(coffee => (
          <CoffeeCard
            key={coffee.id}
            coffee={coffee}
            updateCoffee={updateCoffee}
            deleteCoffee={deleteCoffee}
          />
        ))}
      </div>
    </div>
  )
}

export default Shop