import { Suspense } from "react"

export default function Loading() {
  return (
    <div className="animate-pulse space-y-4">
      <div className="h-6 bg-gray-300 w-1/3"></div>
      <div className="h-4 bg-gray-300 w-full"></div>
      <div className="h-4 bg-gray-300 w-5/6"></div>
    </div>
  )
}

async function SlowData() {
  await new Promise(resolve => setTimeout(resolve, 3000))

  return <p>Extra data loaded after delay.</p>
}

<Suspense fallback={<p>Loading extra data...</p>}>
  <SlowData />
</Suspense>