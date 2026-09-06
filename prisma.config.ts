import path from 'node:path'
import { defineConfig } from 'prisma/config'
import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3'

const dbPath = path.join(__dirname, 'prisma', 'dev.db')

export default defineConfig({
  schema: path.join(__dirname, 'prisma', 'schema.prisma'),
  datasource: {
    url: `file:${dbPath}`,
  },
  migrate: {
    async adapter() {
      return new PrismaBetterSqlite3({
        url: `file:${dbPath}`,
      })
    },
  },
})
