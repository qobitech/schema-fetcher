# Dynamic Schema Fetcher

[![1.0.0](https://badge.fury.io/js/schema-fetcher.svg)](https://badge.fury.io/js/schema-fetcher)
[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

A library for dynamically fetching and managing schema data across frameworks.

## Installation

```bash
npm install schema-fetcher
```

Usage

## Basic Setup

```bash
import schemaFetcher from 'schema-fetcher'

async function initSchema() {
  const schema = await schemaFetcher.fetchSchema('http://localhost:3000/api-docs/json')
  schemaFetcher.storeSchema(schema)
}

initSchema()
```

## Download Schema

```bash
schemaFetcher.downloadSchemaFile(schema)
```

## Examples

See examples in the examples directory for React and Vue.

```bash

```

React

```bash
import React, { useEffect, useState } from 'react'
import schemaFetcher from 'schema-fetcher'

const SchemaComponent = () => {
  const [schema, setSchema] = useState(null)

  useEffect(() => {
    async function loadSchema() {
      const data = await schemaFetcher.fetchSchema('http://localhost:3000/api-docs/json')
      schemaFetcher.storeSchema(data)
      setSchema(data)
    }
    loadSchema()
  }, [])

  return schema ? <pre>{JSON.stringify(schema, null, 2)}</pre> : <p>Loading schema...</p>
}

export default SchemaComponent
```

Vue

```bash
<template>
  <div>
    <pre v-if="schema">{{ schema }}</pre>
    <button @click="downloadSchema">Download Schema</button>
  </div>
</template>

<script>
import schemaFetcher from 'schema-fetcher'

export default {
  data() {
    return {
      schema: null
    }
  },
  async mounted() {
    this.schema = await schemaFetcher.fetchSchema('http://localhost:3000/api-docs/json')
    schemaFetcher.storeSchema(this.schema)
  },
  methods: {
    downloadSchema() {
      schemaFetcher.downloadSchemaFile(this.schema)
    }
  }
}
</script>
```

## License

This project is licensed under the MIT License.

## Contact

For issues, questions, or contributions, please reach out to edekobifrank@gmail.com
