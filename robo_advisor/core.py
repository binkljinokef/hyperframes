"""Allocation model for robo-advisor: five risk levels -> ETF portfolios."""
RISK_LEVELS = {
    1: {"name": "Conservative", "BND": 60, "VTI": 30, "VXUS": 10},
    2: {"name": "Moderate-Conservative", "BND": 45, "VTI": 40, "VXUS": 15},
    3: {"name": "Balanced", "BND": 30, "VTI": 50, "VXUS": 20},
    4: {"name": "Growth", "BND": 15, "VTI": 60, "VXUS": 25},
    5: {"name": "Aggressive", "BND": 5, "VTI": 70, "VXUS": 25},
}

def allocation(risk):
    risk = max(1, min(5, int(risk)))
    return {k: v for k, v in RISK_LEVELS[risk].items() if k != "name"}

def rebalance(value, risk, current=None):
    target = allocation(risk)
    current = current or {}
    trades = []
    for etf, pct in target.items():
        want = value * pct / 100.0
        have = current.get(etf, 0.0)
        delta = want - have
        trades.append({"etf": etf, "target_pct": pct, "target_value": round(want, 2),
                       "current_value": round(have, 2),
                       "action": "BUY" if delta > 1e-9 else ("SELL" if delta < -1e-9 else "HOLD"),
                       "amount": round(abs(delta), 2)})
    return trades
