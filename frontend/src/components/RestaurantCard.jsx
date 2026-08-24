function RestaurantCard({ name, cuisine, rating, isOpen }) {
  return (
    <div style={{ border: '1px solid #ddd', padding: '10px', margin: '10px', width: '200px' }}>
      <h3>{name}</h3>
      <p>{cuisine}</p>
      <p>Rating: {rating}</p>
      <p style={{ color: isOpen ? 'green' : 'red' }}>
        {isOpen ? 'Open Now' : 'Closed'}
      </p>
      <button>Order</button>
    </div>
  )
}

export default RestaurantCard