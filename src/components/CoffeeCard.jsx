import { useState } from 'react'

function CoffeeCard({ coffee, updateCoffee, deleteCoffee }) {
  const [isEditing, setIsEditing] = useState(false)
  const [newPrice, setNewPrice] = useState(coffee.price)

  const handleUpdate = () => {
    updateCoffee(coffee.id, { price: parseFloat(newPrice) })
    setIsEditing(false)
  }

  return (
    <div className="coffee-card">
      <h3>{coffee.name}</h3>
      <p>{coffee.description}</p>
      <p>Origin: {coffee.origin}</p>

      {isEditing ? (
        <div>
          <input
            type="number"
            value={newPrice}
            onChange={e => setNewPrice(e.target.value)}
          />
          <button onClick={handleUpdate}>Save</button>
          <button onClick={() => setIsEditing(false)}>Cancel</button>
        </div>
      ) : (
        <div>
          <p>Price: ${coffee.price}</p>
          <button onClick={() => setIsEditing(true)}>Edit Price</button>
        </div>
      )}

      <button onClick={() => deleteCoffee(coffee.id)}>Delete</button>
    </div>
  )
}

export default CoffeeCard