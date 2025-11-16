import Link from 'next/link'
import Layout from '../components/Layout'
import { useState } from 'react'

export default function Dashboard(){
  const [roomName, setRoomName] = useState('')

  function createRoom(){
    const id = Math.random().toString(36).slice(2,9)
    window.location.href = `/room/${id}`
  }

  return (
    <Layout>
      <h2 className="text-2xl font-semibold">Dashboard</h2>
      <div className="mt-4 space-y-4">
        <div className="flex gap-2">
          <input value={roomName} onChange={e=>setRoomName(e.target.value)} placeholder="Room name (optional)" className="flex-1 p-2 rounded bg-gray-800 border border-gray-700" />
          <button onClick={createRoom} className="px-4 py-2 bg-green-600 rounded">Create Room</button>
        </div>
      </div>
    </Layout>
  )
}