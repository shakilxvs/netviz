use std::env;
use std::net::{TcpStream, ToSocketAddrs};
use std::process;
use std::time::{Duration, Instant};

fn main() {
    let args: Vec<String> = env::args().collect();
    if args.len() < 2 {
        eprintln!("usage: netdiag HOST [PORT] [TIMEOUT_MS]");
        process::exit(2);
    }
    let host = &args[1];
    let port: u16 = args.get(2).map(|v| v.parse()).transpose()
        .unwrap_or_else(|_| { eprintln!("invalid port"); process::exit(2) })
        .unwrap_or(443);
    let timeout_ms: u64 = args.get(3).map(|v| v.parse()).transpose()
        .unwrap_or_else(|_| { eprintln!("invalid timeout"); process::exit(2) })
        .unwrap_or(3000);
    if timeout_ms == 0 {
        eprintln!("timeout must be positive");
        process::exit(2);
    }

    let dns_start = Instant::now();
    let addresses: Vec<String> = match (host.as_str(), port).to_socket_addrs() {
        Ok(items) => {
            let mut values: Vec<String> = items.map(|item| item.ip().to_string()).collect();
            values.sort();
            values.dedup();
            values
        }
        Err(error) => {
            println!("{{\"target\":\"{}\",\"port\":{},\"ok\":false,\"dns_error\":\"{}\"}}",
                escape(host), port, escape(&error.to_string()));
            process::exit(1);
        }
    };
    let dns_ms = dns_start.elapsed().as_secs_f64() * 1000.0;

    let tcp_start = Instant::now();
    let timeout = Duration::from_millis(timeout_ms);
    let mut connected = false;
    let mut tcp_error = String::new();
    for address in (host.as_str(), port).to_socket_addrs().into_iter().flatten() {
        match TcpStream::connect_timeout(&address, timeout) {
            Ok(stream) => { connected = true; drop(stream); break; }
            Err(error) => tcp_error = error.to_string(),
        }
    }
    let tcp_ms = tcp_start.elapsed().as_secs_f64() * 1000.0;
    println!(
        "{{\"target\":\"{}\",\"port\":{},\"addresses\":[{}],\"dns_duration_ms\":{:.2},\"tcp_duration_ms\":{:.2},\"tcp_ok\":{},\"tcp_error\":\"{}\",\"ok\":{}}}",
        escape(host), port,
        addresses.iter().map(|v| format!("\"{}\"", escape(v))).collect::<Vec<_>>().join(","),
        dns_ms, tcp_ms, connected, escape(&tcp_error), connected
    );
    if !connected { process::exit(1); }
}

fn escape(value: &str) -> String {
    value.replace('\\', "\\\\").replace('"', "\\\"")
        .replace('\n', "\\n").replace('\r', "\\r")
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn escapes_json_strings() {
        assert_eq!(escape("a\"b"), "a\\\"b");
        assert_eq!(escape("line\nnext"), "line\\nnext");
    }

    #[test]
    fn localhost_resolves() {
        let result = ("localhost", 443).to_socket_addrs();
        assert!(result.is_ok());
        assert!(result.unwrap().next().is_some());
    }
}
