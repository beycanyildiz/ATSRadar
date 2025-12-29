/** @type {import('next').NextConfig} */
const nextConfig = {
    // Enable experimental features
    // Bu ayar pdf-parse'ın Next.js tarafından bozulmasını engeller
    experimental: {
        serverComponentsExternalPackages: ["mongoose", "pdf-parse"],
    },

    // Image domains for external images
    images: {
        remotePatterns: [
            {
                protocol: "https",
                hostname: "lh3.googleusercontent.com",
            },
            {
                protocol: "https",
                hostname: "storage.googleapis.com",
            },
        ],
    },

    // Webpack configuration for Node.js modules
    webpack: (config, { isServer }) => {
        if (!isServer) {
            // Don't resolve 'fs' module on the client to prevent this error on build
            config.resolve.fallback = {
                ...config.resolve.fallback,
                fs: false,
                net: false,
                tls: false,
                crypto: false,
                path: false,
                stream: false,
                zlib: false,
            };
            
            // Fix for react-pdf/pdfjs-dist
            config.resolve.alias = {
                ...config.resolve.alias,
                canvas: false,
            };
        } else {
            // Mark pdf-parse as external for server-side to prevent bundling
            // Next.js'in kendi externals yapılandırmasını koruyarak pdf-parse'ı ekliyoruz
            const existingExternals = config.externals || [];
            
            // Fonksiyon tabanlı externals handler
            const pdfParseExternal = ({ request }, callback) => {
                if (request === "pdf-parse" || request?.includes("pdf-parse")) {
                    return callback(null, `commonjs ${request}`);
                }
                // Diğer externals için varsayılan davranış
                if (typeof existingExternals === 'function') {
                    return existingExternals({ request }, callback);
                }
                callback();
            };
            
            config.externals = Array.isArray(existingExternals) 
                ? [...existingExternals, pdfParseExternal]
                : [existingExternals, pdfParseExternal];
        }

        // Ignore canvas which is an optional dependency of pdf-parse but causes issues
        config.resolve.alias.canvas = false;

        return config;
    },
};

export default nextConfig;
