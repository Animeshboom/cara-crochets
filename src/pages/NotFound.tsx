import { Link } from 'react-router-dom'
import { useSeo } from '../hooks/seo'

export default function NotFound() {
  useSeo({ title: 'Page not found', description: 'This page does not exist.', path: '/404' })
  return (
    <div className="wrap py-20 text-center">
      <h1>Page not found</h1>
      <Link to="/shop" className="btn mt-6">Go to the shop</Link>
    </div>
  )
}
