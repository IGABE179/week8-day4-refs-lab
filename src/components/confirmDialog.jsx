import { useRef, useState } from "react"

export function ConfirmDialog() {
  const dialogRef = useRef(null)
  const [answer, setAnswer] = useState("")

  function openDialog() {
    if (dialogRef.current && !dialogRef.current.open) {
      dialogRef.current.showModal() // native browser method: opens as a modal
    }
  }

  function handleClose() {
    // returnValue is the value of the button that closed the form (or "" for Escape)
    setAnswer(dialogRef.current?.returnValue || "closed with Escape")
  }

  return (
    <section className="widget">
      <h2>D. Native dialog</h2>
      <button className="btn" onClick={openDialog}>
        Open dialog
      </button>
      {answer && <p className="muted">Last answer: {answer}</p>}

      <dialog ref={dialogRef} aria-labelledby="dialog-title" onClose={handleClose}>
        <h2 id="dialog-title">Are you sure?</h2>
        <p>This is a native browser dialog. Press Escape or choose an answer.</p>
        <form method="dialog" className="row">
          <button className="btn btn-outline" value="cancelled">
            Cancel
          </button>
          <button className="btn" value="confirmed">
            Confirm
          </button>
        </form>
      </dialog>
    </section>
  )
}