"""Stand-in for the warehouse and Shopify stock APIs. Leave this file unchanged."""

import json
from pathlib import Path


def get_stock(source):
    """Return the stock records for 'warehouse' or 'shopify'."""
    if source not in ("warehouse", "shopify"):
        raise ValueError("source must be 'warehouse' or 'shopify'")

    path = Path(__file__).with_name(f"{source}_stock.json")
    with path.open(encoding="utf-8") as handle:
        return json.load(handle)
