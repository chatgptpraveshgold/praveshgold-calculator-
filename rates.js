const GOOGLE_SCRIPT_URL = process.env.GOOGLE_SCRIPT_URL;
const AUTH_KEY = "pg_secret_123";

export default async function handler(req, res) {
  // 1. Basic Security: Check for API Key
  const { key } = req.query;

  if (key !== AUTH_KEY) {
    return res.status(401).json({ error: "Unauthorized: Invalid or missing API key" });
  }

  try {
    // 2. Add Caching Headers
    // s-maxage=300: Cache on Vercel Edge for 5 minutes
    // stale-while-revalidate: Serve stale content while fetching fresh data in background
    res.setHeader('Cache-Control', 's-maxage=300, stale-while-revalidate');

    // 3. Fetch data from Google Apps Script
    const response = await fetch(GOOGLE_SCRIPT_URL);

    if (!response.ok) {
      throw new Error(`Google Script returned ${response.status}`);
    }

    const data = await response.json();

    // 4. Return the data to the frontend
    return res.status(200).json(data);

  } catch (error) {
    console.error("API Error:", error);
    return res.status(500).json({ error: "Failed to fetch gold rates" });
  }
}
