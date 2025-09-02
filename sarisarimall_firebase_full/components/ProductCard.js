import Link from 'next/link'

export default function ProductCard({ p }) {
  const isOnSale = p.salePrice && p.salePrice < p.price
  return (
    <div className='bg-white rounded-2xl shadow p-4 flex flex-col'>
      <img src={p.imageUrl || p.image} alt={p.title || p.name} className='rounded-xl h-40 object-cover mb-3' />
      <div className='font-semibold'>{p.title || p.name}</div>
      <div className='mt-1'>
        {isOnSale ? (<div className='space-x-2'><span className='line-through text-gray-400'>₱{p.price}</span><span className='text-red-600 font-bold'>₱{p.salePrice}</span><span className='text-xs bg-red-100 text-red-700 px-2 py-0.5 rounded'>SALE</span></div>) : (<div className='font-bold'>₱{p.price}</div>)}
      </div>
      <div className='mt-3'><button className='bg-blue-600 text-white rounded-xl px-3 py-2'>Add to Cart</button></div>
      <Link href={`/product/${p.id}`} className='mt-2 text-sm text-blue-700 hover:underline'>View details</Link>
    </div>
  )
}
