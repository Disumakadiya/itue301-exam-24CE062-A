import { useState, useEffect } from 'react'
import RestaurantCard from '../components/RestaurantCard'

function RestaurantsPage() {
  const [restaurants, setRestaurants] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')

  useEffect(() => {
    fetch('/api/v1/restaurants')
      .then(res => {
        if (!res.ok) throw new Error('Network response was not ok')
        return res.json()
      })
      .then(data => {
        setRestaurants(data)
        setLoading(false)
      })
      .catch(err => {
        setError(err.message)
        setLoading(false)
      })
  }, [])

  const filteredRestaurants = restaurants.filter(r =>
    r.name.toLowerCase().includes(search.toLowerCase()) ||
    r.cuisine.toLowerCase().includes(search.toLowerCase())
  )

  if (loading) return <div>Loading restaurants...</div>
  if (error) return <div>Error: {error}</div>

  return (
    <div>
      <h2>Restaurants</h2>
      <input
        type="text"
        placeholder="Search restaurant or cuisine..."
        value={search}
        onChange={e => setSearch(e.target.value)}
      />
      <div style={{ display: 'grid', gap: '10px' }}>
        {filteredRestaurants.map(r => (
          <RestaurantCard
            key={r._id || r.name}
            name={r.name}
            cuisine={r.cuisine}
            rating={r.rating}
            isOpen={r.isOpen}
          />
        ))}
      </div>
    </div>
  )
}

export default RestaurantsPage