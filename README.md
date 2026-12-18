<p align="center">
  <a href="https://binkljinokef.github.io/robo-advisor/">
    <img src="docs/assets/banner.svg" alt="Robo Advisor" width="840">
  </a>
</p>

<a href="https://binkljinokef.github.io/robo-advisor/">⬆️ Open the Robo Advisor website</a>
<p align="center">
<img src="https://img.shields.io/badge/python-3.10%2B-3776ab?logo=python&logoColor=white" alt="Python">
<img src="https://img.shields.io/badge/license-MIT-3da639" alt="License">
<img src="https://img.shields.io/badge/deps-stdlib%20only-0f766e" alt="Deps">
</p>

<h1 align="center">Robo Advisor</h1>

<p align="center"><em>Robo advisor — risk survey, ETF allocation, rebalance orders. Pure Python, no API key.</em></p>

---

## What it does

- Maps a 1–5 risk score to a three-ETF portfolio (BND / VTI / VXUS)
- Turns a target allocation into exact BUY/SELL/HOLD rebalance orders in dollars
- Pure standard library — no API key, no dependencies

## Quick start

```bash
git clone https://github.com/binkljinokef/robo-advisor
cd robo-advisor
python -m robo_advisor survey --risk 3
```

Sample output:

```text
python -m robo_advisor survey --risk 3  → Balanced {BND:30, VTI:50, VXUS:20}
python -m robo_advisor rebalance --value 100000 --risk 3 --current VTI:40000,BND:10000
```

## Commands

| Command | What it does |
|---|---|
| `survey --risk N` | portfolio allocation for risk level 1–5 |
| `rebalance --value V --risk N [--current ETF:AMT,...]` | rebalance orders (BUY/SELL/HOLD + $) |

## FAQ

**What is a robo advisor?** — Software that maps your risk tolerance to a diversified portfolio and keeps it rebalanced.

**How are allocations built?** — Five models from Conservative (60% BND) to Aggressive (70% VTI).

**Is this investment advice?** — No — educational use only.

## Disclaimer

Educational and informational use only. Not investment advice.

## Citation

```bibtex
@software{robo-advisor,
  title = {Robo Advisor},
  author = {binkljinokef},
  year = {2026},
  url = {https://github.com/binkljinokef/robo-advisor}
}
```

Architecture: `core.py` (pure stdlib) → `__main__.py` (CLI) → `data/` (bundled CSV) → `docs/` (GitHub Pages landing).

Code: https://github.com/binkljinokef/robo-advisor

## Markets & indices

The risk models are built for US-listed ETFs tracking the S&P 500 (VTI), the total US bond market (BND) and international markets (VXUS) — the same building blocks used to track the Nasdaq-100, Dow Jones Industrial Average, Hang Seng Index and Nikkei 225.

<!-- Last updated: 2026-12-18 -->
