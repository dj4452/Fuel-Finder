import "./index.css"
import { useState } from "react"

function App() {
  const [postcode, setPostcode] = useState("")
  const [submitted, setSubmitted] = useState("")
  const [error, setError] = useState("")

  const isValidPostcode = (p: string) =>
    /^[A-Z]{1,2}[0-9][0-9A-Z]?\s?[0-9][A-Z]{2}$/i.test(p.trim())

  const handleSearch = () => {
    if (!isValidPostcode(postcode)) {
      setError("Please enter a valid UK postcode e.g. SS1 1AA")
      return
    }
    setError("")
    setSubmitted(postcode.replace(/\s/g, "").toUpperCase())
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white">

      {/* Header */}
      <div className="bg-gray-900 border-b border-gray-800 px-4 py-5">
        <h1 className="text-xl font-bold">⛽ UK Fuel Price Finder</h1>
        <p className="text-gray-400 text-sm">
          Find cheapest petrol & diesel near you
        </p>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-6 space-y-4">

        {/* Search bar */}
        <div className="flex gap-2">
          <input
            value={postcode}
            onChange={(e) => setPostcode(e.target.value.toUpperCase())}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            placeholder="Enter postcode e.g. SS1 1AA"
            maxLength={8}
            className="flex-1 bg-gray-800 border border-gray-700
                       text-white placeholder-gray-500 rounded-lg
                       px-4 py-3 text-sm focus:outline-none
                       focus:border-green-500 uppercase"
          />
          <button
            onClick={handleSearch}
            className="bg-green-600 hover:bg-green-500 text-white
                       font-semibold px-6 py-3 rounded-lg text-sm
                       transition-colors"
          >
            Search
          </button>
        </div>
       
        {!submitted && !error && (
          <div className="text-center py-16 text-gray-600">          
            <p className="text-lg">Enter a postcode to find fuel prices</p>            
          </div>
        )}    
      </div>
    </div>
  )
}

export default App