import type { LoaderFunction } from '@remix-run/node'
import { imageLoader, MemoryCache } from '@udisc/remix-image/server'

const config = {
  selfUrl: 'http://localhost:5173',
  cache: new MemoryCache()
}

export const loader: LoaderFunction = ({ request }) => {
  return imageLoader(config, request)
}
