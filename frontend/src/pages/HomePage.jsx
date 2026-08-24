import { Link } from 'react-router-dom'

function HomePage() {
  return (
    <div>
      <h1>Welcome to QuickBite</h1>
      <p>Food ordering system</p>
      <Link to="/restaurants">Browse Restaurants</Link>
    </div>
  )
}

export default HomePage