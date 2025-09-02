import { useEffect, useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import useSWR from 'swr'
import { fetcher } from '../lib/fetcher'

export default function RotatingAd({ ads = [], intervalMs = 10000 }) {
  const { data } = useSWR('/api/ads', fetcher, { fallbackData: ads })
  const activeAds = useMemo(() => {
    const now = new Date()
    return (data || []).filter(a => new Date(a.start) <= now && now <= new Date(a.end))
  }, [data])

  const [index, setIndex] = useState(0)
  useEffect(() => {
    if (!activeAds.length) return
    const t = setInterval(() => setIndex(i => (i + 1) % activeAds.length), intervalMs)
    return () => clearInterval(t)
  }, [activeAds, intervalMs])

  if (!activeAds.length) return null
  const current = activeAds[index]
  return (
    <div className='fixed top-20 left-4 z-40'>
      <a href={current.linkUrl || '#'} target='_blank' rel='noreferrer'>
        <AnimatePresence mode='wait'>
          <motion.img key={current.id} src={current.imageUrl} alt={current.title} className='w-[250px] h-[250px] object-cover rounded-2xl shadow-lg border' initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} />
        </AnimatePresence>
      </a>
    </div>
  )
}
