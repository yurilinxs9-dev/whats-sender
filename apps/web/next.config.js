// A API roda na VPS atras do nginx do host, com HTTPS. O rewrite apontava para
// http://187.127.11.117:3003: login e token atravessavam a internet sem
// criptografia entre a Vercel e a VPS, e a porta 3003 ficava aberta para
// qualquer um. API_ORIGIN deixa um build local ou de preview usar outra API.
const API_ORIGIN =
  process.env.API_ORIGIN || 'https://api-disparo.gestaorm.online';

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: `${API_ORIGIN}/api/:path*`,
      },
    ];
  },
};

module.exports = nextConfig;
