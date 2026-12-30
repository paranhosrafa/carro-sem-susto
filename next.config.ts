import type { NextConfig } from 'next'

const config: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [{
      source: '/:path*',
      headers: [
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'X-Frame-Options', value: 'DENY' },
        // O endereço do pedido não pode vazar para outros sites.
        { key: 'Referrer-Policy', value: 'strict-origin' },
      ],
    }]
  },
}
export default config
