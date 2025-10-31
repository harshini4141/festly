import { MapPin, Phone, Mail, Briefcase } from 'lucide-react'

export function VendorCard({ vendor }) {
  const { name, serviceType, location, contact = {} } = vendor
  const gradient = pickGradient(serviceType)
  return (
    <div className={`rounded-xl p-4 text-white bg-gradient-to-r ${gradient} shadow transition transform hover:scale-105`}>
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-lg font-semibold">{name}</div>
          <div className="flex items-center gap-2 text-white/90">
            <Briefcase className="size-4" />
            <span>{serviceType}</span>
          </div>
          <div className="flex items-center gap-2 text-white/90">
            <MapPin className="size-4" />
            <span>{location}</span>
          </div>
        </div>
        <div className="text-right text-sm">
          {contact?.phone && (
            <a href={`tel:${contact.phone}`} className="flex items-center gap-1 justify-end hover:underline">
              <Phone className="size-4" />
              {contact.phone}
            </a>
          )}
          {contact?.email && (
            <a href={`mailto:${contact.email}`} className="flex items-center gap-1 justify-end hover:underline">
              <Mail className="size-4" />
              {contact.email}
            </a>
          )}
        </div>
      </div>
    </div>
  )
}

function pickGradient(service) {
  const s = (service || '').toLowerCase()
  if (s.includes('decor')) return 'from-purple-500 to-pink-500'
  if (s.includes('cater')) return 'from-emerald-500 to-teal-500'
  if (s.includes('bake')) return 'from-amber-500 to-orange-500'
  return 'from-indigo-500 to-sky-500'
}
