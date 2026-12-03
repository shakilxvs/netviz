"""Unit tests for NetViz network diagnostics."""
import socket
import unittest
from unittest.mock import patch
from netdiag import diagnose, resolve_host, tcp_probe


class NetdiagTests(unittest.TestCase):
    @patch("netdiag.socket.getaddrinfo")
    def test_dns_success_deduplicates_addresses(self, mock_dns):
        mock_dns.return_value = [
            (2, 1, 6, "", ("203.0.113.8", 443)),
            (2, 1, 6, "", ("203.0.113.8", 443)),
        ]
        result = resolve_host("example.test")
        self.assertTrue(result["ok"])
        self.assertEqual(result["addresses"], ["203.0.113.8"])

    @patch("netdiag.socket.getaddrinfo", side_effect=socket.gaierror("lookup failed"))
    def test_dns_failure(self, _mock_dns):
        self.assertFalse(resolve_host("bad.invalid")["ok"])

    @patch("netdiag.socket.create_connection")
    def test_tcp_success(self, mock_connect):
        class Connection:
            def __enter__(self):
                return self
            def __exit__(self, *_args):
                return False
        mock_connect.return_value = Connection()
        self.assertTrue(tcp_probe("example.test")["ok"])

    @patch("netdiag.socket.create_connection", side_effect=OSError("refused"))
    def test_tcp_failure(self, _mock_connect):
        result = tcp_probe("127.0.0.1", 1)
        self.assertFalse(result["ok"])
        self.assertIn("refused", result["error"])

    @patch("netdiag.resolve_host", return_value={
        "host": "bad.invalid", "port": 443, "addresses": [],
        "duration_ms": 1, "ok": False, "error": "not found"})
    def test_diagnose_skips_tcp_when_dns_fails(self, _mock_dns):
        result = diagnose("bad.invalid")
        self.assertFalse(result["ok"])
        self.assertIn("Skipped", result["tcp"]["error"])


if __name__ == "__main__":
    unittest.main()
