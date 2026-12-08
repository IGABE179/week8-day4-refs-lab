import { useRef } from "react"

export function SearchFocus() {
  const searchRef = useRef(null)

  function focusSearch() {
    searchRef.current?.focus() // ?. avoids an error if the input is not mounted
  }

  return (
    <section className="widget">
      <h2>B. Focus an input</h2>
      <form className="row" onSubmit={(e) => e.preventDefault()}>
        <label htmlFor="search">Search</label>
        <input id="search" ref={searchRef} placeholder="Products, people..." />
        <button type="button" className="btn" onClick={focusSearch}>
          Focus search
        </button>
      </form>
      <p className="muted">Click "Focus search", then start typing without clicking the input.</p>
    </section>
  )
}