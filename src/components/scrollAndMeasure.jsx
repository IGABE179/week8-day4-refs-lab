import { useEffect, useRef, useState } from "react"

function MeasureBox() {
  const boxRef = useRef(null)
  const [measurement, setMeasurement] = useState("Not measured")

  function measure() {
    if (!boxRef.current) return
    const rect = boxRef.current.getBoundingClientRect()
    setMeasurement(`${Math.round(rect.width)} × ${Math.round(rect.height)} px`) // state, so it shows
  }

  return (
    <div className="card">
      <h3>Measure on demand</h3>
      <div ref={boxRef} className="measure-box">
        A box to measure
      </div>
      <div className="row">
        <button className="btn" onClick={measure}>
          Measure
        </button>
        <span>Size: {measurement}</span>
      </div>
    </div>
  )
}

function LiveWidth() {
  const boxRef = useRef(null)
  const [width, setWidth] = useState(0)

  useEffect(() => {
    const node = boxRef.current
    if (!node) return

    const observer = new ResizeObserver((entries) => {
      setWidth(Math.round(entries[0].contentRect.width))
    })
    observer.observe(node)

    return () => observer.disconnect()
  }, [])

  return (
    <div className="card">
      <h3>Live width (ResizeObserver)</h3>
      <div ref={boxRef} className="live-box">
        Width: {width}px
      </div>
      <p className="muted">Resize the window to see it update.</p>
    </div>
  )
}

export function ScrollAndMeasure() {
  const detailsRef = useRef(null)

  function goToDetails() {
    detailsRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section className="widget">
      <h2>C. Scroll and measure</h2>
      <button className="btn" onClick={goToDetails}>
        Go to details
      </button>
      <div className="long-area">
        <p>Scroll through this area, or click "Go to details" above.</p>
      </div>
      <div ref={detailsRef} className="card details-target">
        <h3>Important details</h3>
        <p>You arrived here with scrollIntoView().</p>
      </div>
      <div className="grid2">
        <MeasureBox />
        <LiveWidth />
      </div>
    </section>
  )
}