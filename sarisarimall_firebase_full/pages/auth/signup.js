import { useForm } from 'react-hook-form'
import { createUserWithEmailAndPassword } from 'firebase/auth'
import { auth } from '../../lib/firebase'
import { addDoc, collection, serverTimestamp } from 'firebase/firestore'
import { db } from '../../lib/firebase'
import { useRouter } from 'next/router'

export default function Signup() {
  const { register, handleSubmit } = useForm()
  const router = useRouter()

  const onSubmit = async (data) => {
    try {
      const cred = await createUserWithEmailAndPassword(auth, data.email, data.password)
      // create user record in Firestore
      await addDoc(collection(db, 'users'), {
        uid: cred.user.uid,
        email: data.email,
        name: data.name || '',
        role: data.role || 'buyer',
        createdAt: serverTimestamp()
      })
      router.push('/')
    } catch (err) {
      alert('Signup failed: ' + err.message)
    }
  }

  return (
    <div className='p-4 max-w-md mx-auto'>
      <h1 className='text-2xl font-bold mb-4'>Sign up</h1>
      <form onSubmit={handleSubmit(onSubmit)} className='space-y-3'>
        <input {...register('name')} placeholder='Full name' className='w-full border rounded-xl px-3 py-2' />
        <input {...register('email')} placeholder='Email' className='w-full border rounded-xl px-3 py-2' />
        <input {...register('password')} type='password' placeholder='Password' className='w-full border rounded-xl px-3 py-2' />
        <select {...register('role')} className='w-full border rounded-xl px-3 py-2'>
          <option value='buyer'>Buyer</option>
          <option value='seller'>Seller</option>
        </select>
        <button type='submit' className='w-full bg-blue-600 text-white rounded-xl px-4 py-2'>Create account</button>
      </form>
    </div>
  )
}
