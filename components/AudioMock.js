import { useEffect } from 'react'

export default function AudioMock(){
  useEffect(()=>{
    console.warn('AudioMock placeholder')
  },[])
  return (
    <div className="p-4 bg-gray-800 rounded">
      <p className="text-gray-400">Audio placeholder (implement WebRTC here).</p>
    </div>
  )
}