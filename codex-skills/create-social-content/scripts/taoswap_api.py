#!/usr/bin/env python3
"""Read-only helper for TaoSwap API calls used by the content skill."""

from __future__ import annotations

import argparse
from datetime import date, datetime, timedelta, timezone
import json
import math
import sys
from typing import Iterable, Sequence
from urllib.parse import urlencode
from urllib.request import Request, urlopen

BASE_URL = "https://api.taoswap.org"


def build_url(path: str, query_items: Iterable[str]) -> str:
    if path == "schema":
        return f"{BASE_URL}/schema/"
    if not path.startswith("/"):
        path = "/" + path
    if not path.endswith("/"):
        path += "/"

    query_pairs: list[tuple[str, str]] = []
    for item in query_items:
        if "=" not in item:
            raise SystemExit(f"Invalid --query value {item!r}; expected key=value")
        key, value = item.split("=", 1)
        query_pairs.append((key, value))

    query = urlencode(query_pairs)
    return f"{BASE_URL}{path}" + (f"?{query}" if query else "")


def fetch(url: str) -> tuple[str, str]:
    request = Request(url, headers={"User-Agent": "codex-taoswap-content-skill/1.0"})
    with urlopen(request, timeout=30) as response:
        content_type = response.headers.get("content-type", "")
        body = response.read().decode("utf-8")
    return content_type, body


def print_body(content_type: str, body: str) -> None:
    if "json" in content_type:
        print(json.dumps(json.loads(body), indent=2, sort_keys=True))
        return
    stripped = body.lstrip()
    if stripped.startswith("{") or stripped.startswith("["):
        try:
            print(json.dumps(json.loads(body), indent=2, sort_keys=True))
            return
        except json.JSONDecodeError:
            pass
    print(body)


def percent_change(current: float, base: float) -> float:
    if base == 0:
        raise SystemExit("Cannot calculate percent change from a zero base")
    return (current / base - 1) * 100


def average(values: list[float]) -> float:
    if not values:
        raise SystemExit("Cannot calculate average from an empty list")
    return sum(values) / len(values)


def clip(value: float, low: float, high: float) -> float:
    return max(low, min(high, value))


def ema_series(values: Sequence[float], period: int) -> list[float] | None:
    if period <= 0 or len(values) < 2:
        return None
    alpha = 2.0 / (period + 1.0)
    out = [float(values[0])]
    for value in values[1:]:
        out.append(alpha * float(value) + (1.0 - alpha) * out[-1])
    return out


def rsi(values: Sequence[float], period: int = 14) -> float | None:
    if period <= 0 or len(values) < period + 1:
        return None
    diffs = [float(values[i]) - float(values[i - 1]) for i in range(1, len(values))]
    gains = [max(diff, 0.0) for diff in diffs]
    losses = [max(-diff, 0.0) for diff in diffs]
    avg_gain = sum(gains[:period]) / period
    avg_loss = sum(losses[:period]) / period
    for index in range(period, len(diffs)):
        avg_gain = ((avg_gain * (period - 1)) + gains[index]) / period
        avg_loss = ((avg_loss * (period - 1)) + losses[index]) / period
    if avg_loss <= 1e-12:
        return 100.0
    rs = avg_gain / avg_loss
    return 100.0 - (100.0 / (1.0 + rs))


def macd(values: Sequence[float], fast: int = 12, slow: int = 26, signal: int = 9) -> dict[str, float | None]:
    fast_series = ema_series(values, fast)
    slow_series = ema_series(values, slow)
    if not fast_series or not slow_series:
        return {"macd": None, "signal": None, "hist": None}
    macd_values = [fast_value - slow_value for fast_value, slow_value in zip(fast_series, slow_series)]
    signal_series = ema_series(macd_values, signal)
    if not macd_values or not signal_series:
        return {"macd": None, "signal": None, "hist": None}
    macd_last = macd_values[-1]
    signal_last = signal_series[-1]
    return {"macd": macd_last, "signal": signal_last, "hist": macd_last - signal_last}


