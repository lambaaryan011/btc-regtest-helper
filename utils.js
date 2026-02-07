/**
 * Utility functions for btc-regtest-helper
 */

/**
 * Format a Bitcoin amount with proper decimal places
 * @param {number|string} amount - Amount in BTC
 * @returns {string} - Formatted amount string
 */
function formatBtcAmount(amount) {
    const num = parseFloat(amount);
    if (isNaN(num)) return '0.00000000';
    return num.toFixed(8);
  }
  
  /**
   * Truncate a string (useful for long hashes)
   * @param {string} str - String to truncate
   * @param {number} length - Maximum length
   * @returns {string} - Truncated string with ellipsis
   */
  function truncate(str, length = 20) {
    if (!str || str.length <= length) return str;
    const half = Math.floor(length / 2) - 2;
    return `${str.slice(0, half)}...${str.slice(-half)}`;
  }
  
  /**
   * Format a Unix timestamp to human-readable date
   * @param {number} timestamp - Unix timestamp
   * @returns {string} - Formatted date string
   */
  function formatTimestamp(timestamp) {
    if (!timestamp) return 'N/A';
    return new Date(timestamp * 1000).toLocaleString();
  }
  
  /**
   * Print a horizontal line
   * @param {number} width - Line width
   * @param {string} char - Character to use
   */
  function printLine(width = 50, char = '─') {
    console.log(char.repeat(width));
  }
  
  /**
   * Print a key-value pair with alignment
   * @param {string} key - The key/label
   * @param {string} value - The value
   * @param {number} keyWidth - Width for key column
   */
  function printKeyValue(key, value, keyWidth = 16) {
    const paddedKey = key.padEnd(keyWidth);
    console.log(`  ${paddedKey}${value}`);
  }
  
  module.exports = {
    formatBtcAmount,
    truncate,
    formatTimestamp,
    printLine,
    printKeyValue,
  };