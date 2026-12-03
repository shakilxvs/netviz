"""CLI for NetViz Python network diagnostics."""
import argparse
import json
import sys

try:
    from .netdiag import diagnose
except ImportError:
    from netdiag import diagnose


def main():
    parser = argparse.ArgumentParser(description="Check DNS and TCP connectivity.")
    parser.add_argument("host", help="Hostname or IP address")
    parser.add_argument("--port", type=int, default=443)
    parser.add_argument("--timeout", type=float, default=3.0)
    parser.add_argument("--pretty", action="store_true")
    args = parser.parse_args()

    if not 1 <= args.port <= 65535 or args.timeout <= 0:
        parser.error("port must be 1-65535 and timeout must be positive")

    result = diagnose(args.host, args.port, args.timeout)
    print(json.dumps(result, indent=2 if args.pretty else None))
    return 0 if result["ok"] else 1


if __name__ == "__main__":
    sys.exit(main())
