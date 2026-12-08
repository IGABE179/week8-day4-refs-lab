import { useRef } from "react"
import { MyInput } from "./myInput"

export function NameForm() {
  const nameRef = useRef(null) // the parent owns the ref

  return (
    <section className="widget">
      <h2>F. Pass a ref to your own component (React 19)</h2>
      <MyInput ref={nameRef} label="Full name" placeholder="Your name" />
      <div className="row">
        <button className="btn" onClick={() => nameRef.current?.focus()}>
          Focus name
        </button>
      </div>
      <p className="muted">The parent reaches the real input inside MyInput, not the component function.</p>
    </section>
  )
}