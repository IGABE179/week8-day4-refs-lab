// React 19: a function component can receive ref as a normal prop
// and pass it to the real <input>
export function MyInput({ ref, label, ...props }) {
  return (
    <label className="field">
      {label}
      <input ref={ref} {...props} />
    </label>
  )
}