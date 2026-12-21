const isValidEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};

const isValidURL = (url) => {
  try {
    // Only web links: "javascript:" and other schemes would run or open
    // something unexpected when an admin clicks the link.
    const { protocol } = new URL(url);
    return protocol === "http:" || protocol === "https:";
  } catch {
    return false;
  }
};

module.exports = { isValidEmail, isValidURL };