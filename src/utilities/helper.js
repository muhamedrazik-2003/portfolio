// Convert to lowercase
export const normalize = (value) => value.toLowerCase();

// Capitalize the first letter
export const capitalize = (value) =>
  value.charAt(0).toUpperCase() + value.slice(1).toLowerCase();
