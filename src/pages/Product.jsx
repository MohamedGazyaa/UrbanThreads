import { useParams, Navigate } from 'react-router'
import products from '../data/products'
import ProductDetails from '../components/Product/ProductDetails'

export default function Product() {
  const { id } = useParams()
  const product = products.find((p) => p.id === Number(id))

  if (!product) return <Navigate to="/products" replace />

  return <ProductDetails product={product} />
}
