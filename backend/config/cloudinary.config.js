import { v2 as cloudinary } from "cloudinary";

export const uploadImage = async (imageUrl, publicId) => {
    try {
        cloudinary.config({
            cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
            api_key: process.env.CLOUDINARY_API_KEY,
            api_secret: process.env.CLOUDINARY_SECRET_KEY,
            secure: true
        });
        if (!imageUrl) {
            return null
        }
        let uploadResult = await cloudinary.uploader.upload(imageUrl, { public_id: publicId, folder: "wildlife", resource_type: "image" });
        return { imageUrl: uploadResult.secure_url, publicId: uploadResult.public_id };
    } catch (error) {
        console.error("Error while configuring cloudinary", error);
        throw error
    }
}