export const saveToLocal = (key, data) => {
  localStorage.setItem(key, JSON.stringify(data));
};

export const getFromLocal = (key, fallback = []) => {
  const item = localStorage.getItem(key);
  return item ? JSON.parse(item) : fallback;
};
