/** @type {import('next').NextConfig} */
const nextConfig = {  
    output: "export",  // for static export   
  images: {
    unoptimized: true,   // required when using output: export
  },
};

export default nextConfig;
