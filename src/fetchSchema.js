import axios from "axios"

export async function fetchSchema(url) {
  try {
    const response = await axios.get(url)
    return response.data.schemas
  } catch (error) {
    console.error("Error fetching schema:", error)
    throw new Error("Could not fetch schema data")
  }
}
