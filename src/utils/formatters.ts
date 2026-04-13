export const formatTimeAgo = (isoDate: string): string => {
  // Calculate difference between now and the date in milliseconds
  const diff = Date.now() - new Date(isoDate).getTime()

  // Convert milliseconds to minutes
  const mins = Math.floor(diff / 60000)
  // 60000 = 60 seconds × 1000 milliseconds

  if (mins < 1) return "just now"
  // Less than 1 minute ago

  if (mins < 60) return `${mins} min${mins > 1 ? "s" : ""} ago`
  // Less than 1 hour ago
  // mins > 1 ? "s" : "" adds plural "s" → "1 min" vs "5 mins"

  const hrs = Math.floor(mins / 60)
  if (hrs < 24) return `${hrs} hr${hrs > 1 ? "s" : ""} ago`
  // Less than 1 day ago

  const days = Math.floor(hrs / 24)
  return `${days} day${days > 1 ? "s" : ""} ago`
  // 1 or more days ago
}

export const getPriceColour = (pricePence: number): string => {
  if (pricePence < 135) return "text-green-400"
  if (pricePence < 140) return "text-yellow-400"
  return "text-red-400"
}


export const formatPrice = (price: number | null): string => {
  if (price === null) return "N/A"
  return `${price.toFixed(1)}p`
 }
 
 export const formatPostcode = (postcode: string): string => {
  return postcode.trim().toUpperCase()
}

