// tests/fetchSchema.test.js
const axios = require("axios")
const { fetchSchema } = require("../src/fetchSchema")

jest.mock("axios")

describe("fetchSchema", () => {
  it("should fetch schema data successfully", async () => {
    const schemaData = { schemas: { User: { name: "string", age: "number" } } }
    axios.get.mockResolvedValue({ data: schemaData })

    const result = await fetchSchema("http://localhost:3000/api-docs/json")
    expect(result).toEqual(schemaData.schemas)
  })

  it("should throw an error if the API call fails", async () => {
    axios.get.mockRejectedValue(new Error("Network Error"))

    await expect(
      fetchSchema("http://localhost:3000/api-docs/json")
    ).rejects.toThrow("Could not fetch schema data")
  })
})
