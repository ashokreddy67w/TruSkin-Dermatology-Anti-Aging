// app/not-found.tsx
import Link from 'next/link'
import { ArrowLeft, Phone } from 'lucide-react'
import { clinic } from '@/data/clinic'

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-sand-50 px-6">
      <div className="text-center max-w-md">
        <div className="font-display text-8xl text-teal-200 mb-4">404</div>
        <h1 className="font-display text-3xl text-neutral-900 mb-3">Page not found</h1>
        <p className="text-neutral-500 mb-8">
          The page you are looking for does not exist or may have moved.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/" className="btn-primary">
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
          <a href={`tel:${clinic.contact.phone}`} className="btn-secondary">
            <Phone className="w-4 h-4" />
            Call Clinic
          </a>
        </div>
      </div>
    </div>
  )
}
