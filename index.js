import { getStockData } from "./fakeStockAPI.js";

let prevPrice = null;

function renderStockTicker(stockData) {
  const stockDisplayName = document.getElementById("name");
  const stockDisplaySymbol = document.getElementById("symbol");
  const stockDisplayPrice = document.getElementById("price");
  const stockDisplayPriceIcon = document.getElementById("price-icon");
  const stockDisplayTime = document.getElementById("time");

  const { name, sym, price, time } = stockData;

  const currentPrice = Number(price);

  let priceDirectionIcon = "";
  if (prevPrice !== null) {
    if (currentPrice > prevPrice) {
      priceDirectionIcon = "green.svg";
    } else if (currentPrice < prevPrice) {
      priceDirectionIcon = "red.svg";
    } else {
      priceDirectionIcon = "grey.svg";
    }
  }

  stockDisplayName.innerText = name;
  stockDisplaySymbol.innerText = sym;
  stockDisplayPrice.innerText = price;
  stockDisplayTime.innerText = time;

  if (stockDisplayPriceIcon && priceDirectionIcon) {
    stockDisplayPriceIcon.innerHTML = `<img src="svg/${priceDirectionIcon}" alt="price direction" />`;
  }

  prevPrice = currentPrice;
}

renderStockTicker(getStockData());

setInterval(() => {
  renderStockTicker(getStockData());
}, 1500);
