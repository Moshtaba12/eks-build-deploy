
import 'server-only'

import { readFile } from 'node:fs/promises'

const readSecret = async (name: string) => {
  const value = await readFile(
    `/mnt/secrets-store/${name}`,
    'utf8'
  )

  return value.trim()
}

export async function getDatabaseConfig() {
  const [
    host,
    port,
    database,
    username,
    password
  ] = await Promise.all([
    readSecret('DB_ENDPOINT'),
    readSecret('DB_PORT'),
    readSecret('DB_NAME'),
    readSecret('DB_USER'),
    readSecret('DB_PASSWORD')
  ])

  return {
    host,
    port: Number(port),
    database,
    username,
    password
  }
}
