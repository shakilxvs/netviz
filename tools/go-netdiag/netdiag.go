package main

import (
	"net"
	"sort"
	"strconv"
	"time"
)

type Result struct {
	Host       string   `json:"host"`
	Port       int      `json:"port"`
	Addresses  []string `json:"addresses,omitempty"`
	DurationMS float64  `json:"duration_ms"`
	OK         bool     `json:"ok"`
	Error      string   `json:"error,omitempty"`
}

type Report struct {
	Target string `json:"target"`
	Port   int    `json:"port"`
	DNS    Result `json:"dns"`
	TCP    Result `json:"tcp"`
	OK     bool   `json:"ok"`
}

func ResolveHost(host string, port int) Result {
	start := time.Now()
	addresses, err := net.LookupHost(host)
	result := Result{Host: host, Port: port, DurationMS: float64(time.Since(start).Microseconds()) / 1000}
	if err != nil {
		result.Error = err.Error()
		return result
	}
	unique := make(map[string]struct{}, len(addresses))
	for _, address := range addresses {
		unique[address] = struct{}{}
	}
	for address := range unique {
		result.Addresses = append(result.Addresses, address)
	}
	sort.Strings(result.Addresses)
	result.OK = len(result.Addresses) > 0
	if !result.OK {
		result.Error = "no addresses returned"
	}
	return result
}

func TCPProbe(host string, port int, timeout time.Duration) Result {
	start := time.Now()
	result := Result{Host: host, Port: port}
	conn, err := net.DialTimeout("tcp", net.JoinHostPort(host, strconv.Itoa(port)), timeout)
	result.DurationMS = float64(time.Since(start).Microseconds()) / 1000
	if err != nil {
		result.Error = err.Error()
		return result
	}
	_ = conn.Close()
	result.OK = true
	return result
}

func Diagnose(host string, port int, timeout time.Duration) Report {
	dns := ResolveHost(host, port)
	tcp := Result{Host: host, Port: port, Error: "skipped because DNS resolution failed"}
	if dns.OK {
		tcp = TCPProbe(host, port, timeout)
	}
	return Report{Target: host, Port: port, DNS: dns, TCP: tcp, OK: dns.OK && tcp.OK}
}
