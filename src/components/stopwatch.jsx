import { useEffect, useRef, useState } from "react"

export function Stopwatch() {
  const [seconds, setSeconds] = useState(0)
  const intervalRef = useRef(null) // the timer ID: needed by clearInterval, never shown

  function start() {
    if (intervalRef.current !== null) return // already running: no second interval
    intervalRef.current = setInterval(() => {
      setSeconds((s) => s + 1)
    }, 1000)
    console.log("[Stopwatch] started interval", intervalRef.current)
  }

  function stop() {
    if (intervalRef.current === null) return
    clearInterval(intervalRef.current)
    console.log("[Stopwatch] stopped interval", intervalRef.current)
    intervalRef.current = null
  }

  function reset() {
    stop()
    setSeconds(0)
  }

  // Unmount cleanup: stop the timer if the stopwatch disappears while running
  useEffect(() => {
    return () => {
      if (intervalRef.current !== null) {
        clearInterval(intervalRef.current)
        console.log("[Stopwatch] cleanup on unmount")
        intervalRef.current = null
      }
    }
  }, [])

  return (
    <div>
      <p className="big">Seconds: {seconds}</p>
      <div className="row">
        <button className="btn" onClick={start}>
          Start
        </button>
        <button className="btn btn-outline" onClick={stop}>
          Stop
        </button>
        <button className="btn btn-outline" onClick={reset}>
          Reset
        </button>
      </div>
    </div>
  )
}