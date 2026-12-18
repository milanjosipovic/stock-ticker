export function getStockData() {
  const now = new Date();
  const hours = String(now.getHours()).padStart(2, "0");
  const minutes = String(now.getMinutes()).padStart(2, "0");
  const seconds = String(now.getSeconds()).padStart(2, "0");

  return {
    name: "QtechAI",
    sym: "QTA",
    price: (Math.random() * 3).toFixed(2),
    time: `${hours}:${minutes}:${seconds}`,
  };
}
