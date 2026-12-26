import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const IMAGE_MAP: Record<string, string> = {
  "hero-farm.jpg":
    "C:\\Users\\UPL\\.gemini\\antigravity\\brain\\859b59bc-2448-43f7-b20c-9a6eed5ec537\\hero_farm_1797874735636.jpg",
  "about-lab.jpg":
    "C:\\Users\\UPL\\.gemini\\antigravity\\brain\\859b59bc-2448-43f7-b20c-9a6eed5ec537\\about_lab_1797874740830.jpg",
  "crop-protection.jpg":
    "C:\\Users\\UPL\\.gemini\\antigravity\\brain\\859b59bc-2448-43f7-b20c-9a6eed5ec537\\crop_protection_1797874733991.jpg",
  "bio-growth.jpg":
    "C:\\Users\\UPL\\.gemini\\antigravity\\brain\\859b59bc-2448-43f7-b20c-9a6eed5ec537\\bio_growth_1797874737219.jpg",
  "cat-herbicides.jpg":
    "C:\\Users\\UPL\\.gemini\\antigravity\\brain\\859b59bc-2448-43f7-b20c-9a6eed5ec537\\weed_free_soybean_cotton_field_1797878220321.jpg",
  "cat-insecticides.jpg":
    "C:\\Users\\UPL\\.gemini\\antigravity\\brain\\859b59bc-2448-43f7-b20c-9a6eed5ec537\\healthy_chilli_tomato_crops_1797878221663.jpg",
  "cat-biologicals.jpg":
    "C:\\Users\\UPL\\.gemini\\antigravity\\brain\\859b59bc-2448-43f7-b20c-9a6eed5ec537\\seedlings_organic_soil_macro_1797878219852.jpg",
  "cat-pgr.jpg":
    "C:\\Users\\UPL\\.gemini\\antigravity\\brain\\859b59bc-2448-43f7-b20c-9a6eed5ec537\\orchard_pgr_blossoms_fruit_1797878219639.jpg",
  "contact-support.jpg":
    "C:\\Users\\UPL\\.gemini\\antigravity\\brain\\859b59bc-2448-43f7-b20c-9a6eed5ec537\\agronomist_farmer_handshake_field_1797879698804.jpg",
  "logo.png":
    "C:\\Users\\UPL\\.gemini\\antigravity\\brain\\859b59bc-2448-43f7-b20c-9a6eed5ec537\\.user_uploaded\\media_1797874701677_487239fc.png",
  "cta-3d.jpg":
    "C:\\Users\\UPL\\.gemini\\antigravity\\brain\\859b59bc-2448-43f7-b20c-9a6eed5ec537\\agritech_dealership_banner_1797965290167.jpg",
  "pack-herbicide.jpg":
    "C:\\Users\\UPL\\.gemini\\antigravity\\brain\\859b59bc-2448-43f7-b20c-9a6eed5ec537\\agrochemical_herbicide_bottle_1798309826709.jpg",
  "pack-fungicide.jpg":
    "C:\\Users\\UPL\\.gemini\\antigravity\\brain\\859b59bc-2448-43f7-b20c-9a6eed5ec537\\fungicide_pouch_1kg_1798309831227.jpg",
  "pack-biostimulant.jpg":
    "C:\\Users\\UPL\\.gemini\\antigravity\\brain\\859b59bc-2448-43f7-b20c-9a6eed5ec537\\mycorrhiza_bio_stimulant_pouch_v2_1798309847500.jpg",
  "pack-insecticide.jpg":
    "C:\\Users\\UPL\\.gemini\\antigravity\\brain\\859b59bc-2448-43f7-b20c-9a6eed5ec537\\hyganic_insecticide_bottle_1798309890892.jpg",
  "mfg-ec.jpg":
    "C:\\Users\\UPL\\.gemini\\antigravity\\brain\\859b59bc-2448-43f7-b20c-9a6eed5ec537\\golden_amber_ec_flasks_1798310981608.jpg",
  "mfg-wdg.jpg":
    "C:\\Users\\UPL\\.gemini\\antigravity\\brain\\859b59bc-2448-43f7-b20c-9a6eed5ec537\\wdg_granules_petri_dish_1798310984563.jpg",
  "mfg-wp.jpg":
    "C:\\Users\\UPL\\.gemini\\antigravity\\brain\\859b59bc-2448-43f7-b20c-9a6eed5ec537\\wettable_powder_lab_bowl_1798310982279.jpg",
  "mfg-sc.jpg":
    "C:\\Users\\UPL\\.gemini\\antigravity\\brain\\859b59bc-2448-43f7-b20c-9a6eed5ec537\\milky_white_suspension_concentrate_beaker_1798311026916.jpg",
  "parallax-harvest.jpg":
    "C:\\Users\\UPL\\.gemini\\antigravity\\brain\\859b59bc-2448-43f7-b20c-9a6eed5ec537\\sustainable_agriculture_sunrise_hero_1798311899354.jpg",
};

function syncAllImagesToPublic() {
  const publicDir = path.join(process.cwd(), "public", "images");
  for (const [name, src] of Object.entries(IMAGE_MAP)) {
    const dest = path.join(publicDir, name);
    if (fs.existsSync(src) && !fs.existsSync(dest)) {
      fs.mkdirSync(publicDir, { recursive: true });
      fs.copyFileSync(src, dest);
    }
  }
}

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ filename: string }> }
) {
  syncAllImagesToPublic();
  const { filename } = await context.params;
  const publicPath = path.join(process.cwd(), "public", "images", filename);
  const sourcePath = fs.existsSync(publicPath)
    ? publicPath
    : IMAGE_MAP[filename];

  if (!sourcePath || !fs.existsSync(sourcePath)) {
    return new NextResponse("Image not found", { status: 404 });
  }

  const fileBuffer = fs.readFileSync(sourcePath);
  const contentType = filename.endsWith(".png") ? "image/png" : "image/jpeg";
  return new NextResponse(fileBuffer, {
    status: 200,
    headers: {
      "Content-Type": contentType,
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
