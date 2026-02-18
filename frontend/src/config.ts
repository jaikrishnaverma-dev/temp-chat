const config = {
    // Logic to determine API URL based on environment
    getApiUrl: () => {
        // Check if running in development mode (npm start)
        if (process.env.NODE_ENV === 'development') {
            // In development, React runs on port 3000, but PHP backend runs on XAMPP (usually port 80)
            // We need to point to the XAMPP server
            return 'http://localhost/couples-chat-app/backend';
        }

        // In production (built/deployed), frontend and backend are on the same server
        // So we can use a relative path or the current origin
        // Assuming the structure is:
        // root/
        //   index.html (frontend)
        //   backend/ (PHP files)
        return `${window.location.origin}/backend`;
    },

    // Helper to construct full API endpoints
    getEndpoint: (path: string) => {
        const baseUrl = config.getApiUrl();
        // Ensure no double slashes
        const cleanPath = path.startsWith('/') ? path.slice(1) : path;
        const cleanBase = baseUrl.endsWith('/') ? baseUrl.slice(0, -1) : baseUrl;
        return `${cleanBase}/${cleanPath}`;
    },

    // Helper to construct media URLs
    getMediaUrl: (path: string) => {
        if (!path) return '';
        if (path.startsWith('http')) return path; // Already absolute URL
        if (path.startsWith('blob:')) return path; // Blob URL

        // In development, prepend localhost origin because frontend is on port 3000
        if (process.env.NODE_ENV === 'development') {
            // Check if path starts with slash
            const cleanPath = path.startsWith('/') ? path : `/${path}`;
            return `http://localhost${cleanPath}`;
        }

        // In production, root-relative path works fine
        return path;
    }
};

export default config;
