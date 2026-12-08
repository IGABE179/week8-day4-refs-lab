import { useRef, useState } from "react"

// Local variable: reset on every render, and changing it does not re-render
function LocalVariableCounter() {
  let count = 0
  function increase() {
    // Deliberately wrong for the lesson: a local variable cannot remember clicks.
    // eslint-disable-next-line react/immutability
    count += 1
    console.log("[LocalVariableCounter] count is now", count, "but the screen will not change")
  }
  return (
    <button className="btn btn-outline" onClick={increase}>
      Count: {count}
    </button>
  )
}

// State: survives renders and re-renders on change
function VisibleCounter() {
  const [count, setCount] = useState(0)
  return (
    <button className="btn" onClick={() => setCount((c) => c + 1)}>
      Count: {count}
    </button>
  )
}

// Ref: survives renders but does NOT re-render; we choose when to show it
function RefCounter() {
  const clicksRef = useRef(0)
  const [shown, setShown] = useState(0)

  function recordClick() {
    clicksRef.current += 1
    console.log("[RefCounter] recorded clicks:", clicksRef.current)
  }

  function showClicks() {
    setShown(clicksRef.current)
  }

  return (
    <div className="row">
      <button className="btn btn-outline" onClick={recordClick}>
        Record click
      </button>
      <button className="btn" onClick={showClicks}>
        Show recorded count
      </button>
      <span className="big">Shown count: {shown}</span>
    </div>
  )
}

export function RefComparison() {
  return (
    <section className="widget">
      <h2>A. Local variable vs useState vs useRef</h2>
      <table className="timeline">
        <thead>
          <tr>
            <th></th>
            <th>Survives renders?</th>
            <th>Change causes re-render?</th>
            <th>Best use</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Local `let` variable</td>
            <td>No</td>
            <td>No</td>
            <td>Temporary calculation</td>
          </tr>
          <tr>
            <td>useState</td>
            <td>Yes</td>
            <td>Yes</td>
            <td>Visible UI data</td>
          </tr>
          <tr>
            <td>useRef</td>
            <td>Yes</td>
            <td>No</td>
            <td>DOM node, timer ID, previous value</td>
          </tr>
        </tbody>
      </table>

      <div className="grid2">
        <div className="card">
          <h3>Local variable</h3>
          <LocalVariableCounter />
          <p className="muted">Stays at 0 (check the Console).</p>
        </div>
        <div className="card">
          <h3>useState</h3>
          <VisibleCounter />
          <p className="muted">Updates on every click.</p>
        </div>
      </div>

      <div className="card spaced">
        <h3>RefCounter</h3>
        <RefCounter />
        <p className="muted">
          Click "Record click" 3 times: the text does not change, because changing a ref does not
          re-render. "Show recorded count" copies the ref into state, which does re-render.
        </p>
      </div>
    </section>
  )
}