/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',      // produces the out/ folder Firebase Hosting needs
  images: {
    unoptimized: true,   // required when using output: export
  },
};

export default nextConfig;
