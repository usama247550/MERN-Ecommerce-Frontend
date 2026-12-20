export const formatMoney = (value) => {
  const num = Number(value);
  if (Number.isNaN(num)) return "Rs 0/-";
  return `Rs ${num.toLocaleString("en-PK", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  })}/-`;
};