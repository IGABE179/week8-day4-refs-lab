import { useEffect, useRef, useState } from "react"

// Extension: remember the previous value, read and update it only inside an Effect
export function PreviousValue() {
  const [count, setCount] = useState(0)
  const previousRef = useRef(null)

  useEffect(() => {
    if (previousRef.current !== null && previousRef.current !== count) {
      console.log(`[PreviousValue] Changed: ${previousRef.current} -> ${count}`)
    }
    previousRef.current = count
  }, [count])

  return (
    <section className="widget">
      <h2>Extension: previous-value logger</h2>
      <button className="btn" onClick={() => setCount((c) => c + 1)}>
        Count: {count}
      </button>
      <p className="muted">Each click logs "Changed: old -&gt; new" in the Console.</p>
    </section>
  )
}