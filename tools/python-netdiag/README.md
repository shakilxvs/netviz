# NetViz Python Network Diagnostics

A dependency-free companion CLI for checking DNS resolution and TCP connectivity.

## Requirements

- Python 3.9+
- No third-party dependencies

## Usage

Run from the repository root:

    python tools/python-netdiag/cli.py example.com --pretty
    python tools/python-netdiag/cli.py example.com --port 8443 --timeout 5

The JSON result includes resolved addresses, DNS duration, TCP connection
duration, and success or error details. Exit codes: 0 for success, 1 for a
network check failure, and 2 for invalid arguments.

## Tests

    cd tools/python-netdiag
    python -m unittest -v

## Safety

The tool performs a DNS lookup and a single outbound TCP connection to the
explicitly supplied host and port. It does not scan port ranges, send
application payloads, or collect traffic from other devices.
