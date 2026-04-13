import axios from "axios"
import { useFuelStore } from "../store/useFuelStore"
import type {
  FuelStation,
  PetrolSpyStation,
  PetrolSpyResponse,
  PostcodeResponse,
} from "../types"


const isValidUKPostcode = (postcode: string): boolean => {
  const regex = /^[A-Z]{1,2}[0-9][0-9A-Z]?\s?[0-9][A-Z]{2}$/i
  return regex.test(postcode.trim())
}

const postcodeToLatLng = async (
  postcode: string
): Promise<{ lat: number; lng: number }> => {
  const res = await axios.get<PostcodeResponse>(
    `/postcodes/postcodes/${postcode.replace(/\s/g, "")}`
  )
  return {
    lat: res.data.result.latitude,
    lng: res.data.result.longitude,
  }
}

const mapToFuelStation = (raw: PetrolSpyStation): FuelStation => ({
  name: raw.name ?? "Unknown Station",
  brand: raw.brand ?? "Unknown",
  address: raw.address ?? "",
  postcode: raw.postcode ?? "",
  lat: raw.location?.latitude ?? 0,
  lng: raw.location?.longitude ?? 0,
  prices: {
    petrol: raw.prices?.E10 ?? raw.prices?.E5 ?? null,
    diesel: raw.prices?.B7 ?? null,
  },
  lastUpdated: raw.last_updated ?? new Date().toISOString(),
})


export const useFuelPrices = () => {
  const {
    setStations,
    setLoading,
    setError,
    setPostcode,
    addToHistory,
  } = useFuelStore()

  const search = async (postcode: string): Promise<void> => {
    const cleaned = postcode.trim().toUpperCase()

    if (!isValidUKPostcode(cleaned)) {
      setError("Please enter a valid UK postcode (e.g. SS1 1AA)")
      return
    }
    try {


      const { lat, lng } = await postcodeToLatLng(cleaned)
      const res = await axios.get<PetrolSpyResponse>(
        "/petrolspy/webservice/1/station/box",
        {
          params: {
            neLat: lat + 0.05,
            neLng: lng + 0.05,
            swLat: lat - 0.05,
            swLng: lng - 0.05,
          },
        }
      )
      const raw = res.data?.message?.list ?? []

     if (raw.length === 0) {
        setError("No stations found near this postcode. Try a nearby one.")
        return
      }
      const stations: FuelStation[] = raw.map(mapToFuelStation)
      setStations(stations)
      addToHistory(cleaned)

    } catch (err) {
      if (axios.isAxiosError(err) && err.response) {
        setError("An unexpected error occurred.")      
    } finally {
      // Step 10 — Always turn off loading
      setLoading(false)
    }
  }
  return { search }
}