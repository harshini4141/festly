import { useState } from 'react'
import { Calendar, MapPin, Briefcase } from 'lucide-react'
import { api } from '../shared/api'
import { VendorCard } from '../shared/components/VendorCard'

export default function CustomersPage() {
  const [form, setForm] = useState({ name: '', eventType: '', location: '', date: '' })
  const [loading, setLoading] = useState(false)
  const [vendors, setVendors] = useState([])
  const [error, setError] = useState('')

  const onSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const order = { ...form }
      await api.post('/orders', order)
      const matches = await api.get(`/vendors/match?location=${encodeURIComponent(form.location)}&serviceType=${encodeURIComponent(form.eventType)}`)
      setVendors(matches)
    } catch (e) {
      setError('Failed to submit order')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h2 className="text-2xl font-bold mb-6">Customer Order</h2>
      <form onSubmit={onSubmit} className="grid md:grid-cols-5 gap-3 bg-white p-4 rounded-lg border mb-8">
        <input className="input" placeholder="Your Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
        <input className="input" placeholder="Service Type (Caterer, Decorator, Baker)" value={form.eventType} onChange={e => setForm({ ...form, eventType: e.target.value })} required />
        <input className="input" placeholder="Location" value={form.location} onChange={e => setForm({ ...form, location: e.target.value })} required />
        <input className="input" type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} required />
        <button className="px-4 py-2 rounded-md text-white bg-gradient-to-r from-purple-500 to-pink-500 shadow transition hover:opacity-90">Submit</button>
      </form>

      {error && <div className="text-red-600 mb-3">{error}</div>}

      {loading && <div>Finding matching vendors…</div>}

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {vendors.map(v => <VendorCard key={v.id} vendor={v} />)}
      </div>
    </div>
  )
}
