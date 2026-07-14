const nextConfig = {
  /* config options here */
    async rewrites() {
        return [
            {
                source: '/api/spring/:path*',
                destination: `${process.env.SPRING_URL}/api/:path*`,
            },
            {
                source: '/api/estimator/:path*',
                destination: `${process.env.ESTIMATOR_URL}/api/:path*`,
            }
        ]
    }
};

export default nextConfig;
