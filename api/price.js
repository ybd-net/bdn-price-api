export default async function handler(req, res) {
  const fakePrice = 0.1234; // 模拟价格

  res.status(200).json({
    price: fakePrice,
    updatedAt: new Date().toISOString()
  });
}
