import { useEffect, useState } from 'react'
import { MapPin, Phone, Mail, Briefcase } from 'lucide-react'
import { api } from '../shared/api'
import { VendorCard } from '../shared/components/VendorCard'

export default function VendorsPage() {
  const [vendors, setVendors] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const [form, setForm] = useState({
    name: '',
    serviceType: '',
    location: '',
    phone: '',
    email: '',
  })

  const fetchVendors = async () => {
    setLoading(true)
    setError('')
    try {
      const res = await api.get('/vendors')
      setVendors(res)
    } catch (e) {
      setError('Failed to load vendors')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchVendors()
  }, [])

  const onSubmit = async (e) => {
    e.preventDefault()
    setError('')
    try {
      const payload = {
        name: form.name.trim(),
        serviceType: form.serviceType.trim(),
        location: form.location.trim(),
        contact: { phone: form.phone.trim(), email: form.email.trim() },
      }
      await api.post('/vendors', payload)
      setForm({ name: '', serviceType: '', location: '', phone: '', email: '' })
      fetchVendors()
    } catch (e) {
      setError('Failed to add vendor')
    }
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h2 className="text-2xl font-bold mb-6">Vendor Management</h2>

      <form onSubmit={onSubmit} className="grid md:grid-cols-5 gap-3 bg-white p-4 rounded-lg border mb-8">
        <input className="input" placeholder="Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
        <input className="input" placeholder="Service Type (Caterer, Decorator...)" value={form.serviceType} onChange={e => setForm({ ...form, serviceType: e.target.value })} required />
        <input className="input" placeholder="Location (City/Area)" value={form.location} onChange={e => setForm({ ...form, location: e.target.value })} required />
        <input className="input" placeholder="Phone" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
        <div className="flex gap-2">
          <input className="input flex-1" placeholder="Email" type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
          <button className="px-4 py-2 rounded-md text-white bg-gradient-to-r from-purple-500 to-pink-500 shadow transition hover:opacity-90">Add</button>
        </div>
      </form>

      {error && <div className="text-red-600 mb-3">{error}</div>}

      {loading ? (
        <div>Loading vendors...</div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {vendors.map((v) => (
            <VendorCard key={v.id} vendor={v} />
          ))}
          {vendors.length === 0 && <div className="text-gray-500">No vendors yet.</div>}
        </div>
      )}
    </div>
  )
}
