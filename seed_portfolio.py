"""Standalone seed runner executed by Vercel build_files.sh or local CLI."""
import os
import sys
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent
if str(BASE_DIR) not in sys.path:
    sys.path.insert(0, str(BASE_DIR))

os.environ.setdefault("DJANGO_SETTINGS_MODULE", "portfolio_project.settings")

import django  # noqa: E402

django.setup()

from core.management.commands.seed_portfolio import run_canonical_seed  # noqa: E402

if __name__ == "__main__":
    run_canonical_seed()
    print("Canonical portfolio content seeded successfully!")
