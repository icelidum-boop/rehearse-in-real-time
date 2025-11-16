import Link from 'next/link'
import Layout from '../components/Layout'

export default function Home(){
  return (
    <Layout>
      <section className="space-y-6">
        <h2 className="text-3xl font-bold">Rehearse in Real Time</h2>
        <p className="text-gray-300">Low-latency rehearsal rooms for musicians.</p>
        <div className="flex gap-4">
          <Link href="/dashboard"><a className="px-4 py-2 bg-indigo-600 rounded">Go to Dashboard</a></Link>
        </div>
      </section>
    </Layout>
  )
}