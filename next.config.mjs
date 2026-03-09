/** @type {import('next').NextConfig} */
const nextConfig = {  
    output: "export",  // for static export   
  images: {
    unoptimized: true,   // required when using output: export
  domains: ['res.cloudinary.com'],// allow cloudinary images
  },
};

export default nextConfig;
