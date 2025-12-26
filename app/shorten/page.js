"use client";
import { useState, useEffect } from "react";

export default function Shorten() {
  const [mounted, setMounted] = useState(false);
  const [url, setUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    setMounted(true);
  }, []);

  const generate = async () => {
    setMessage("Processing...");
    
    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          url: url,
          shortUrl: shortUrl,
        }),
      });

      if (!response.ok) {
        setMessage(`Error: ${response.status} ${response.statusText}`);
        return;
      }

      const result = await response.json();
      
      if (result.success) {
        setMessage(`Success! Your short URL: http://localhost:3000/${shortUrl}`);
        setUrl("");
        setShortUrl("");
      } else {
        setMessage(`Error: ${result.message}`);
      }
      
    } catch (error) {
      setMessage(`Error: ${error.message}`);
      console.error("Full error:", error);
    }
  };

  if (!mounted) return null;

  return (
    <div className="mx-auto max-w-lg bg-purple-100 my-16 p-8 rounded-lg">
      <h1 className="font-bold text-2xl mb-4">Generate Short URLs</h1>
      
      <div className="flex flex-col gap-3">
        <input
          type="text"
          value={url}
          className="p-3 rounded border"
          placeholder="Enter Your URL (e.g., https://google.com)"
          onChange={(e) => setUrl(e.target.value)}
        />

        <input
          type="text"
          value={shortUrl}
          className="p-3 rounded border"
          placeholder="Short URL name (e.g., google)"
          onChange={(e) => setShortUrl(e.target.value)}
        />

        <button
          onClick={generate}
          className="bg-purple-500 text-white p-3 rounded font-bold hover:bg-purple-600"
        >
          Generate
        </button>
      </div>

      {message && (
        <div className="mt-4 p-4 bg-white rounded">
          <p className="text-sm">{message}</p>
        </div>
      )}
    </div>
  );
}