<p align="center">
  <a href="https://binkljinokef.github.io/robo-advisor/">
    <img src="docs/assets/banner.svg" alt="Robo Advisor" width="840">
  </a>
</p>

<a href="https://binkljinokef.github.io/robo-advisor/">⬆️ Open the Robo Advisor website</a>

# Robo Advisor — Open-Source Allocation & Rebalancing CLI

> **Robo advisor** logic in one dependency-free Python CLI: a risk survey in, an ETF allocation out, and exact rebalance orders for any portfolio value.

## What it does

- Maps a 1–5 risk score to a three-ETF portfolio (BND / VTI / VXUS).
- Turns your target allocation into exact **rebalance orders** (BUY/SELL/HOLD + dollar amounts).
- Pure standard library, no API key.

## Quick start

```bash
python -m robo_advisor survey --risk 3
python -m robo_advisor rebalance --value 100000 --risk 3 --current VTI:40000,BND:10000
```

## Risk levels

| Level | Name | BND | VTI | VXUS |
|---|---|---|---|---|
| 1 | Conservative | 60% | 30% | 10% |
| 2 | Moderate-Conservative | 45% | 40% | 15% |
| 3 | Balanced | 30% | 50% | 20% |
| 4 | Growth | 15% | 60% | 25% |
| 5 | Aggressive | 5% | 70% | 25% |

## FAQ

**What is a robo advisor?** — Software that maps your risk tolerance to a diversified portfolio and keeps it rebalanced.
**Is this investment advice?** — No. Educational use only.

## Disclaimer
Educational and informational use only. Not investment advice.
