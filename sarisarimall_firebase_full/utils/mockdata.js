export const MOCK_ADS = [
  { id: 1, imageUrl: "https://via.placeholder.com/250x250?text=Ad+1", linkUrl: "#", title: "Sponsored: BIGH Candles", start: "2025-01-01", end: "2026-01-01" },
  { id: 2, imageUrl: "https://via.placeholder.com/250x250?text=Ad+2", linkUrl: "#", title: "SpeedX Services", start: "2025-01-01", end: "2026-01-01" }
]

export const MOCK_SELLERS = [
  { id: "s1", name: "BIGH Trading", logo: "https://via.placeholder.com/64?text=B", banner: "https://via.placeholder.com/1200x240?text=BIGH+Trading+Store", rating: 4.8, description: "Wholesale candles and essentials." },
  { id: "s2", name: "SpeedX General", logo: "https://via.placeholder.com/64?text=S", banner: "https://via.placeholder.com/1200x240?text=SpeedX+General+Store", rating: 4.5, description: "Household goods and more." }
]

export const MOCK_PRODUCTS = [
  { id: "p1", sellerId: "s1", name: "Scented Candle", price: 150, salePrice: 120, featured: true, image: "https://via.placeholder.com/400x300?text=Scented+Candle" },
  { id: "p2", sellerId: "s1", name: "Decorative Candle", price: 200, salePrice: null, featured: true, image: "https://via.placeholder.com/400x300?text=Decorative+Candle" }
]
