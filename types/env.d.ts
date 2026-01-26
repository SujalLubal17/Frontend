declare namespace NodeJS {
    interface ProcessEnv {
        NEXT_PUBLIC_API_URL: string;
        NEXT_PUBLIC_SITE_URL: string;
        NEXT_PUBLIC_SITE_NAME: string;
        NEXT_PUBLIC_SITE_DESCRIPTION: string;
        NEXT_PUBLIC_DEFAULT_OG_IMAGE: string;
        NEXT_PUBLIC_TWITTER_HANDLE: string;
        JWT_ACCESS_SECRET: string;
        JWT_REFRESH_SECRET: string;
        ACCESS_TOKEN_EXPIRES_IN: string;
        REFRESH_TOKEN_EXPIRES_IN: string;
        NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME: string;
        NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET: string;
        DATABASE_URL?: string;

        // Seed and Admin vars
        ADMIN_EMAIL?: string;
        ADMIN_PASSWORD?: string;
        ADMIN_NAME?: string;
    }
}
