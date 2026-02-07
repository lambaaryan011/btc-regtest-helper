const { execSync } = require('child_process');

/**
 * Execute a bitcoin-cli command in regtest mode
 * @param {string} command - The bitcoin-cli command (without 'bitcoin-cli -regtest' prefix)
 * @returns {string} - Command stdout
 * @throws {Error} - Throws with parsed error message on failure
 */
function execBitcoinCli(command) {
  const fullCommand = `bitcoin-cli -regtest ${command}`;
  
  try {
    const result = execSync(fullCommand, {
      encoding: 'utf-8',
      stdio: ['pipe', 'pipe', 'pipe'],
      timeout: 30000, // 30 second timeout
    });
    return result;
  } catch (error) {
    // Parse the error for better messaging
    const stderr = error.stderr?.toString() || '';
    const stdout = error.stdout?.toString() || '';
    
    // Check for common error patterns
    if (stderr.includes('Could not connect') || stderr.includes('Connection refused')) {
      throw new Error('NODE_NOT_RUNNING');
    }
    
    if (stderr.includes('Wallet file not specified')) {
      throw new Error('WALLET_NOT_LOADED');
    }
    
    if (stderr.includes('Insufficient funds')) {
      throw new Error('INSUFFICIENT_FUNDS');
    }
    
    if (stderr.includes('Invalid address')) {
      throw new Error('INVALID_ADDRESS');
    }
    
    if (stderr.includes('Invalid amount')) {
      throw new Error('INVALID_AMOUNT');
    }
    
    if (stderr.includes('Invalid or non-wallet transaction id')) {
      throw new Error('INVALID_TXID');
    }
    
    if (stderr.includes('Database already exists')) {
      throw new Error('WALLET_EXISTS');
    }

    // Generic error with original message
    const errorMessage = stderr || stdout || error.message;
    throw new Error(`RPC_ERROR:${errorMessage.trim()}`);
  }
}

/**
 * Check if a wallet exists and is loaded
 * @param {string} walletName - Name of the wallet to check
 * @returns {boolean} - True if wallet exists
 */
function checkWalletExists(walletName) {
  try {
    const result = execBitcoinCli('listwallets');
    const wallets = JSON.parse(result);
    return wallets.includes(walletName);
  } catch (error) {
    if (error.message === 'NODE_NOT_RUNNING') {
      throw error;
    }
    return false;
  }
}

/**
 * Format error messages for user-friendly display
 * @param {Error} error - The error to format
 * @returns {string} - Formatted error message
 */
function formatError(error) {
  const errorMessages = {
    NODE_NOT_RUNNING: ' Bitcoin node not detected.\n   Ensure bitcoind is running in regtest mode:\n   $ bitcoind -regtest -daemon',
    WALLET_NOT_LOADED: ' Wallet not loaded.\n   Run `btc-helper init` to create and load the wallet.',
    INSUFFICIENT_FUNDS: ' Insufficient funds in wallet.\n   Mine some blocks first: `btc-helper mine 101`',
    INVALID_ADDRESS: ' Invalid Bitcoin address provided.\n   Ensure the address is a valid regtest address (starts with bcrt1).',
    INVALID_AMOUNT: ' Invalid amount provided.\n   Please provide a valid positive number.',
    INVALID_TXID: 'Transaction not found.\n   Ensure the TXID is correct and belongs to this wallet.',
    WALLET_EXISTS: ' Wallet already exists.',
  };

  if (errorMessages[error.message]) {
    return errorMessages[error.message];
  }

  if (error.message.startsWith('RPC_ERROR:')) {
    const rpcMessage = error.message.replace('RPC_ERROR:', '');
    return ` Bitcoin RPC Error:\n   ${rpcMessage}`;
  }

  return ` Unexpected error: ${error.message}`;
}

module.exports = {
  execBitcoinCli,
  checkWalletExists,
  formatError,
};