import { useState} from "react"
import type {InputEvent, KeyboardEvent } from "react"



interface Props {
  onSearch: (postcode: string) => void

}

const SearchBar = ({ onSearch}: Props) => {
   const [value, setValue] = useState("")
   const handleSubmit = (e: InputEvent) => {
    e.preventDefault()
    if (value.trim()) {
      onSearch(value.trim())
     }
  }
  
  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && value.trim()) {
      onSearch(value.trim())
    }
  }
  return (
    <form onSubmit={handleSubmit} className="flex gap-2">

     <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value.toUpperCase())}
        onKeyDown={handleKeyDown}
        placeholder="Enter postcode e.g. SS1 1AA"
        maxLength={8}
        className="flex-1 bg-gray-800 border border-gray-700
                   text-white placeholder-gray-500 rounded-lg
                   px-4 py-3 text-sm focus:outline-none
                   focus:border-green-500 transition-colors
                   disabled:opacity-50 disabled:cursor-not-allowed
                   uppercase"/>
      <button
        type="submit"
                className="bg-green-600 hover:bg-green-500
                   disabled:bg-gray-700 disabled:cursor-not-allowed
                   text-white font-semibold px-6 py-3
                   rounded-lg text-sm transition-colors
                   min-w-24"> Search</button>

    </form>
  )
}

export default SearchBar