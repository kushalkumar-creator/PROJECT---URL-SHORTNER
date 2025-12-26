// bitlinks/app/api/generate/route.js
import clientPromise from "@/lib/mongodb";

export async function POST(request) {
  try {
    const body = await request.json();
    
    // Validate input
    if (!body.url || !body.shortUrl) {
      return Response.json({
        success: false,
        error: true,
        message: "Both URL and short URL are required"
      });
    }

    let fullUrl = body.url.trim();
    const shortUrl = body.shortUrl.trim();

    // Validate short URL format (no special characters, spaces, etc.)
    if (!/^[a-zA-Z0-9_-]+$/.test(shortUrl)) {
      return Response.json({
        success: false,
        error: true,
        message: "Short URL can only contain letters, numbers, hyphens and underscores"
      });
    }

    // Add protocol if missing
    if (!fullUrl.startsWith('http://') && !fullUrl.startsWith('https://')) {
      fullUrl = 'https://' + fullUrl;
    }

    // Validate URL format
    try {
      new URL(fullUrl);
    } catch (e) {
      return Response.json({
        success: false,
        error: true,
        message: "Invalid URL format. Please enter a valid URL (e.g., google.com or https://google.com)"
      });
    }

    const client = await clientPromise;
    const db = client.db("bitlinks");
    const collection = db.collection("url");

    // Check if the short URL already exists
    const existingDoc = await collection.findOne({ shortUrl: shortUrl });
    
    if (existingDoc) {
      return Response.json({
        success: false,
        error: true,
        message: "This short URL already exists! Please choose a different one."
      });
    }

    // Insert the new document
    const result = await collection.insertOne({
      url: fullUrl,
      shortUrl: shortUrl,
      createdAt: new Date()
    });

    console.log("Inserted document:", result);

    return Response.json({
      success: true,
      error: false,
      message: "URL Generated Successfully!"
    });

  } catch (error) {
    console.error("API Error:", error);
    return Response.json({
      success: false,
      error: true,
      message: "Server error occurred"
    });
  }
}