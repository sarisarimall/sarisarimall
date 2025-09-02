import Link from 'next/link'
import useSWR from 'swr'
import RotatingAd from '../components/RotatingAd'
import ProductCard from '../components/ProductCard'
import { fetcher } from '../lib/fetcher'
import { MOCK_ADS } from '../utils/mockdata'

export default function Home() {
  const { data: products } = useSWR('/api/products', fetcher, { fallbackData: [] })

  const featured = (products || []).filter(p => p.featured)
  const sales = (products || []).filter(p => p.salePrice && p.salePrice < p.price)

  return (
    <div className='min-h-screen bg-gray-100'>
      <header className='bg-white p-4 shadow flex justify-between items-center'>
        <h1 className='text-xl font-bold'>SariSariMall</h1>
        <nav className='space-x-4 text-sm'>
          <Link href='/products'>Products</Link>
          <Link href='/sellers'>Sellers</Link>
          <Link href='/auth/login'>Login</Link>
        </nav>
      </header>

      <RotatingAd ads={MOCK_ADS} intervalMs={10000} />

      <main className='p-4'>
        <h2 className='text-2xl font-semibold mb-3'>Featured</h2>
        <div className='grid md:grid-cols-4 gap-4'>
          {featured.map(p => <ProductCard key={p.id} p={p} />)}
        </div>

        <h2 className='text-2xl font-semibold mt-8 mb-3'>Sale & Discounts</h2>
        <div className='grid md:grid-cols-4 gap-4'>
          {sales.map(p => <ProductCard key={p.id} p={p} />)}
        </div>
      </main>
    </div>
  )
}
