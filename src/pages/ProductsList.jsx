import products from '../data/products'
import ProductsGrid from '../components/ProductsList/ProductsGrid'

export default function ProductsList() {
  return (
    <main className="min-h-screen bg-gray-50">
      <ProductsGrid products={products} />
    </main>
  )
}