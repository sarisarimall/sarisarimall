import { db } from '../../lib/firebase'
import { collection, getDocs, query, orderBy } from 'firebase/firestore'

export default async function handler(req, res) {
  try {
    const q = query(collection(db, 'products'), orderBy('createdAt', 'desc'))
    const snap = await getDocs(q)
    const items = snap.docs.map(d => ({ id: d.id, ...d.data() }))
    res.status(200).json(items)
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'failed' })
  }
}
