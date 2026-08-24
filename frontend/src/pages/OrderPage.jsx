import { useState, useEffect, useNavigate } from 'react'
import { useAuth } from '../context/AuthContext'

function OrderPage() {
  const navigate = useNavigate()
  const { customer, token } = useAuth()
  const [selectedRestaurant, setSelectedRestaurant] = useState('')
  const [itemName, setItemName] = useState('')
  const [quantity, setQuantity] = useState(1)
  const [deliveryAddress, setDeliveryAddress] = useState('')

  if (!customer || !token) {
    navigate('/', { replace: true })
  }

  const placeOrder = () => {
    const orderData = {
      selectedRestaurant,
      itemName,
      quantity,
      deliveryAddress
    }

    fetch('/api/v1/orders', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify(orderData)
    })
      .then(res => {
        if (res.ok) {
          alert('Order placed successfully!')
          setItemName('')
          setQuantity(1)
          setDeliveryAddress('')
        } else {
          res.json().then(err => alert(err.message))
        }
      })
      .catch(err => alert(err.message))
  }

  return (
    <div>
      <h2>Place Order</h2>
      {customer ? (
        <div>
          <p>Customer: {customer.name}</p>
          <p>Selected Restaurant: {selectedRestaurant}</p>
          <select
            value={selectedRestaurant}
            onChange={e => setSelectedRestaurant(e.target.value)}
          >
            <option value="">Select a restaurant</option>
            <option value="Pizza Place">Pizza Place</option>
            <option value="Burger Joint">Burger Joint</option>
            <option value="Sushi Palace">Sushi Palace</option>
          </select>

          <p>Item Name: <input value={itemName} onChange={e => setItemName(e.target.value)} /></p>
          <p>Quantity: <input type="number" value={quantity} onChange={e => setQuantity(e.target.value)} min="1" /></p>
          <p>Delivery Address: <input value={deliveryAddress} onChange={e => setDeliveryAddress(e.target.value)} /></p>
          <button onClick={placeOrder}>Place Order</button>
        </div>
      ) : (
        <p>Please log in to place an order.</p>
      )}
    </div>
  )
}

export default OrderPage