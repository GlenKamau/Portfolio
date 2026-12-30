import { Link } from 'react-router'

export default function NotFound() {
  return <p>This page doesn’t exist. <Link to="/" className="text-accent underline">Go to the homepage</Link></p>
}
