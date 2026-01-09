export const getCurrentTimestamp = () => {
  return new Date().toISOString();
};

export const formatCurrency = (amount, currency = 'INR') => {
  return `${currency} ${(amount / 100).toFixed(2)}`;
};

export const getRandomDelay = (min = 5000, max = 10000) => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

export const getRandomSuccess = (successRate = 0.90) => {
  return Math.random() < successRate;
};

export const sleep = (ms) => {
  return new Promise(resolve => setTimeout(resolve, ms));
};

export const parseQueryParams = (url) => {
  const params = new URL(url, 'http://localhost').searchParams;
  const result = {};
  params.forEach((value, key) => {
    result[key] = value;
  });
  return result;
};
