import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // Cấu hình để Emotion (Material UI) hoạt động tốt với Next.js
  transpilePackages: ['@mui/material', '@mui/system', '@mui/icons-material'],
};

export default nextConfig;
