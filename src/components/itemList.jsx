import { useRef } from "react"

const ITEMS = [
  { id: "apple", name: "Apple" },
  { id: "banana", name: "Banana" },
  { id: "cherry", name: "Cherry" },
]

// Extension: callback refs collect several DOM nodes in a Map
export function ItemList() {
  const itemsRef = useRef(new Map())

  function jumpTo(id) {
    itemsRef.current.get(id)?.scrollIntoView({ behavior: "smooth", block: "center" })
  }

  return (
    <section className="widget">
      <h2>Extension: callback refs</h2>
      <div className="row">
        {ITEMS.map((item) => (
          <button key={item.id} className="btn btn-outline" onClick={() => jumpTo(item.id)}>
            Jump to {item.name}
          </button>
        ))}
      </div>
      <ul className="item-list">
        {ITEMS.map((item) => (
          <li
            key={item.id}
            ref={(node) => {
              if (!node) return
              const map = itemsRef.current
              map.set(item.id, node)
              return () => {
                map.delete(item.id) // React 19: cleanup when the node is detached
              }
            }}
          >
            {item.name}
          </li>
        ))}
      </ul>
    </section>
  )
}