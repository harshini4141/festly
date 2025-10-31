import { useEffect, useState } from 'react'
import { api } from '../shared/api'
import { VendorCard } from '../shared/components/VendorCard'

export default function MatchPage() {
  const [q, setQ] = useState({ location: '', serviceType: '' })
  const [vendors, setVendors] = useState([])
  const [loading, setLoading] = useState(false)

  const search = async () => {
    setLoading(true)
    try {
      const res = await api.get(`/vendors/match?location=${encodeURIComponent(q.location)}&serviceType=${encodeURIComponent(q.serviceType)}`)
      setVendors(res)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    // initial load - get all vendors
    (async () => {
      const all = await api.get('/vendors')
      setVendors(all)
    })()
  }, [])

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h2 className="text-2xl font-bold mb-6">Find Vendors</h2>
      <div className="grid sm:grid-cols-3 gap-3 bg-white p-4 rounded-lg border mb-8">
        <input className="input" placeholder="Location" value={q.location} onChange={e => setQ({ ...q, location: e.target.value })} />
        <input className="input" placeholder="Service Type" value={q.serviceType} onChange={e => setQ({ ...q, serviceType: e.target.value })} />
        <button onClick={search} className="px-4 py-2 rounded-md text-white bg-gradient-to-r from-purple-500 to-pink-500 shadow transition hover:opacity-90">Search</button>
      </div>

      {loading ? (
        <div>Searching…</div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {vendors.map(v => <VendorCard key={v.id} vendor={v} />)}
        </div>
      )}
    </div>
  )
}
