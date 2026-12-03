# NetViz — Internet Traffic Visualizer

> Watch your data travel across the internet in real time.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/shakilxvs/netviz)

## What it does

**NetViz** is an interactive, real-time visualization of how internet traffic flows from your browser to a destination server and back. It features:

- 🌍 **Interactive 3D Globe** — animated packet arcs between 10 major server nodes worldwide
- 📋 **Step-by-step Journey** — animated trace of all 10 hops (Browser → DNS → ISP → Backbone → CDN → Load Balancer → Server → DB → Response → Screen)
- 📊 **Live Stats Bar** — real-time counters for packets, latency, uptime, and data transferred
- 🖱️ **Node Inspector** — click any globe marker to see server details
- ⚡ **Speed Control** — Slow / Normal / Fast packet animation modes
- 🌐 **Custom URL trace** — enter any domain to simulate a route trace
- 📱 **Mobile responsive** — 2D packet flow diagram on small screens

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Animation | Framer Motion |
| 3D Globe | react-globe.gl + Three.js |
| Icons | Lucide React |
| Deployment | Vercel |

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm / yarn / pnpm

### Installation

```bash
# Clone the repository
git clone https://github.com/shakilxvs/netviz.git

# Navigate to project
cd netviz

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for production

```bash
npm run build
npm start
```

## Deploy to Vercel

The easiest way to deploy is to use the [Vercel Platform](https://vercel.com):

1. Push your code to GitHub
2. Import the repo in Vercel dashboard
3. Click **Deploy** — zero config needed

Or use the Vercel CLI:

```bash
npm i -g vercel
vercel --prod
```

## Project Structure

```
netviz/
├── app/
│   ├── layout.tsx       # Root layout with metadata
│   ├── page.tsx         # Main app page
│   └── globals.css      # Global styles + animations
├── components/
│   ├── Globe.tsx        # 3D interactive globe
│   ├── Sidebar.tsx      # Journey steps panel
│   ├── StepCard.tsx     # Individual step component
│   ├── StatsBar.tsx     # Live stats header
│   ├── PacketFlow.tsx   # Mobile 2D packet flow
│   ├── InfoModal.tsx    # Node detail modal
│   └── Navbar.tsx       # Top navigation
├── data/
│   └── nodes.ts         # Server locations + routes
├── hooks/
│   └── usePacketSimulation.ts  # Simulation logic
└── lib/
    └── utils.ts         # Utility functions
```

## Features in Detail

### 3D Globe
- Dark ocean with subtle grid overlay
- 10 glowing server nodes across major cities
- Animated arc routes between nodes (Blue = normal, Green = success, Yellow = slow, Red = error)
- Auto-rotates when idle; drag to manually explore
- Hover tooltips and click-to-inspect

### Journey Sidebar
- 10 animated steps from browser to server and back
- Each step shows: icon, title, detail text
- Active step glows with animated border
- Completed steps show green checkmark
- Progress bar shows overall completion

### Stats Bar
- All values update every 2 seconds
- Animated number transitions
- Latency color-codes (green → yellow → red)

## Configuration

### Adding custom server nodes

Edit `data/nodes.ts` to add your own nodes:

```typescript
{
  id: "custom",
  city: "Your City",
  country: "Country",
  lat: 0.0,
  lng: 0.0,
  type: "cdn",
  avgLatency: 30,
  uptime: 99.9,
  packetsToday: 1000000,
  provider: "Your Provider",
  color: "#3b82f6",
}
```

## Network Diagnostics Toolkits

NetViz also includes small, dependency-free command-line tools for measuring DNS
resolution and TCP connectivity. These tools perform real checks against the
host and port supplied by the operator; they do not scan port ranges or capture
third-party traffic.

| Language | Location | Run |
|---|---|---|
| Python | `tools/python-netdiag` | `python tools/python-netdiag/cli.py example.com --pretty` |
| Go | `tools/go-netdiag` | `cd tools/go-netdiag && go run . --pretty example.com` |
| Rust | `tools/rust-netdiag` | `cd tools/rust-netdiag && cargo run -- example.com` |

### Run the test suites

Run every language test suite from the repository root with `make test`.
Run static checks with `make check-python check-go check-rust`.

Individual commands:

- Python: `cd tools/python-netdiag && python -m unittest -v`
- Go: `cd tools/go-netdiag && go test -v ./...`
- Rust: `cd tools/rust-netdiag && cargo test --locked`

GitHub Actions runs all three suites when these toolkits change.

## License

MIT — free to use, modify, and deploy.

---

Built with ❤️ using Next.js, Three.js, and Framer Motion.
