import argparse, json
from .core import allocation, RISK_LEVELS, rebalance

def main(argv=None):
    p = argparse.ArgumentParser(prog="robo-advisor")
    sub = p.add_subparsers(dest="cmd")
    a = sub.add_parser("survey", help="show the portfolio for a risk level 1-5")
    a.add_argument("--risk", type=int, default=3)
    b = sub.add_parser("rebalance", help="rebalance orders for a portfolio value")
    b.add_argument("--value", type=float, required=True)
    b.add_argument("--risk", type=int, default=3)
    b.add_argument("--current", type=str, default="", help="e.g. VTI:40000,BND:10000")
    b.add_argument("--json", action="store_true")
    args = p.parse_args(argv)
    if args.cmd == "survey":
        print(RISK_LEVELS[max(1,min(5,args.risk))]["name"], json.dumps(allocation(args.risk)))
    elif args.cmd == "rebalance":
        cur = {}
        for part in args.current.split(","):
            if ":" in part:
                k, v = part.split(":", 1); cur[k.strip()] = float(v)
        rows = rebalance(args.value, args.risk, cur)
        if args.json:
            print(json.dumps(rows, indent=2))
        else:
            print("| ETF | Target % | Target $ | Current $ | Action | Amount |")
            print("|---|---|---|---|---|---|")
            for r in rows:
                print("| %s | %s%% | %s | %s | %s | %s |" % (r["etf"], r["target_pct"], r["target_value"], r["current_value"], r["action"], r["amount"]))
    else:
        p.print_help()
    return 0

if __name__ == "__main__":
    raise SystemExit(main())
