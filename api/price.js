export default async function handler(req, res) {
  try {
    const response = await fetch('https://api.dexscreener.com/latest/dex/pairs/bsc/0xdec3b551cdBBacdba8C0Adcf19698b19EFCf0564');
    
    if (!response.ok) {
      return res.status(500).json({ error: 'Failed to fetch price' });
    }

    const data = await response.json();
    const price = data.pairs?.[0]?.priceUsd;

    if (!price) {
      return res.status(500).json({ error: 'Price not found' });
    }

    res.setHeader('Access-Control-Allow-Origin', '*');
    res.status(200).json({ price });
  } catch (error) {
    res.status(500).json({ error: 'Fetch failed', details: error.message });
  }
}
