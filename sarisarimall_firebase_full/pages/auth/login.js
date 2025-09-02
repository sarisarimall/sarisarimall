import { signInWithEmailAndPassword } from 'firebase/auth'
import { auth } from '../../lib/firebase'
import { useForm } from 'react-hook-form'
import { useRouter } from 'next/router'

export default function Login() {
  const { register, handleSubmit } = useForm()
  const router = useRouter()

  const onSubmit = async (data) => {
    try {
      await signInWithEmailAndPassword(auth, data.email, data.password)
      router.push('/')
    } catch (err) {
      alert('Login failed: ' + err.message)
    }
  }

  return (
    <div className='p-4 max-w-md mx-auto'>
      <h1 className='text-2xl font-bold mb-4'>Log in</h1>
      <form onSubmit={handleSubmit(onSubmit)} className='space-y-3'>
        <input {...register('email')} placeholder='Email' className='w-full border rounded-xl px-3 py-2' />
        <input {...register('password')} type='password' placeholder='Password' className='w-full border rounded-xl px-3 py-2' />
        <button type='submit' className='w-full bg-blue-600 text-white rounded-xl px-4 py-2'>Log in</button>
      </form>
    </div>
  )
}
