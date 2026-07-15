import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <div className="section fade-in">
      <h2>გვერდი ვერ მოიძებნა</h2>
      <Link to="/" className="btn">
        მთავარზე დაბრუნება
      </Link>
    </div>
  )
}

export default NotFound
