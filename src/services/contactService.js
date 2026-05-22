export function sendInquiry(payload) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ status: 'success', message: 'Your inquiry has been received.' });
    }, 900);
  });
}
