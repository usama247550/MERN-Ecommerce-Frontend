export const formatProductName = (name) => {
  if (!name || typeof name !== "string") return "";
  return name
    .replace(/_/g, " ")
    .replace(/-/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/\b\w/g, (char) => char.toUpperCase());
};