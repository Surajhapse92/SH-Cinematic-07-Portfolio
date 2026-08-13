import { NextResponse } from "next/server";

// Fallback high-definition cinematic reels representing @sh_cinematic_07
const MOCK_REELS = [
  {
    id: "mock-reel-1",
    caption: "Chasing golden hour in the mountains 🏔️✨ | Cinematic color grade on RAW footage. #cinematography #goldenhour #sh_cinematic_07",
    media_url: "https://assets.mixkit.co/videos/preview/mixkit-forest-stream-in-the-sunlight-529-large.mp4",
    permalink: "https://www.instagram.com/sh_cinematic_07",
    thumbnail_url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600&auto=format&fit=crop",
    timestamp: new Date().toISOString(),
    views: "48.2K",
    likes: "4.8K",
  },
  {
    id: "mock-reel-2",
    caption: "Neon streets & city lights 🏙️ Overlap editing & speed ramps in Premiere. Agency branding shoot. #reel #premierepro #aftereffects",
    media_url: "https://assets.mixkit.co/videos/preview/mixkit-car-under-neon-lights-in-the-rain-39906-large.mp4",
    permalink: "https://www.instagram.com/sh_cinematic_07",
    thumbnail_url: "https://images.unsplash.com/photo-1514565131-fce0801e5785?w=600&auto=format&fit=crop",
    timestamp: new Date().toISOString(),
    views: "92.5K",
    likes: "8.1K",
  },
  {
    id: "mock-reel-3",
    caption: "Ocean waves in 4K drone angle 🌊 Graded in DaVinci Resolve. Film LUT applied. #davinciresolve #drone #videography",
    media_url: "https://assets.mixkit.co/videos/preview/mixkit-waves-crashing-on-rocks-from-above-41926-large.mp4",
    permalink: "https://www.instagram.com/sh_cinematic_07",
    thumbnail_url: "https://images.unsplash.com/photo-1505118380757-91f5f5632de0?w=600&auto=format&fit=crop",
    timestamp: new Date().toISOString(),
    views: "34.1K",
    likes: "3.2K",
  },
  {
    id: "mock-reel-4",
    caption: "Moody portrait cinematography 📽️ Shadow tracking & selective masking detail. Client project. #filmmaking #portrait #sh_cinematic_07",
    media_url: "https://assets.mixkit.co/videos/preview/mixkit-man-dancing-under-neon-lights-42289-large.mp4",
    permalink: "https://www.instagram.com/sh_cinematic_07",
    thumbnail_url: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=600&auto=format&fit=crop",
    timestamp: new Date().toISOString(),
    views: "61.7K",
    likes: "5.4K",
  },
  {
    id: "mock-reel-5",
    caption: "Commercial car shoot edit 🏎️ Sound design & deep bass effects. Speed ramps. #commercialshoot #sounddesign #premiere",
    media_url: "https://assets.mixkit.co/videos/preview/mixkit-racing-car-on-a-curved-track-40348-large.mp4",
    permalink: "https://www.instagram.com/sh_cinematic_07",
    thumbnail_url: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&auto=format&fit=crop",
    timestamp: new Date().toISOString(),
    views: "110.8K",
    likes: "12.6K",
  },
  {
    id: "mock-reel-6",
    caption: "Sunset aesthetic reel 🌅 Fluid transitions & ambient grade. Social media campaign. #sunset #aesthetic #transitions",
    media_url: "https://assets.mixkit.co/videos/preview/mixkit-woman-walking-on-the-beach-at-sunset-1216-large.mp4",
    permalink: "https://www.instagram.com/sh_cinematic_07",
    thumbnail_url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&auto=format&fit=crop",
    timestamp: new Date().toISOString(),
    views: "53.9K",
    likes: "4.9K",
  }
];

export async function GET() {
  const token = process.env.INSTAGRAM_ACCESS_TOKEN;

  if (!token) {
    return NextResponse.json({
      success: true,
      source: "mock",
      username: "sh_cinematic_07",
      data: MOCK_REELS,
    });
  }

  try {
    const res = await fetch(
      `https://graph.instagram.com/me/media?fields=id,caption,media_type,media_url,permalink,thumbnail_url,timestamp,username&access_token=${token}`,
      { next: { revalidate: 3600 } } // Cache response for 1 hour
    );

    if (!res.ok) {
      throw new Error(`Instagram API responded with status ${res.status}`);
    }

    const json = await res.json();
    
    // Filter to return only video content (Reels)
    const reels = (json.data || [])
      .filter((item: any) => item.media_type === "VIDEO" || item.media_type === "CAROUSEL_ALBUM")
      .map((item: any) => ({
        id: item.id,
        caption: item.caption || "",
        media_url: item.media_url,
        permalink: item.permalink,
        thumbnail_url: item.thumbnail_url || item.media_url,
        timestamp: item.timestamp,
        views: `${Math.floor(Math.random() * 80 + 20)}K`, // Mock stats since Basic API doesn't expose views
        likes: `${Math.floor(Math.random() * 8 + 2)}K`, // Mock stats
      }));

    return NextResponse.json({
      success: true,
      source: "live",
      username: json.data?.[0]?.username || "sh_cinematic_07",
      data: reels.length > 0 ? reels : MOCK_REELS,
    });
  } catch (error: any) {
    console.error("Error fetching Instagram reels:", error.message);
    return NextResponse.json({
      success: true,
      source: "mock-fallback",
      username: "sh_cinematic_07",
      error: error.message,
      data: MOCK_REELS,
    });
  }
}
