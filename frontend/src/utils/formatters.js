export const formatCurrency = (amount, currency = 'INR') => {
  const rupeeAmount = amount / 100;
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency
  }).format(rupeeAmount);
};

export const formatDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleString('en-IN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  });
};

export const truncateId = (id, length = 20) => {
  if (id.length <= length) return id;
  return id.substring(0, length) + '...';
};
