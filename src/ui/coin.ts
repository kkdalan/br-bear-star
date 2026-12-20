import "./coin.css";

// All balances, offers and receipts share the same coin, including the offline build.
export function coinAmount(value: number) {
  const amount = document.createElement("span");
  amount.className = "coin-amount";
  const icon = document.createElement("span");
  icon.setAttribute("role", "img");
  icon.setAttribute("aria-label", "金幣");
  amount.append(icon, value.toLocaleString("zh-TW"));
  return amount;
}
