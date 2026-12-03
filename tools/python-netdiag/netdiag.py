"""NetViz DNS and TCP diagnostics."""
import socket
import time


def resolve_host(host, port=443):
    started = time.perf_counter()
    try:
        records = socket.getaddrinfo(host, port, type=socket.SOCK_STREAM)
        addresses = sorted({record[4][0] for record in records})
        return {"host": host, "port": port, "addresses": addresses,
                "duration_ms": round((time.perf_counter() - started) * 1000, 2),
                "ok": bool(addresses), "error": None if addresses else "No addresses returned"}
    except socket.gaierror as exc:
        return {"host": host, "port": port, "addresses": [],
                "duration_ms": round((time.perf_counter() - started) * 1000, 2),
                "ok": False, "error": str(exc)}


def tcp_probe(host, port=443, timeout=3.0):
    started = time.perf_counter()
    try:
        with socket.create_connection((host, port), timeout=timeout):
            return {"host": host, "port": port,
                    "duration_ms": round((time.perf_counter() - started) * 1000, 2),
                    "ok": True, "error": None}
    except OSError as exc:
        return {"host": host, "port": port,
                "duration_ms": round((time.perf_counter() - started) * 1000, 2),
                "ok": False, "error": str(exc)}


def diagnose(host, port=443, timeout=3.0):
    dns = resolve_host(host, port)
    tcp = tcp_probe(host, port, timeout) if dns["ok"] else {
        "host": host, "port": port, "duration_ms": None, "ok": False,
        "error": "Skipped because DNS resolution failed"}
    return {"target": host, "port": port, "dns": dns, "tcp": tcp,
            "ok": dns["ok"] and tcp["ok"]}
