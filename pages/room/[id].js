import { useRouter } from 'next/router'
import Layout from '../../components/Layout'
import Metronome from '../../components/Metronome'
import AudioMock from '../../components/AudioMock'
import { useState } from 'react'

export default function Room(){
  const router = useRouter()
  const { id } = router.query
  const [messages, setMessages] = useState([])

  function handleTick(){
    console.log('tick')
  }

  return (
    <Layout>
      <h2 className="text-2xl font-semibold">Room: {id}</h2>
      <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="md:col-span-2 space-y-4">
          <AudioMock />
          <Metronome tempo={120} onTick={handleTick} />
        </div>
        <aside className="space-y-4">
          <div className="p-4 bg-gray-800 rounded">
            <h3 className="font-medium">Chat</h3>
            <div className="mt-2 h-40 overflow-auto bg-gray-900 p-2 rounded">
              {messages.length===0? <p className="text-sm text-gray-500">No messages yet</p> : null}
            </div>
          </div>
        </aside>
      </div>
    </Layout>
  )
}