#  btc-regtest-helper

A lightweight developer CLI tool that simplifies interaction with a Bitcoin Core node running in **regtest mode**.

Wraps commonly used `bitcoin-cli` RPC commands into clean, developer-friendly terminal commands.

---

##  Features

- **Wallet Management** — Initialize and manage regtest wallets
- **Block Mining** — Mine blocks with a single command
- **Send Transactions** — Send BTC to any regtest address
- **Transaction Status** — Check confirmation status of any transaction
- **Balance Check** — Quick wallet balance lookup
- **Blockchain Info** — View current chain state
- **Error Handling** — Clear, helpful error messages (never crashes)

---

##  Requirements

- **Node.js 18+**
- **Bitcoin Core** installed and accessible via `bitcoin-cli`
- Bitcoin Core running in **regtest mode**

### Starting Bitcoin Core in Regtest Mode

```bash
# Start the daemon
bitcoind -regtest -daemon

# Verify it's running
bitcoin-cli -regtest getblockchaininfo
```

---

##  Installation

```bash
# Clone or copy the project
cd btc-regtest-helper

# Install dependencies
npm install

# Link globally for CLI access
npm link
```

Now you can use `btc-helper` from anywhere!

---

## 📖 Usage

### Initialize Wallet

Create the default `testwallet` for regtest operations:

```bash
btc-helper init
```

**Output:**
```
 Wallet created successfully.
```

If the wallet already exists:
```
📂 Wallet already exists. Skipping creation.
```

---

### Mine Blocks

Mine blocks to generate test BTC (you need 100+ confirmations for coinbase maturity):

```bash
# Mine 101 blocks (minimum for spendable coins)
btc-helper mine 101

# Mine additional blocks
btc-helper mine 10
```

**Output:**
```
Successfully mined 101 blocks.
 Mining address: bcrt1q...
```

---

### Send Transaction

Send BTC to an address:

```bash
btc-helper send bcrt1qxxx... 1.5
```

**Output:**
```
 Transaction sent successfully.
🔗 TXID: abc123...
```

---

### Check Transaction Status

Look up any transaction by TXID:

```bash
btc-helper status abc123def456...
```

**Output:**
```
📋 Transaction Details:
──────────────────────────────────────────────────
  TXID:          abc123def456...
  Amount:        1.5 BTC
  Fee:           -0.00001 BTC
  Confirmations: 3
  Block Hash:    000000...
  Time:          2024-01-15T10:30:00.000Z
──────────────────────────────────────────────────
🔄 Status: Confirming (3/6)
```

---

### Check Balance

View current wallet balance:

```bash
btc-helper balance
```

**Output:**
```
💰 Wallet Balance: 50.00000000 BTC
```

---

### Blockchain Info

Get current chain state:

```bash
btc-helper info
```

**Output:**
```
🔗 Blockchain Info:
──────────────────────────────────────────────────
  Chain:          regtest
  Blocks:         101
  Headers:        101
  Difficulty:     4.656542373906925e-10
  Median Time:    2024-01-15T10:00:00.000Z
──────────────────────────────────────────────────
```

---

##  Command Reference

| Command | Description |
|---------|-------------|
| `btc-helper init` | Initialize testwallet |
| `btc-helper mine <blocks>` | Mine specified number of blocks |
| `btc-helper send <address> <amount>` | Send BTC to address |
| `btc-helper status <txid>` | Get transaction status |
| `btc-helper balance` | Show wallet balance |
| `btc-helper info` | Show blockchain info |
| `btc-helper --help` | Show help |
| `btc-helper --version` | Show version |

---

##  Error Handling

The CLI provides clear, actionable error messages:

```
Bitcoin node not detected.
   Ensure bitcoind is running in regtest mode:
   $ bitcoind -regtest -daemon
```

```
Insufficient funds in wallet.
   Mine some blocks first: `btc-helper mine 101`
```

```
Invalid Bitcoin address provided.
   Ensure the address is a valid regtest address (starts with bcrt1).
```

---

## 🤔 Why This Tool Exists

Testing Bitcoin applications requires repetitive interaction with `bitcoin-cli`:

```bash
# Without btc-helper (painful)
bitcoin-cli -regtest createwallet "testwallet"
bitcoin-cli -regtest getnewaddress
bitcoin-cli -regtest generatetoaddress 101 bcrt1q...
bitcoin-cli -regtest sendtoaddress bcrt1q... 1.0
bitcoin-cli -regtest gettransaction abc123...
```

```bash
# With btc-helper (joy)
btc-helper init
btc-helper mine 101
btc-helper send bcrt1q... 1.0
btc-helper status abc123...
```

**btc-regtest-helper** eliminates friction so you can focus on building.

---

## 📁 Project Structure

```
btc-regtest-helper/
├── index.js      # CLI entry point (commander setup)
├── bitcoin.js    # RPC execution & error handling
├── utils.js      # Helper functions
├── package.json  # Package configuration
└── README.md     # Documentation
```

---

## 📄 License

MIT

---

**Built for developers who test Bitcoin workflows.** ⚡