def bollinger(values: Sequence[float], period: int = 20, std_mult: float = 2.0) -> dict[str, float | None]:
    if period <= 1 or len(values) < period:
        return {"mid": None, "upper": None, "lower": None, "position": None, "bandwidth_pct": None}
    window = [float(value) for value in values[-period:]]
    mid = average(window)
    variance = sum((value - mid) ** 2 for value in window) / period
    std = math.sqrt(max(0.0, variance))
    upper = mid + std_mult * std
    lower = mid - std_mult * std
    width = upper - lower
    last = float(values[-1])
    position = 0.5 if width <= 1e-12 else (last - lower) / width
    bandwidth_pct = 0.0 if mid == 0 else (width / mid) * 100
    return {"mid": mid, "upper": upper, "lower": lower, "position": position, "bandwidth_pct": bandwidth_pct}


def technical_regime(
    latest: float,
    ema_9: float | None,
    ema_21: float | None,
    ema_50: float | None,
    rsi_14: float | None,
    macd_hist: float | None,
    bb_position: float | None,
) -> str:
    if ema_9 is None or ema_21 is None or ema_50 is None:
        return "insufficient_data"
    hist = macd_hist or 0.0
    rsi_value = rsi_14 if rsi_14 is not None else 50.0
    bb_value = bb_position if bb_position is not None else 0.5
    if latest > ema_21 > ema_50 and ema_9 > ema_21 and hist > 0 and 45 <= rsi_value <= 70:
        return "constructive_trend"
    if latest > ema_21 and rsi_value >= 70 and bb_value >= 0.9:
        return "extended_uptrend"
    if latest < ema_21 < ema_50 and ema_9 < ema_21 and hist < 0:
        return "downtrend"
    if rsi_value <= 35 and bb_value <= 0.2 and hist >= 0:
        return "possible_recovery"
    return "mixed"


def technical_score(
    latest: float,
    ema_9: float | None,
    ema_21: float | None,
    ema_50: float | None,
    rsi_14: float | None,
    macd_hist: float | None,
    bb_position: float | None,
    volume_ratio_20d: float | None,
) -> float:
    score = 50.0
    if ema_9 is not None and ema_21 is not None:
        score += 10 if ema_9 > ema_21 else -10
    if ema_21 is not None and ema_50 is not None:
        score += 10 if ema_21 > ema_50 else -10
    if ema_21 is not None:
        score += 8 if latest > ema_21 else -8
    if macd_hist is not None:
        score += 8 if macd_hist > 0 else -8
    if rsi_14 is not None:
        if 45 <= rsi_14 <= 65:
            score += 8
        elif rsi_14 >= 75 or rsi_14 <= 25:
            score -= 8
    if bb_position is not None:
        if 0.2 <= bb_position <= 0.85:
            score += 4
        elif bb_position > 1.0 or bb_position < 0.0:
            score -= 4
    if volume_ratio_20d is not None:
        score += 6 if volume_ratio_20d >= 1.0 else -4
    return clip(score, 0.0, 100.0)


def fetch_json(path: str, query_items: Iterable[str]) -> object:
    content_type, body = fetch(build_url(path, query_items))
    if "json" not in content_type and not body.lstrip().startswith(("{", "[")):
        raise SystemExit(f"Expected JSON response, got content-type {content_type!r}")
    return json.loads(body)


def closed_price_rows(currency: str, current_utc_date: str) -> tuple[dict[str, object], list[dict[str, object]], list[dict[str, object]]]:
    payload = fetch_json("/price-history/", [f"currency={currency}"])
    if not isinstance(payload, dict) or not isinstance(payload.get("results"), list):
        raise SystemExit("Unexpected /price-history/ response shape")
    rows = sorted(payload["results"], key=lambda row: row["date"])
    closed_rows = [row for row in rows if row["date"] < current_utc_date]
    partial_rows = [row for row in rows if row["date"] >= current_utc_date]
    return payload, closed_rows, partial_rows


