package main

import (
	"encoding/json"
	"flag"
	"fmt"
	"os"
	"time"
)

func main() {
	port := flag.Int("port", 443, "TCP port to test")
	timeout := flag.Duration("timeout", 3*time.Second, "TCP connection timeout")
	pretty := flag.Bool("pretty", false, "pretty-print JSON")
	flag.Parse()
	if flag.NArg() != 1 {
		fmt.Fprintln(os.Stderr, "usage: netdiag [--port 443] [--timeout 3s] [--pretty] HOST")
		os.Exit(2)
	}
	if *port < 1 || *port > 65535 || *timeout <= 0 {
		fmt.Fprintln(os.Stderr, "port must be 1-65535 and timeout must be positive")
		os.Exit(2)
	}
	report := Diagnose(flag.Arg(0), *port, *timeout)
	var output []byte
	var err error
	if *pretty {
		output, err = json.MarshalIndent(report, "", "  ")
	} else {
		output, err = json.Marshal(report)
	}
	if err != nil {
		fmt.Fprintln(os.Stderr, err)
		os.Exit(2)
	}
	fmt.Println(string(output))
	if !report.OK {
		os.Exit(1)
	}
}
