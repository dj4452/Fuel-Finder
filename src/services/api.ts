const API_BASE_URL = "https://www.fuel-finder.service.gov.uk"
const TOKEN_ENDPOINT = "/api/v1/oauth/generate_access_token"
const PFS_PRICES_ENDPOINT = "/api/v1/pfs/fuel-prices"

// Step 1 — Get Token
const getToken = async (): Promise<string> => {
  const response = await fetch(`${API_BASE_URL}${TOKEN_ENDPOINT}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      "User-Agent": "FuelPricesUK/1.0"
    },
    body: new URLSearchParams({
      grant_type: "client_credentials",
      client_id: "47FnwSSOpMDMANPhHwfYDkt2VPf338cc",
      client_secret: "gVejIR9hecFl7D8UYB0X3xkh2vCMH07w12qKBVktZtpGBLjFkCmZwsokm02Pa4dH",
    })
  })

  const data = await response.json()
  return data.access_token
}

// Step 2 — Get Fuel Prices
export const getFuelPrices = async () => {
  const token = await getToken()

  const response = await fetch(`${API_BASE_URL}${PFS_PRICES_ENDPOINT}`, {
    method: "GET",
    headers: {
      "Authorization": `Bearer ${token}`,
      "User-Agent": "FuelPricesUK/1.0"
    }
  })

  const data = await response.json()
  return data
}