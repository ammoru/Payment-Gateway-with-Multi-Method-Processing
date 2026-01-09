export const formatCurrency = (amount, currency = 'INR') => {
  const rupeeAmount = amount / 100;
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency
  }).format(rupeeAmount);
};

export const formatDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleString('en-IN');
};
