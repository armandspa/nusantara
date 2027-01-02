import type { NextConfig } from "next";

const nextConfig: NextConfig = {
	/* config options here */

	output: "standalone",

	experimental: {
		agentUpgrade: "security",
		agentFeedback: true,
	},
	reactCompiler: true,
	turbopack: {
		rules: {
			"*.css": {
				loaders: ["@tailwindcss/turbopack"],
				as: "*.css",
			},
		},
	},
	reactStrictMode: true,
	//  images configuration for remote patterns
	images: {
		remotePatterns: [
			{
				protocol: "http",
				hostname: "localhost",
				port: "3000",
				pathname: "/api/articles/uploads/articles/**",
			},
		],
	},
};

export default nextConfig;
