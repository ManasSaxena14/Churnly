"""
Build-time warm-up: python -m app.warmup
=========================================
Optional deploy build step (`pip install -r requirements.txt && python -m
app.warmup`). Checks that the knowledge base answers queries.
"""

from __future__ import annotations

import time


def main() -> None:
    t0 = time.time()
    from app.rag.store import known_source_ids, retrieve

    hits = retrieve("customers on monthly contracts churn", k=1)
    print(f"[warmup] keyword retrieval over {len(known_source_ids())} docs ok={bool(hits)} ({time.time() - t0:.1f}s)", flush=True)
    if not hits:
        raise SystemExit("[warmup] knowledge base returned nothing — retrieval would silently fail")


if __name__ == "__main__":
    main()
