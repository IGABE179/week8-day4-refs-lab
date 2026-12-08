# NOTES: Refs Lab

Week 8 · Day 4 classwork: `useRef` and direct DOM access.

## A. Local variable vs useState vs useRef

| | Survives renders? | Change causes re-render? | Best use |
| --- | --- | --- | --- |
| Local `let` variable | No | No | Temporary calculation |
| `useState` | Yes | Yes | Visible UI data |
| `useRef` | Yes | No | DOM node, timer ID, previous value |

**Why RefCounter's display stays the same:** "Record click" only changes `clicksRef.current`. Changing a ref does not ask React to render, so the text stays the same. "Show recorded count" copies the ref into state with `setShown`, and the state change makes React render the new number.

## Why each example needs a ref

| Part | DOM method or value | Why a ref |
| --- | --- | --- |
| B. Focus search | `focus()` | Focus is a browser action on the real input; JSX cannot express it |
| C. Scroll | `scrollIntoView()` | Needs the real element to scroll to |
| C. Measure | `getBoundingClientRect()`, `ResizeObserver` | Size and position belong to the real element. The result goes into state so it can be shown |
| D. Dialog | `showModal()` | A native method of the `<dialog>` element. It checks `open` first so it is never called twice |
| E. Stopwatch | timer ID | Needed by `clearInterval` but never shown, so it should not cause renders |
| F. MyInput | the inner `<input>` | The parent needs the real input inside a custom component |
| Callback refs | a Map of `<li>` nodes | One object ref is not enough for a list; the cleanup removes detached nodes from the Map |
| Previous value | the last `count` | Read and updated only inside the Effect, never during render |

## Part G. Tests

- **Unmounting:** "Unmount stopwatch" while it is running logs `[Stopwatch] cleanup on unmount`, so the interval stops.
- **Repeated Start clicks:** clicking Start five times still counts one second per second, because `start()` returns early when `intervalRef.current` is not `null`.
- **Missing nodes:** every DOM call uses `?.` (for example `searchRef.current?.focus()`), so nothing crashes if the element is not mounted.
- **StrictMode:** in development, the unmount cleanup and the callback-ref cleanup run once extra on mount. Nothing breaks, because the cleanups are correct.

**Two situations where state is better than a ref:**
1. Showing a number that changes, like the visible count or the stopwatch seconds: the screen must update.
2. Showing a measurement: the size is read through a ref, but it is stored in state so React renders it.

**Video extension:** not included, because it needs a real video file that I own. It would use `videoRef.current.play()` and `pause()` the same way.

## Self-check answers

1. **useRef(0) returns:** one stable object with a `current` property that starts at 0.
2. **Does changing ref.current re-render?** No.
3. **Ref vs `let` variable:** a ref keeps its value between renders; a local variable is created again on every render.
4. **State instead of a ref:** when the new value must be shown on screen.
5. **When a DOM ref is available:** after React commits the element that has the `ref` attribute.
6. **No `focus()` during render:** the element may not exist yet, and rendering must stay pure.
7. **Scroll method:** `scrollIntoView()`.
8. **Size and position method:** `getBoundingClientRect()`.
9. **Show a measurement with state:** state asks React to render the new text; a ref would not.
10. **Ref and video:** call `videoRef.current.play()` or `pause()`.
11. **Dialog methods:** `showModal()` opens it; `close()` or a `<form method="dialog">` button closes it.
12. **Ref for an interval ID:** it stores the ID without causing renders and lets `start()` refuse to create a second interval.
13. **Previous-value ref:** read and update it in an Effect or event handler, not during render.
14. **Child with a ref prop (React 19):** accept `ref` as a prop and pass it to the correct native element.
15. **Callback ref:** a function passed to `ref`; React calls it with the DOM node. Its cleanup removes work, like a Map entry, when the node is detached.
16. **hasMounted ref for StrictMode:** it only hides missing cleanup instead of making setup and cleanup safe.