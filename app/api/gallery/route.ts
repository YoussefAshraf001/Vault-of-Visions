import { NextResponse } from "next/server";
import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME!,
  api_key: process.env.CLOUDINARY_API_KEY!,
  api_secret: process.env.CLOUDINARY_API_SECRET!,
});

export async function GET() {
  try {
    const { folders } = await cloudinary.api.sub_folders("VaultsOfVisions");

    const folderData = await Promise.all(
      folders.map(async (folder: any) => {
        const prefix = `VaultsOfVisions/${folder.name}`;
        console.log("🔍 Searching in:", prefix);

        try {
          const { resources } = await cloudinary.api.resources({
            type: "upload",
            prefix,
            max_results: 100,
          });

          // Try to find a file that includes “poster” in the name
          const poster = resources.find((r: any) =>
            r.public_id.toLowerCase().includes("poster")
          );

          const thumbnail =
            poster?.secure_url || resources[0]?.secure_url || null;

          console.log(
            `📁 ${folder.name}: ${
              thumbnail ? "✅ Found thumbnail" : "⚠️ No images found"
            }`
          );

          return {
            name: folder.name,
            path: folder.path,
            thumbnail,
          };
        } catch (err) {
          console.error(`❌ Error fetching ${folder.name}:`, err);
          return { name: folder.name, path: folder.path, thumbnail: null };
        }
      })
    );

    return NextResponse.json(folderData);
  } catch (error: any) {
    console.error("Cloudinary fetch error:", error);
    return NextResponse.json(
      { error: "Failed to fetch folders", details: error.message },
      { status: 500 }
    );
  }
}