def summarize_tao_daily_close(currency: str, as_of_utc_date: str | None) -> dict[str, object]:
    current_utc_date = as_of_utc_date or datetime.now(timezone.utc).date().isoformat()
    payload, closed_rows, partial_rows = closed_price_rows(currency, current_utc_date)
    if len(closed_rows) < 366:
        raise SystemExit("Need at least 366 closed daily rows for this summary")

    latest = closed_rows[-1]
    previous = closed_rows[-2]
    base_7d = closed_rows[-8]
    base_30d = closed_rows[-31]
    base_1y = closed_rows[-366]

    window_7d = closed_rows[-7:]
    window_30d = closed_rows[-30:]
    volume_7d_avg = average([row["volume"] for row in window_7d])
    volume_30d_avg = average([row["volume"] for row in window_30d])

    summary = {
        "retrieved_utc": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "current_utc_date": current_utc_date,
        "currency": payload.get("currency", currency.upper()),
        "endpoint": "/price-history/?currency=" + currency,
        "excluded_partial_current_utc_rows": partial_rows,
        "closed": latest,
        "comparison_bases": {
            "previous_day": previous,
            "seven_days": base_7d,
            "thirty_days": base_30d,
            "one_year": base_1y,
        },
        "percent_change": {
            "1d": percent_change(latest["price"], previous["price"]),
            "7d": percent_change(latest["price"], base_7d["price"]),
            "30d": percent_change(latest["price"], base_30d["price"]),
            "1y": percent_change(latest["price"], base_1y["price"]),
        },
        "range": {
            "7d_low": min(window_7d, key=lambda row: row["price"]),
            "7d_high": max(window_7d, key=lambda row: row["price"]),
            "30d_low": min(window_30d, key=lambda row: row["price"]),
            "30d_high": max(window_30d, key=lambda row: row["price"]),
        },
        "volume": {
            "close_day": latest["volume"],
            "7d_average": volume_7d_avg,
            "30d_average": volume_30d_avg,
            "vs_7d_average_pct": percent_change(latest["volume"], volume_7d_avg),
            "vs_30d_average_pct": percent_change(latest["volume"], volume_30d_avg),
        },
        "guard": "Rows dated with the current UTC date are treated as partial snapshots, not daily closes.",
    }
    return summary


