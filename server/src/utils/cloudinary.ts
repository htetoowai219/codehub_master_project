import { v2 as cloudinary } from "cloudinary";
import streamifier from "streamifier";

cloudinary.config({
  cloud_name: "dxmpgnub2",
  api_key: "418981418793822",
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export const uploadAvatar = (buffer: Buffer, userId: string) => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: "users",
        public_id: `users/${userId}/avatar`,
        overwrite: true,
        invalidate: true,
        api_key: "418981418793822",
        api_secret: process.env.CLOUDINARY_API_SECRET,
        cloud_name: "dxmpgnub2",
      },
      (error, result) => {
        if (result) resolve(result);
        else reject(error);
      },
    );

    streamifier.createReadStream(buffer).pipe(stream);
  });
};
