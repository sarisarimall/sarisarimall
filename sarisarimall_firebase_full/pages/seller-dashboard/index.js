import { useEffect, useState } from 'react'
import { db, storage, auth } from '../../lib/firebase'
import { collection, query, where, getDocs, addDoc, serverTimestamp, deleteDoc, doc } from 'firebase/firestore'
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage'
import { useRouter } from 'next/router'

export default function SellerDashboard() {
  const [products, setProducts] = useState([])
  const [title, setTitle] = useState('')
  const [price, setPrice] = useState('')
  const [file, setFile] = useState(null)
  const router = useRouter()

  useEffect(() => {
    const fetchProducts = async () => {
      const user = auth.currentUser
      if (!user) { router.push('/auth/login'); return }
      const q = query(collection(db, 'products'), where('sellerId', '==', user.uid))
      const snap = await getDocs(q)
      setProducts(snap.docs.map(d => ({ id: d.id, ...d.data() })))
    }
    fetchProducts()
  }, [])

  const upload = async (e) => {
    e.preventDefault()
    const user = auth.currentUser
    if (!user) return alert('login required')
    try {
      const storageRef = ref(storage, `products/${user.uid}/${file.name}`)
      await uploadBytes(storageRef, file)
      const url = await getDownloadURL(storageRef)
      await addDoc(collection(db, 'products'), { title, price: Number(price), sellerId: user.uid, imageUrl: url, createdAt: serverTimestamp(), featured: false })
      alert('Product added')
      router.reload()
    } catch (err) {
      alert('Upload failed: ' + err.message)
    }
  }

  const remove = async (id) => {
    await deleteDoc(doc(db, 'products', id))
    router.reload()
  }

  return (
    <div className='p-4 max-w-3xl mx-auto'>
      <h1 className='text-2xl font-bold mb-4'>Seller Dashboard</h1>
      <form onSubmit={upload} className='bg-white p-4 rounded-2xl shadow space-y-3 mb-6'>
        <input value={title} onChange={e=>setTitle(e.target.value)} placeholder='Product title' className='w-full border rounded-xl px-3 py-2' />
        <input value={price} onChange={e=>setPrice(e.target.value)} placeholder='Price' className='w-full border rounded-xl px-3 py-2' />
        <input type='file' onChange={e=>setFile(e.target.files[0])} className='w-full' />
        <button className='bg-green-600 text-white rounded-xl px-4 py-2'>Upload</button>
      </form>

      <div className='grid md:grid-cols-2 gap-4'>
        {products.map(p => (
          <div key={p.id} className='bg-white rounded-2xl shadow p-3 flex items-center gap-3'>
            <img src={p.imageUrl} className='w-20 h-16 object-cover rounded' alt='' />
            <div className='flex-1'><div className='font-semibold'>{p.title}</div><div className='text-sm text-gray-600'>₱{p.price}</div></div>
            <button onClick={()=>remove(p.id)} className='text-red-600'>Remove</button>
          </div>
        ))}
      </div>
    </div>
  )
}
