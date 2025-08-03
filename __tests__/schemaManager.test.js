// tests/schemaManager.test.js
const { storeSchema, downloadSchemaFile } = require("../src/schemaManager")

describe("storeSchema", () => {
  beforeEach(() => {
    global.localStorage = {
      setItem: jest.fn(),
    }
  })

  it("should store schema data in local storage", () => {
    const schemaData = { User: { name: "string", age: "number" } }
    storeSchema(schemaData, "testSchema")
    expect(global.localStorage.setItem).toHaveBeenCalledWith(
      "testSchema",
      JSON.stringify(schemaData)
    )
  })

  it("should warn if local storage is unavailable", () => {
    delete global.localStorage
    const consoleSpy = jest.spyOn(console, "warn").mockImplementation()
    storeSchema({ User: { name: "string" } })

    expect(consoleSpy).toHaveBeenCalledWith("Local storage is not available")
    consoleSpy.mockRestore()
  })
})

describe("downloadSchemaFile", () => {
  beforeEach(() => {
    global.URL.createObjectURL = jest.fn(() => "blob:http://localhost/file")
    document.createElement = jest.fn(() => ({
      href: "",
      download: "",
      click: jest.fn(),
    }))
  })

  it("should create and download a schema file", () => {
    const schemaData = { User: { name: "string", age: "number" } }
    const link = document.createElement("a")

    downloadSchemaFile(schemaData, "testSchema.json")

    expect(global.URL.createObjectURL).toHaveBeenCalled()
    expect(link.download).toBe("testSchema.json")
    expect(link.click).toHaveBeenCalled()
  })
})
