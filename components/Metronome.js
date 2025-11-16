import { useEffect, useRef, useState } from 'react'

export default function Metronome({ tempo=120, onTick }){
  const [running, setRunning] = useState(false)
  const [bpm, setBpm] = useState(tempo)
  const tickRef = useRef(null)

  useEffect(()=>{
    if(!running) return
    let next = performance.now()
    function scheduler(){
      if(!running) return
      const now = performance.now()
      if(now >= next){
        onTick && onTick()
        next += (60000 / bpm)
      }
      tickRef.current = requestAnimationFrame(scheduler)
    }
    tickRef.current = requestAnimationFrame(scheduler)
    return ()=> cancelAnimationFrame(tickRef.current)
  },[running,bpm])

  return (
    <div className="p-4 bg-gray-800 rounded">
      <div className="flex items-center gap-4">
        <button onClick={()=>setRunning(r=>!r)} className="px-3 py-1 bg-indigo-600 rounded">{running? 'Stop': 'Start'}</button>
        <div className="flex items-center gap-2">
          <label className="text-sm text-gray-300">BPM</label>
          <input type="number" value={bpm} onChange={e=>setBpm(Number(e.target.value)||60)} className="w-20 p-1 bg-gray-900 rounded border border-gray-700 text-right" />
        </div>
      </div>
    </div>
  )
}