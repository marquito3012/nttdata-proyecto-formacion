export const config = {
    port: Number(process.env.PORT ?? 3000),
    maxUploadSizeBytes: Number(process.env.MAX_UPLOAD_SIZE_MB ?? 5) * 1024 * 1024,
};
