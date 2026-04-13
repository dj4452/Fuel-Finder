// src/types/index.ts
export interface FuelStation {
    name: string         
    brand: string          
    address: string       
    postcode: string     
    lat: number            
    lng: number            
    prices: {
    petrol: number | null  
    diesel: number | null  
    }
    lastUpdated: string   
}
export type FuelType = "petrol" | "diesel"

export interface FuelStore {
  stations: FuelStation[]    
  fuelType: FuelType         
  postcode: string           
  isLoading: boolean         
  error: string | null      
  searchHistory: string[]  

  setStations: (stations: FuelStation[]) => void
  setFuelType: (fuelType: FuelType) => void
  setPostcode: (postcode: string) => void
  setLoading: (isLoading: boolean) => void
  setError: (error: string | null) => void
  addToHistory: (postcode: string) => void
}

export interface PetrolSpyStation {
    name?: string
    brand?: string
    address?: string
    postcode?:string
    location?: {
        latitude: number
        longitude: number
    }
    prices?: {
        E10?: number
        E5?: number
        B7?: number
    }
    last_updated?: string
}

export interface PetrolSpyResponse {
    message: any
    status: number
    result: {
        postcode: string
        latitube: number
        longitude: number
        stations: PetrolSpyStation[]
    }  
}

export interface PostcodeResponse {
    status: number
    result: {
        postcode: string
        latitude: number
        longitude: number
    }
}