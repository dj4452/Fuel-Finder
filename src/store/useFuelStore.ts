import { create } from "zustand"
import type { FuelStore } from "../types"
import { getFuelPrices } from "../services/api"

export const useFuelStore = create<FuelStore>((set) => ({
  stations: [],
  fuelType: "petrol",
  postcode: "",
  isLoading: false,
  error: null,
  searchHistory: [],

  setStations: (stations) => set({ stations }),
  setFuelType: (fuelType) => set({ fuelType }),
  setPostcode: (postcode) => set({ postcode }),
  setLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error }),
  addToHistory: (p) =>
    set((state) => ({
      searchHistory: [
        p,
        ...state.searchHistory.filter((h) => h !== p),
      ].slice(0, 5), // keep last 5 unique searches
    })),


  fetchStations: async () => {
  set({ isLoading: true, error: null })
  try {
    const data = await getFuelPrices()
    set({ stations: data, isLoading: false })
  } catch (err) {
    set({ error: "Failed to fetch prices", isLoading: false })
  }
}
}))


