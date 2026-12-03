package main

import (
	"net"
	"testing"
	"time"
)

func TestResolveLocalhost(t *testing.T) {
	result := ResolveHost("localhost", 443)
	if !result.OK || len(result.Addresses) == 0 {
		t.Fatalf("expected localhost to resolve, got %+v", result)
	}
}

func TestTCPProbeLocalListener(t *testing.T) {
	listener, err := net.Listen("tcp", "127.0.0.1:0")
	if err != nil {
		t.Fatal(err)
	}
	defer listener.Close()
	port := listener.Addr().(*net.TCPAddr).Port
	result := TCPProbe("127.0.0.1", port, time.Second)
	if !result.OK {
		t.Fatalf("expected local TCP connection to succeed: %+v", result)
	}
}

func TestTCPProbeClosedPort(t *testing.T) {
	listener, err := net.Listen("tcp", "127.0.0.1:0")
	if err != nil {
		t.Fatal(err)
	}
	port := listener.Addr().(*net.TCPAddr).Port
	_ = listener.Close()
	result := TCPProbe("127.0.0.1", port, 250*time.Millisecond)
	if result.OK {
		t.Fatalf("expected closed port to fail: %+v", result)
	}
}
