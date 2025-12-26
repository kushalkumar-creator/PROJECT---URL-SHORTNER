import { redirect, notFound } from "next/navigation";
import clientPromise from "@/lib/mongodb";

export const dynamic = "force-dynamic";

export default async function ShortUrlPage({ params }) {
  const { shortUrl } = params;

  const blockedRoutes = [
    "_next",
    "api",
    "favicon.ico",
    "about",
    "contact",
    "shorten",
    "fonts",
    "public",
    "node_modules",
    ".next",
    "components",
  ];

  if (blockedRoutes.includes(shortUrl)) {
    notFound();
  }

  const client = await clientPromise;
  const db = client.db("bitlinks");
  const collection = db.collection("url");

  const doc = await collection.findOne({ shortUrl });

  if (!doc?.url) {
    notFound();
  }

  if (!/^https?:\/\//i.test(doc.url)) {
    notFound();
  }

  redirect(doc.url);
}