def summarize_tao_weekly_close(currency: str, as_of_utc_date: str | None) -> dict[str, object]:
    current_utc_date = date.fromisoformat(as_of_utc_date) if as_of_utc_date else datetime.now(timezone.utc).date()
    payload = fetch_json("/price-history/", [f"currency={currency}"])
    if not isinstance(payload, dict) or not isinstance(payload.get("results"), list):
        raise SystemExit("Unexpected /price-history/ response shape")

    rows = sorted(payload["results"], key=lambda row: row["date"])
    rows_by_date = {date.fromisoformat(row["date"]): row for row in rows}
    partial_rows = [row for row in rows if date.fromisoformat(row["date"]) >= current_utc_date]

    current_week_start = current_utc_date - timedelta(days=current_utc_date.weekday())
    week_start = current_week_start - timedelta(days=7)
    week_end = current_week_start - timedelta(days=1)
    previous_week_start = week_start - timedelta(days=7)
    previous_week_end = week_start - timedelta(days=1)

    def rows_for_week(start: date, end: date) -> list[dict[str, object]]:
        return [
            rows_by_date[start + timedelta(days=offset)]
            for offset in range((end - start).days + 1)
            if start + timedelta(days=offset) in rows_by_date
        ]

    week_rows = rows_for_week(week_start, week_end)
    previous_week_rows = rows_for_week(previous_week_start, previous_week_end)
    if len(week_rows) != 7 or len(previous_week_rows) != 7:
        raise SystemExit(
            "Need complete current and previous closed Monday-Sunday UTC weeks for this summary"
        )

    prior_week_rows = []
    for offset in range(1, 5):
        start = week_start - timedelta(days=7 * offset)
        end = start + timedelta(days=6)
        window = rows_for_week(start, end)
        if len(window) != 7:
            raise SystemExit("Need four complete prior weeks for weekly volume comparison")
        prior_week_rows.append(window)

    weekly_close = week_rows[-1]
    previous_week_close = previous_week_rows[-1]
    previous_sunday_close = rows_by_date.get(week_start - timedelta(days=1))
    if previous_sunday_close is None:
        raise SystemExit("Missing previous Sunday close for weekly body calculation")

    week_volume = sum(row["volume"] for row in week_rows)
    previous_week_volume = sum(row["volume"] for row in previous_week_rows)
    prior_4w_avg_volume = average([sum(row["volume"] for row in window) for window in prior_week_rows])

    summary = {
        "retrieved_utc": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "current_utc_date": current_utc_date.isoformat(),
        "currency": payload.get("currency", currency.upper()),
        "endpoint": "/price-history/?currency=" + currency,
        "excluded_partial_current_utc_rows": partial_rows,
        "week_start_utc": week_start.isoformat(),
        "week_end_utc": week_end.isoformat(),
        "week_rows": week_rows,
        "weekly_close": weekly_close,
        "comparison_bases": {
            "previous_week_close": previous_week_close,
            "previous_sunday_close": previous_sunday_close,
        },
        "percent_change": {
            "week_over_week": percent_change(weekly_close["price"], previous_week_close["price"]),
            "weekly_body": percent_change(weekly_close["price"], previous_sunday_close["price"]),
        },
        "range": {
            "weekly_daily_close_low": min(week_rows, key=lambda row: row["price"]),
            "weekly_daily_close_high": max(week_rows, key=lambda row: row["price"]),
        },
        "volume": {
            "week_total": week_volume,
            "previous_week_total": previous_week_volume,
            "previous_4w_average": prior_4w_avg_volume,
            "vs_previous_week_pct": percent_change(week_volume, previous_week_volume),
            "vs_previous_4w_average_pct": percent_change(week_volume, prior_4w_avg_volume),
        },
        "guard": "Weekly close uses the last completed Monday-Sunday UTC week. Rows dated with the current UTC date are treated as partial snapshots.",
        "caveat": "/price-history/ exposes daily price and volume rows. Weekly range is daily close range, not intraday high/low.",
    }
    return summary


def summarize_tao_technical(currency: str, as_of_utc_date: str | None) -> dict[str, object]:
    current_utc_date = as_of_utc_date or datetime.now(timezone.utc).date().isoformat()
    payload, closed_rows, partial_rows = closed_price_rows(currency, current_utc_date)
    if len(closed_rows) < 220:
        raise SystemExit("Need at least 220 closed daily rows for technical analysis")

    prices = [float(row["price"]) for row in closed_rows if row.get("price")]
    volumes = [float(row["volume"]) for row in closed_rows if row.get("volume") is not None]
    latest = float(closed_rows[-1]["price"])
    latest_volume = float(closed_rows[-1]["volume"])
    ema_9_series = ema_series(prices, 9)
    ema_21_series = ema_series(prices, 21)
    ema_50_series = ema_series(prices, 50)
    ema_200_series = ema_series(prices, 200)
    rsi_14 = rsi(prices, 14)
    macd_values = macd(prices)
    bb = bollinger(prices, 20, 2.0)
    volume_20d_average = average(volumes[-20:])
    volume_ratio_20d = latest_volume / volume_20d_average if volume_20d_average else None
    ema_9 = ema_9_series[-1] if ema_9_series else None
    ema_21 = ema_21_series[-1] if ema_21_series else None
    ema_50 = ema_50_series[-1] if ema_50_series else None
    ema_200 = ema_200_series[-1] if ema_200_series else None

    summary = {
        "retrieved_utc": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "current_utc_date": current_utc_date,
        "currency": payload.get("currency", currency.upper()),
        "endpoint": "/price-history/?currency=" + currency,
        "excluded_partial_current_utc_rows": partial_rows,
        "closed": closed_rows[-1],
        "technical": {
            "series_len": len(prices),
            "ema_9": ema_9,
            "ema_21": ema_21,
            "ema_50": ema_50,
            "ema_200": ema_200,
            "close_vs_ema_21_pct": percent_change(latest, ema_21) if ema_21 else None,
            "close_vs_ema_50_pct": percent_change(latest, ema_50) if ema_50 else None,
            "rsi_14": rsi_14,
            "macd": macd_values["macd"],
            "macd_signal": macd_values["signal"],
            "macd_hist": macd_values["hist"],
            "bb_mid": bb["mid"],
            "bb_upper": bb["upper"],
            "bb_lower": bb["lower"],
            "bb_position": bb["position"],
            "bb_bandwidth_pct": bb["bandwidth_pct"],
            "volume_20d_average": volume_20d_average,
            "volume_ratio_20d": volume_ratio_20d,
            "regime": technical_regime(
                latest,
                ema_9,
                ema_21,
                ema_50,
                rsi_14,
                macd_values["hist"],
                bb["position"],
            ),
            "score": technical_score(
                latest,
                ema_9,
                ema_21,
                ema_50,
                rsi_14,
                macd_values["hist"],
                bb["position"],
                volume_ratio_20d,
            ),
        },
        "guard": "Technical analysis uses only closed UTC daily rows. Rows dated with the current UTC date are treated as partial snapshots.",
    }
    return summary


