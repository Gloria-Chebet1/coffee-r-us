import { useState, useEffect } from 'react'

function useCoffee() {
  const [coffees, setCoffees] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch('http://localhost:3001/coffee')
      .then(res => res.json())
      .then(data => {
        setCoffees(data)
        setLoading(false)
      })
      .catch(err => {
        setError(err)
        setLoading(false)
      })
  }, [])

  const addCoffee = (newCoffee) => {
    fetch('http://localhost:3001/coffee', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newCoffee)
    })
      .then(res => res.json())
      .then(data => setCoffees([...coffees, data]))
  }

  const updateCoffee = (id, updatedCoffee) => {
    fetch(`http://localhost:3001/coffee/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updatedCoffee)
    })
      .then(res => res.json())
      .then(data => setCoffees(coffees.map(c => c.id === id ? data : c)))
  }

  const deleteCoffee = (id) => {
    fetch(`http://localhost:3001/coffee/${id}`, {
      method: 'DELETE'
    })
      .then(() => setCoffees(coffees.filter(c => c.id !== id)))
  }

  return { coffees, loading, error, addCoffee, updateCoffee, deleteCoffee }
}

export default useCoffee