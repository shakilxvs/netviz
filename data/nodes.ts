export interface ServerNode {
  id: string;
  city: string;
  country: string;
  lat: number;
  lng: number;
  type: "origin" | "cdn" | "backbone" | "datacenter";
  avgLatency: number;
  uptime: number;
  packetsToday: number;
  provider: string;
  color: string;
}

export const SERVER_NODES: ServerNode[] = [
  {
    id: "nyc",
    city: "New York",
    country: "United States",
    lat: 40.7128,
    lng: -74.006,
    type: "datacenter",
    avgLatency: 12,
    uptime: 99.97,
    packetsToday: 8423190,
    provider: "AWS us-east-1",
    color: "#3b82f6",
  },
  {
    id: "lon",
    city: "London",
    country: "United Kingdom",
    lat: 51.5074,
    lng: -0.1278,
    type: "cdn",
    avgLatency: 28,
    uptime: 99.95,
    packetsToday: 6182430,
    provider: "Cloudflare LHR",
    color: "#06b6d4",
  },
  {
    id: "fra",
    city: "Frankfurt",
    country: "Germany",
    lat: 50.1109,
    lng: 8.6821,
    type: "backbone",
    avgLatency: 22,
    uptime: 99.99,
    packetsToday: 7391200,
    provider: "AWS eu-central-1",
    color: "#10b981",
  },
  {
    id: "sgp",
    city: "Singapore",
    country: "Singapore",
    lat: 1.3521,
    lng: 103.8198,
    type: "cdn",
    avgLatency: 45,
    uptime: 99.93,
    packetsToday: 5124800,
    provider: "GCP asia-southeast1",
    color: "#3b82f6",
  },
  {
    id: "tyo",
    city: "Tokyo",
    country: "Japan",
    lat: 35.6762,
    lng: 139.6503,
    type: "datacenter",
    avgLatency: 38,
    uptime: 99.96,
    packetsToday: 9201400,
    provider: "AWS ap-northeast-1",
    color: "#06b6d4",
  },
  {
    id: "gru",
    city: "São Paulo",
    country: "Brazil",
    lat: -23.5505,
    lng: -46.6333,
    type: "cdn",
    avgLatency: 68,
    uptime: 99.88,
    packetsToday: 2891300,
    provider: "Azure brazilsouth",
    color: "#f59e0b",
  },
  {
    id: "syd",
    city: "Sydney",
    country: "Australia",
    lat: -33.8688,
    lng: 151.2093,
    type: "datacenter",
    avgLatency: 55,
    uptime: 99.91,
    packetsToday: 3412700,
    provider: "AWS ap-southeast-2",
    color: "#10b981",
  },
  {
    id: "bom",
    city: "Mumbai",
    country: "India",
    lat: 19.076,
    lng: 72.8777,
    type: "cdn",
    avgLatency: 52,
    uptime: 99.89,
    packetsToday: 4203600,
    provider: "AWS ap-south-1",
    color: "#3b82f6",
  },
  {
    id: "yyz",
    city: "Toronto",
    country: "Canada",
    lat: 43.6532,
    lng: -79.3832,
    type: "backbone",
    avgLatency: 18,
    uptime: 99.94,
    packetsToday: 3829100,
    provider: "Azure canadacentral",
    color: "#06b6d4",
  },
  {
    id: "ams",
    city: "Amsterdam",
    country: "Netherlands",
    lat: 52.3676,
    lng: 4.9041,
    type: "backbone",
    avgLatency: 25,
    uptime: 99.98,
    packetsToday: 5672400,
    provider: "Cloudflare AMS",
    color: "#10b981",
  },
];

export const ARC_ROUTES = [
  { src: "nyc", dst: "lon" },
  { src: "lon", dst: "fra" },
  { src: "fra", dst: "ams" },
  { src: "nyc", dst: "yyz" },
  { src: "sgp", dst: "tyo" },
  { src: "sgp", dst: "bom" },
  { src: "fra", dst: "sgp" },
  { src: "nyc", dst: "gru" },
  { src: "lon", dst: "syd" },
  { src: "tyo", dst: "syd" },
  { src: "nyc", dst: "tyo" },
  { src: "fra", dst: "bom" },
];

export function getNodeById(id: string): ServerNode | undefined {
  return SERVER_NODES.find((n) => n.id === id);
}