def main() -> int:
    parser = argparse.ArgumentParser(description="Read-only TaoSwap API helper")
    subparsers = parser.add_subparsers(dest="command", required=True)

    subparsers.add_parser("schema", help="Fetch the current OpenAPI schema")

    get_parser = subparsers.add_parser("get", help="GET a TaoSwap API path")
    get_parser.add_argument("path", help="API path, e.g. /subnets/")
    get_parser.add_argument("--query", action="append", default=[], help="Query item as key=value")

    close_parser = subparsers.add_parser(
        "tao-daily-close",
        help="Summarize the latest fully closed TAO UTC daily row from /price-history/",
    )
    close_parser.add_argument("--currency", default="usd", choices=("usd", "eur"), help="Quote currency")
    close_parser.add_argument(
        "--as-of-utc-date",
        help="Treat this YYYY-MM-DD as the current UTC date; rows on or after it are partial",
    )

    weekly_parser = subparsers.add_parser(
        "tao-weekly-close",
        help="Summarize the latest fully closed TAO UTC week from /price-history/",
    )
    weekly_parser.add_argument("--currency", default="usd", choices=("usd", "eur"), help="Quote currency")
    weekly_parser.add_argument(
        "--as-of-utc-date",
        help="Treat this YYYY-MM-DD as the current UTC date; rows on or after it are partial",
    )

    technical_parser = subparsers.add_parser(
        "tao-technical",
        help="Summarize TAO technical indicators from closed UTC daily rows in /price-history/",
    )
    technical_parser.add_argument("--currency", default="usd", choices=("usd", "eur"), help="Quote currency")
    technical_parser.add_argument(
        "--as-of-utc-date",
        help="Treat this YYYY-MM-DD as the current UTC date; rows on or after it are partial",
    )

    args = parser.parse_args()
    if args.command == "tao-daily-close":
        print(json.dumps(summarize_tao_daily_close(args.currency, args.as_of_utc_date), indent=2, sort_keys=True))
        return 0
    if args.command == "tao-weekly-close":
        print(json.dumps(summarize_tao_weekly_close(args.currency, args.as_of_utc_date), indent=2, sort_keys=True))
        return 0
    if args.command == "tao-technical":
        print(json.dumps(summarize_tao_technical(args.currency, args.as_of_utc_date), indent=2, sort_keys=True))
        return 0

    url = build_url("schema" if args.command == "schema" else args.path, getattr(args, "query", []))
    content_type, body = fetch(url)
    print_body(content_type, body)
    return 0


if __name__ == "__main__":
    sys.exit(main())
