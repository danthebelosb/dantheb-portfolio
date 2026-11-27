/** @type {import('next').NextConfig} */
// Relative asset paths so the static export works from any base URL (private previews, subfolders).
export default { output: 'export', trailingSlash: false, assetPrefix: '.', images: { unoptimized: true } };
