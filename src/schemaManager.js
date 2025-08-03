export function storeSchema(schemaData, storageKey = "schemaData") {
  if (typeof localStorage !== "undefined") {
    localStorage.setItem(storageKey, JSON.stringify(schemaData))
  } else {
    console.warn("Local storage is not available")
  }
}

export function downloadSchemaFile(schemaData, fileName = "schemas.json") {
  const blob = new Blob([JSON.stringify(schemaData, null, 2)], {
    type: "application/json",
  })
  const link = document.createElement("a")
  link.href = URL.createObjectURL(blob)
  link.download = fileName
  link.click()
  URL.revokeObjectURL(link.href)
}
