/** @type {import('next').NextConfig} */
const nextConfig = {
  redirects() {
    return [
      { source: "/dashboard/subscription", destination: "/pricing", permanent: false },
      { source: "/dashboard/learning", destination: "/academy", permanent: false },
      ...["/login", "/signup", "/register", "/account", "/dashboard/:path*"].map(source => ({
        source, destination: "/", permanent: false,
      })),
    ];
  },
};

export default nextConfig;
