import { useState } from 'react'
import useCoffee from '../hooks/useCoffee'

function AdminPortal() {
  const { addCoffee } = useCoffee()
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    origin: '',
    price: ''
  })
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!formData.name || !formData.description || !formData.origin || !formData.price) {
      setError('All fields are required')
      return
    }
    addCoffee({
      name: formData.name,
      description: formData.description,
      origin: formData.origin,
      price: parseFloat(formData.price)
    })
    setSuccess('Coffee added successfully!')
    setError('')
    setFormData({ name: '', description: '', origin: '', price: '' })
  }

  return (
    <div className="admin-portal">
      <h2>Admin Portal</h2>
      <form onSubmit={handleSubmit} className="admin-form">
        <label>Coffee Name</label>
        <input
          type="text"
          name="name"
          placeholder="Type here"
          value={formData.name}
          onChange={handleChange}
        />

        <label>Description</label>
        <input
          type="text"
          name="description"
          placeholder="Type here"
          value={formData.description}
          onChange={handleChange}
        />

        <label>Origin</label>
        <input
          type="text"
          name="origin"
          placeholder="Type here"
          value={formData.origin}
          onChange={handleChange}
        />

        <label>Price</label>
        <input
          type="number"
          name="price"
          placeholder="Type here"
          value={formData.price}
          onChange={handleChange}
        />

        {error && <p className="error">{error}</p>}
        {success && <p className="success">{success}</p>}

        <button type="submit">Submit</button>
      </form>
    </div>
  )
}

export default AdminPortal