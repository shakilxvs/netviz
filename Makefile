.PHONY: test test-python test-go test-rust check-python check-go check-rust

test: test-python test-go test-rust

test-python:
	cd tools/python-netdiag && python -m unittest -v

test-go:
	cd tools/go-netdiag && go test -v ./...

test-rust:
	cd tools/rust-netdiag && cargo test --locked

check-python:
	python -m compileall -q tools/python-netdiag

check-go:
	cd tools/go-netdiag && go vet ./...

check-rust:
	cd tools/rust-netdiag && cargo check --locked
