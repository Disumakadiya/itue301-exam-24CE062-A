import { Link } from 'react-router-dom'

function AdminPanel() {
  return (
    <div>
      <h2>Admin Panel</h2>
      <p>Admin-only functionality</p>
      <Link to="/restaurants">Back to Restaurants</Link>
    </div>
  )
}

export default AdminPanel