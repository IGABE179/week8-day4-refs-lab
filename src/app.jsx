import { useState } from "react"
import { ConfirmDialog } from "./components/confirmDialog"
import { ItemList } from "./components/itemList"
import { NameForm } from "./components/nameForm"
import { PreviousValue } from "./components/previousValue"
import { RefComparison } from "./components/refComparison"
import { ScrollAndMeasure } from "./components/scrollAndMeasure"
import { SearchFocus } from "./components/searchFocus"
import { Stopwatch } from "./components/stopwatch"

export default function App() {
  const [showStopwatch, setShowStopwatch] = useState(true)

  return (
    <main className="container">
      <h1>Refs Lab</h1>
      <p className="muted">
        Each demo explains why it needs a ref. Open the Console (F12) for the logs.
      </p>

      <RefComparison />
      <SearchFocus />
      <ScrollAndMeasure />
      <ConfirmDialog />

      <section className="widget">
        <h2>E. Stopwatch (timer ID in a ref)</h2>
        <button className="btn btn-outline" onClick={() => setShowStopwatch((v) => !v)}>
          {showStopwatch ? "Unmount stopwatch" : "Mount stopwatch"}
        </button>
        {showStopwatch ? (
          <Stopwatch />
        ) : (
          <p className="muted">Stopwatch unmounted: its interval was cleared.</p>
        )}
      </section>

      <NameForm />
      <ItemList />
      <PreviousValue />
    </main>
  )
}