'use client'

import { useState } from "react"

export default function Counter() {
  const [count, setCount] = useState(0)

  const increment = () => setCount(count + 1)

  const decrement = () => {
    if (count > 0) {
      setCount(count - 1)
    }
  }

  const reset = () => setCount(0)

  return (
    <div className="border p-4 rounded-md mt-6">
      <h2 className="text-2xl font-bold mb-3">Counter: {count}</h2>

      <div className="flex gap-2">
        <button
          onClick={increment}
          className="bg-green-500 text-white px-4 py-2 rounded"
        >
          Increment
        </button>

        <button
          onClick={decrement}
          className="bg-red-500 text-white px-4 py-2 rounded"
        >
          Decrement
        </button>

        <button
          onClick={reset}
          className="bg-gray-500 text-white px-4 py-2 rounded"
        >
          Reset
        </button>
      </div>
    </div>
  )
}