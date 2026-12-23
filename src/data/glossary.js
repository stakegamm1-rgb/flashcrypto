export const glossaryTerms = [
  {
    term: 'Address Poisoning',
    short: 'A scam where attackers send dust/0-value transfers from lookalike addresses.',
    definition:
      'Attackers monitor active wallets and send tiny transactions from addresses sharing the same first and last few characters as a frequent recipient, hoping you copy the wrong address from your history.',
    relatedSlug: 'spot-fake-usdt-scams',
  },
  {
    term: 'Bandwidth',
    short: 'TRON network resource that pays for transaction byte size.',
    definition:
      'Every transaction on TRON consumes Bandwidth based on the size of the transaction data. Accounts receive a small daily free Bandwidth allowance, or can stake/burn TRX to cover more.',
    relatedSlug: 'tron-energy-bandwidth-fees',
  },
  {
    term: 'Base58Check',
    short: 'Encoding format used by TRON mainnet ("T...") wallet addresses.',
    definition:
      'A human-friendly encoding that omits confusing characters like 0, O, I, and l and includes a built-in checksum to catch typos. TRON mainnet addresses always start with capital "T" and are 34 characters long.',
    relatedSlug: 'trc20-wallet-address-format',
  },
  {
    term: 'BEP20',
    short: 'Token standard on BNB Smart Chain (BSC).',
    definition:
      'An EVM-compatible token standard used on BNB Smart Chain. Official BEP20 USDT uses 18 decimals and 0x-prefixed addresses, with fees paid in BNB.',
    relatedSlug: 'trc20-vs-erc20-vs-bep20',
  },
  {
    term: 'Block Confirmation',
    short: 'Number of new blocks added after your transaction is included.',
    definition:
      'Each new block built on top of the block holding your transaction adds another confirmation, making the transfer increasingly irreversible. Exchanges require a minimum count before crediting deposits.',
    relatedSlug: 'usdt-trc20-exchange-deposit-checklist',
  },
  {
    term: 'Clipboard Hijacking',
    short: 'Malware that swaps copied crypto addresses before you paste.',
    definition:
      'A type of attack where malicious software replaces a copied TRON or EVM wallet address in your device clipboard with the attacker’s address. Always verify the full address after pasting.',
    relatedSlug: 'clipboard-hijacking-crypto-protection',
  },
  {
    term: 'Decimals',
    short: 'Number of fractional digits a token smart contract supports.',
    definition:
      'Authentic Tether (USDT) uses 6 decimals on TRC20 and ERC20, and 18 decimals on BEP20. Raw blockchain logs store integer values multiplied by 10 raised to the decimal count.',
    relatedSlug: 'read-tronscan-transfer-logs',
  },
  {
    term: 'Demo Simulation',
    short: 'An educational sandbox flow with zero real blockchain activity.',
    definition:
      'A client-side simulation used to demonstrate wallet validation and transaction workflow steps safely. Simulated balances or reference IDs are never real, spendable, or transferable USDT.',
    relatedSlug: 'real-vs-simulated-usdt',
  },
  {
    term: 'Energy',
    short: 'TRON resource measuring smart-contract execution cost.',
    definition:
      'Transferring TRC20 tokens like USDT executes smart-contract code inside the TRON Virtual Machine (TVM), which consumes Energy. Insufficient Energy causes TRX to be burned or an OUT_OF_ENERGY failure.',
    relatedSlug: 'tron-energy-bandwidth-fees',
  },
  {
    term: 'ERC20',
    short: 'The standard fungible token specification on Ethereum.',
    definition:
      'ERC20 defines how tokens behave on Ethereum Mainnet. Official ERC20 USDT uses 6 decimals, 0x-prefixed addresses, and ETH gas fees measured in Gwei.',
    relatedSlug: 'trc20-vs-erc20-vs-bep20',
  },
  {
    term: 'EVM (Ethereum Virtual Machine)',
    short: 'Execution environment powering Ethereum, BNB Chain, and Layer-2s.',
    definition:
      'EVM-compatible blockchains share the same 42-character hexadecimal "0x..." address format and smart-contract execution model.',
    relatedSlug: 'metamask-usdt-erc20-bep20-guide',
  },
  {
    term: 'Finality',
    short: 'The point at which a blockchain transaction cannot be reversed.',
    definition:
      'Once a transaction reaches finality on a public network like TRON or Ethereum, it is permanently recorded in the ledger and cannot be edited or canceled.',
    relatedSlug: 'verify-usdt-trc20-tronscan',
  },
  {
    term: 'Frozen / Blacklisted Address',
    short: 'An address restricted by a centralized stablecoin issuer contract.',
    definition:
      'Tether’s smart contracts include compliance functions allowing specific addresses linked to theft or legal orders to be frozen so outgoing USDT transfers revert.',
    relatedSlug: 'check-frozen-blacklisted-usdt-address',
  },
  {
    term: 'Mainnet',
    short: 'The live production blockchain where real assets move.',
    definition:
      'Mainnet transactions carry real economic value, require real network fees (TRX, ETH, or BNB), and are permanently visible on official block explorers.',
    relatedSlug: 'tron-nile-testnet-guide',
  },
  {
    term: 'Mempool',
    short: 'Temporary waiting area for unconfirmed broadcast transactions.',
    definition:
      'Before validators include a transaction in a block, it sits in the network mempool as unconfirmed. Never treat an unconfirmed transaction as final settlement.',
    relatedSlug: 'pending-usdt-trc20-transaction-fix',
  },
  {
    term: 'Non-Custodial Wallet',
    short: 'A crypto wallet where only you hold the private keys or seed phrase.',
    definition:
      'Examples include TronLink, Trust Wallet, and MetaMask. You have full control over your assets, and you are responsible for keeping your recovery phrase safe offline.',
    relatedSlug: 'tronlink-wallet-setup-guide',
  },
  {
    term: 'Seed Phrase',
    short: 'A 12- or 24-word backup key that restores access to your wallet.',
    definition:
      'Anyone who obtains your recovery phrase can take full control of your funds. Store it offline on paper and never share it with support staff or websites.',
    relatedSlug: 'tronlink-wallet-setup-guide',
  },
  {
    term: 'Smart Contract Address',
    short: 'The unique on-chain identifier of a token or decentralized program.',
    definition:
      'Always verify USDT by its official contract address (e.g., TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t on TRON), never by the ticker symbol "USDT" alone.',
    relatedSlug: 'official-usdt-contract-addresses',
  },
  {
    term: 'Testnet',
    short: 'A practice blockchain network using worthless test tokens.',
    definition:
      'Networks like TRON Nile and Shasta mirror mainnet execution so developers can safely test smart contracts without risking real money.',
    relatedSlug: 'tron-nile-testnet-guide',
  },
  {
    term: 'TRC20',
    short: 'Technical standard for smart-contract tokens on the TRON blockchain.',
    definition:
      'TRC20 is fully compatible with ERC20 concepts while running on the TRON Virtual Machine (TVM) with ~3-second block times and T-prefixed addresses.',
    relatedSlug: 'what-is-flash-usdt-trc20',
  },
  {
    term: 'TronScan',
    short: 'The primary public block explorer for the TRON blockchain.',
    definition:
      'Use TronScan to independently verify transaction status (CONFIRMED/SUCCESS), Energy consumption, smart-contract addresses, and Transfer event logs.',
    relatedSlug: 'verify-usdt-trc20-tronscan',
  },
  {
    term: 'TxID (Transaction Hash)',
    short: 'Unique 64-character cryptographic ID for an on-chain transaction.',
    definition:
      'Every broadcast blockchain transaction receives a unique hash. Pasting the TxID into TronScan, Etherscan, or BscScan is the only reliable way to verify settlement.',
    relatedSlug: 'verify-usdt-trc20-tronscan',
  },
  {
    term: 'USDT (Tether)',
    short: 'Fiat-backed stablecoin pegged to track 1 US Dollar.',
    definition:
      'Issued by Tether across multiple blockchains including TRON (TRC20), Ethereum (ERC20), and BNB Smart Chain (BEP20).',
    relatedSlug: 'usdt-vs-usdc-overview',
  },
  {
    term: 'USDC (USD Coin)',
    short: 'Fiat-backed USD stablecoin issued by Circle.',
    definition:
      'Widely used on Ethereum, Layer-2 networks, and Solana, offering transparent reserve attestations and broad DeFi integration.',
    relatedSlug: 'usdt-vs-usdc-overview',
  },
];
