/** @type {import('next').NextConfig} */
// Production (Vercel/Netlify): normal absolute /_next paths.
// PREVIEW=1 (private preview): relative assets so the export works from any base URL.
const preview = process.env.PREVIEW === '1';
export default { output: 'export', trailingSlash: false, ...(preview ? { assetPrefix: '.' } : {}), images: { unoptimized: true } };
