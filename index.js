#!/usr/bin/env node

const { Command } = require('commander');
const { execBitcoinCli, checkWalletExists, formatError } = require('./bitcoin');

const program = new Command();

program
  .name('btc-helper')
  .description(' Developer CLI for Bitcoin Core regtest mode')
  .version('1.0.0');

// ═══════════════════════════════════════════════════════════════════════════
// INIT COMMAND
// ═══════════════════════════════════════════════════════════════════════════
program
  .command('init')
  .description('Initialize testwallet for regtest operations')
  .action(() => {
    try {
      const walletExists = checkWalletExists('testwallet');
      
      if (walletExists) {
        console.log('📂 Wallet already exists. Skipping creation.');
        return;
      }

      execBitcoinCli('createwallet "testwallet"');
      console.log(' Wallet created successfully.');
    } catch (error) {
      console.error(formatError(error));
      process.exit(1);
    }
  });

// ═══════════════════════════════════════════════════════════════════════════
// MINE COMMAND
// ═══════════════════════════════════════════════════════════════════════════
program
  .command('mine <blocks>')
  .description('Mine specified number of blocks')
  .action((blocks) => {
    const numBlocks = parseInt(blocks, 10);
    
    if (isNaN(numBlocks) || numBlocks <= 0) {
      console.error(' Error: Please provide a valid positive number of blocks.');
      process.exit(1);
    }

    try {
      // Check if wallet is loaded
      const walletExists = checkWalletExists('testwallet');
      if (!walletExists) {
        console.error(' Error: Wallet not found. Run `btc-helper init` first.');
        process.exit(1);
      }

      // Generate new address
      const address = execBitcoinCli('getnewaddress').trim();
      
      // Mine blocks to the address
      execBitcoinCli(`generatetoaddress ${numBlocks} ${address}`);
      
      console.log(` Successfully mined ${numBlocks} block${numBlocks > 1 ? 's' : ''}.`);
      console.log(` Mining address: ${address}`);
    } catch (error) {
      console.error(formatError(error));
      process.exit(1);
    }
  });

// ═══════════════════════════════════════════════════════════════════════════
// SEND COMMAND
// ═══════════════════════════════════════════════════════════════════════════
program
  .command('send <address> <amount>')
  .description('Send BTC to specified address')
  .action((address, amount) => {
    const btcAmount = parseFloat(amount);
    
    if (isNaN(btcAmount) || btcAmount <= 0) {
      console.error(' Error: Please provide a valid positive amount.');
      process.exit(1);
    }

    try {
      const txid = execBitcoinCli(`sendtoaddress "${address}" ${btcAmount}`).trim();
      
      console.log(' Transaction sent successfully.');
      console.log(` TXID: ${txid}`);
    } catch (error) {
      console.error(formatError(error));
      process.exit(1);
    }
  });

// ═══════════════════════════════════════════════════════════════════════════
// STATUS COMMAND
// ═══════════════════════════════════════════════════════════════════════════
program
  .command('status <txid>')
  .description('Get transaction status by TXID')
  .action((txid) => {
    try {
      const result = execBitcoinCli(`gettransaction "${txid}"`);
      const tx = JSON.parse(result);
      
      console.log(' Transaction Details:');
      console.log('─'.repeat(50));
      console.log(`  TXID:          ${tx.txid}`);
      console.log(`  Amount:        ${tx.amount} BTC`);
      console.log(`  Fee:           ${tx.fee || 'N/A'} BTC`);
      console.log(`  Confirmations: ${tx.confirmations}`);
      console.log(`  Block Hash:    ${tx.blockhash || 'unconfirmed'}`);
      console.log(`  Time:          ${tx.time ? new Date(tx.time * 1000).toISOString() : 'pending'}`);
      console.log('─'.repeat(50));
      
      if (tx.confirmations === 0) {
        console.log(' Status: Unconfirmed (in mempool)');
      } else if (tx.confirmations < 6) {
        console.log(` Status: Confirming (${tx.confirmations}/6)`);
      } else {
        console.log(' Status: Confirmed');
      }
    } catch (error) {
      console.error(formatError(error));
      process.exit(1);
    }
  });

// ═══════════════════════════════════════════════════════════════════════════
// BALANCE COMMAND (bonus utility)
// ═══════════════════════════════════════════════════════════════════════════
program
  .command('balance')
  .description('Get current wallet balance')
  .action(() => {
    try {
      const balance = execBitcoinCli('getbalance').trim();
      console.log(`💰 Wallet Balance: ${balance} BTC`);
    } catch (error) {
      console.error(formatError(error));
      process.exit(1);
    }
  });

// ═══════════════════════════════════════════════════════════════════════════
// INFO COMMAND (bonus utility)
// ═══════════════════════════════════════════════════════════════════════════
program
  .command('info')
  .description('Get blockchain info')
  .action(() => {
    try {
      const result = execBitcoinCli('getblockchaininfo');
      const info = JSON.parse(result);
      
      console.log(' Blockchain Info:');
      console.log('─'.repeat(50));
      console.log(`  Chain:          ${info.chain}`);
      console.log(`  Blocks:         ${info.blocks}`);
      console.log(`  Headers:        ${info.headers}`);
      console.log(`  Difficulty:     ${info.difficulty}`);
      console.log(`  Median Time:    ${new Date(info.mediantime * 1000).toISOString()}`);
      console.log('─'.repeat(50));
    } catch (error) {
      console.error(formatError(error));
      process.exit(1);
    }
  });

program.parse();