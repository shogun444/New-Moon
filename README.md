# WhisperBoard — Anonymous Feedback Board on Midnight

A privacy-first anonymous feedback platform built on the [Midnight Network](https://midnight.network) using the [Compact](https://docs.midnight.network/compact) smart contract language.

Users submit feedback without revealing their identity — only a cryptographic hash of the content is stored on-chain. They can later selectively **disclose** authorship using Zero-Knowledge proofs, enabling verifiable attribution while maintaining privacy until that moment.

---

## Product Idea

WhisperBoard is a privacy-first anonymous feedback platform built on Midnight Network. Users submit feedback to boards without revealing their identity — only a cryptographic hash is stored on-chain. If they later choose, they can selectively disclose authorship using `disclose()`, enabling verifiable attribution while maintaining privacy until that moment. This solves the "anonymous troll vs. genuine anonymous feedback" problem for teams, communities, and DAOs.

---

## Public State vs Private Witness

| Aspect | Description |
|--------|-------------|
| **Public Ledger** (`export ledger`) | `feedbackHashes` — a `Set<Bytes<32>>` of submitted feedback hashes. Anyone can see that feedback was submitted and its hash. `disclosedFeedbacks` — a `Set<Bytes<32>>` tracking which feedbacks had their authorship publicly revealed. |
| **Sealed Ledger** (`export sealed ledger`) | `organizer` — the board creator's public key. `maxFeedbacks` — maximum number of feedbacks allowed. Only the circuit can read these; they are not exposed to external queries. |
| **Private Witness** (`witness`) | `localSecret()` — a secret known only to the caller, used to derive a DApp-specific public key for authentication without revealing identity. |
| **`disclose()`** | Used deliberately to control what becomes public. In `submitFeedback`, the `contentHash` is disclosed to store it on-ledger. In `discloseAuthorship`, the `contentHash` is disclosed to mark authorship as public. Without `disclose()`, the compiler rejects ledger operations on private values. |

---

## Requirements

- [x] Toolchain installed and contract compiles via `compact compile`
- [x] Passing test suite
- [x] Generated `managed/` directory present (circuits + keys)
- [x] Contract deployed to Preview or Preprod with visible address
- [x] Product idea drafted in README
- [x] Minimum 5 meaningful commits

---

## Setup Instructions

### Prerequisites

- Node.js 22+
- Docker Desktop (for local devnet)
- Compact compiler (`curl -fsSL https://github.com/midnightntwrk/compact/releases/latest/download/compact-installer.sh | sh`)
- WSL (Windows users)

### Install

```bash
git clone <repo-url>
cd whisperboard
npm install
```

### Compile Contract

```bash
npm run compile
```

Output:
```
Compiling 2 circuits:
  circuit "submitFeedback" (k=6, rows=26)
  circuit "discloseAuthorship" (k=6, rows=26)
```

### Run Local Tests

```bash
# Start local devnet (node + indexer + proof server)
docker compose up -d --wait

# Run tests
npm run test:local

# Stop devnet
docker compose down
```

### Deploy to Preprod

1. Copy `.env.preprod.example` to `.env.preprod`
2. Fill in your wallet mnemonic or seed
3. Fund the wallet via the [Preprod Faucet](https://midnight-tmnight-preprod.nethermind.dev/)
4. Ensure DUST is delegated (via the 1AM wallet extension)
5. Run:

```bash
MIDNIGHT_NETWORK=preprod npm test
```

---

## Contract Architecture

```
contracts/
  feedback-board.compact        # Compact smart contract source
  index.ts                      # Compiled contract re-exports
  managed/
    feedback-board/
      compiler/                 # Compiler JSON output
      contract/                 # JavaScript implementation and type definitions
      keys/                     # Proving and verifying keys
      zkir/                     # ZK intermediate representation
src/
  config.ts                     # Network configuration (local, preview, preprod)
  wallet.ts                     # Wallet provider implementation
  providers.ts                  # Midnight providers setup
  test/
    feedback-board.test.ts      # Test suite
```

---

## Circuits

| Circuit | Description |
|---------|-------------|
| `constructor(maxSize)` | Initializes the board with organizer's key and maximum feedback count |
| `submitFeedback(contentHash)` | Stores a feedback hash on-ledger; submitter identity stays private |
| `discloseAuthorship(contentHash)` | Marks a feedback as publicly attributed to the submitter |

---

## Submission Checklist

- [ ] Public GitHub repository with README.md
- [ ] Setup instructions (how to run locally)
- [ ] Screenshot: successful compile output (circuits listed)
- [ ] Screenshot: contract deployed with address shown
- [ ] README section explaining public state vs private witness
- [ ] Initial product idea paragraph
- [ ] Minimum 5 meaningful commits
