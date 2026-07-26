export type DeviceStatus = 'online' | 'offline' | 'idle'

export type Device = {
  id: string
  name: string
  hostname: string
  os: string
  osVersion: string
  ip: string
  location: string
  status: DeviceStatus
  lastSeen: string
  uptime: string
  agentVersion: string
  cpuModel: string
  cpuCores: number
  totalRamGb: number
  totalDiskGb: number
  usedDiskGb: number
  // live-ish baseline metrics (percent)
  cpu: number
  ram: number
  disk: number
  netDownMbps: number
  netUpMbps: number
  tags: string[]
}

export type ProcessInfo = {
  pid: number
  name: string
  user: string
  cpu: number
  memMb: number
  status: 'running' | 'sleeping'
}

export type FileEntry = {
  name: string
  type: 'folder' | 'file'
  size: number
  modified: string
  kind?: string
}

export type LogEntry = {
  id: string
  time: string
  actor: string
  action: string
  target: string
  level: 'info' | 'warning' | 'critical'
  ip: string
}

export const devices: Device[] = [
  {
    id: 'dev-001',
    name: 'Studio Workstation',
    hostname: 'DESKTOP-STUDIO01',
    os: 'Windows',
    osVersion: '11 Pro 23H2',
    ip: '10.0.4.21',
    location: 'HQ · Berlin',
    status: 'online',
    lastSeen: 'now',
    uptime: '6d 14h',
    agentVersion: '1.4.2',
    cpuModel: 'AMD Ryzen 9 7950X',
    cpuCores: 16,
    totalRamGb: 64,
    totalDiskGb: 2048,
    usedDiskGb: 1240,
    cpu: 34,
    ram: 58,
    disk: 61,
    netDownMbps: 42,
    netUpMbps: 8,
    tags: ['workstation', 'design'],
  },
  {
    id: 'dev-002',
    name: 'Build Server',
    hostname: 'SRV-BUILD-02',
    os: 'Windows',
    osVersion: 'Server 2022',
    ip: '10.0.1.8',
    location: 'HQ · Berlin',
    status: 'online',
    lastSeen: 'now',
    uptime: '31d 2h',
    agentVersion: '1.4.2',
    cpuModel: 'Intel Xeon Gold 6338',
    cpuCores: 32,
    totalRamGb: 128,
    totalDiskGb: 4096,
    usedDiskGb: 900,
    cpu: 78,
    ram: 71,
    disk: 22,
    netDownMbps: 120,
    netUpMbps: 64,
    tags: ['server', 'ci'],
  },
  {
    id: 'dev-003',
    name: 'Reception Laptop',
    hostname: 'LT-FRONT-03',
    os: 'Windows',
    osVersion: '11 Home 23H2',
    ip: '10.0.4.55',
    location: 'HQ · Berlin',
    status: 'idle',
    lastSeen: '4m ago',
    uptime: '1d 3h',
    agentVersion: '1.4.1',
    cpuModel: 'Intel Core i5-1240P',
    cpuCores: 12,
    totalRamGb: 16,
    totalDiskGb: 512,
    usedDiskGb: 310,
    cpu: 6,
    ram: 41,
    disk: 61,
    netDownMbps: 2,
    netUpMbps: 1,
    tags: ['laptop', 'kiosk'],
  },
  {
    id: 'dev-004',
    name: 'Remote Sales — Anna',
    hostname: 'LT-SALES-ANNA',
    os: 'Windows',
    osVersion: '11 Pro 22H2',
    ip: '84.112.9.14',
    location: 'Remote · Vienna',
    status: 'online',
    lastSeen: 'now',
    uptime: '2d 19h',
    agentVersion: '1.4.2',
    cpuModel: 'Intel Core i7-1355U',
    cpuCores: 10,
    totalRamGb: 32,
    totalDiskGb: 1024,
    usedDiskGb: 512,
    cpu: 22,
    ram: 49,
    disk: 50,
    netDownMbps: 18,
    netUpMbps: 4,
    tags: ['laptop', 'sales', 'remote'],
  },
  {
    id: 'dev-005',
    name: 'Lab Test Rig',
    hostname: 'PC-LAB-05',
    os: 'Windows',
    osVersion: '10 Pro 22H2',
    ip: '10.0.7.90',
    location: 'HQ · Berlin',
    status: 'offline',
    lastSeen: '2h 12m ago',
    uptime: '—',
    agentVersion: '1.3.9',
    cpuModel: 'Intel Core i3-10100',
    cpuCores: 4,
    totalRamGb: 8,
    totalDiskGb: 256,
    usedDiskGb: 180,
    cpu: 0,
    ram: 0,
    disk: 70,
    netDownMbps: 0,
    netUpMbps: 0,
    tags: ['lab', 'legacy'],
  },
  {
    id: 'dev-006',
    name: 'Media Encoder',
    hostname: 'SRV-MEDIA-06',
    os: 'Windows',
    osVersion: 'Server 2022',
    ip: '10.0.1.12',
    location: 'HQ · Berlin',
    status: 'online',
    lastSeen: 'now',
    uptime: '12d 7h',
    agentVersion: '1.4.2',
    cpuModel: 'AMD Ryzen Threadripper 3960X',
    cpuCores: 24,
    totalRamGb: 128,
    totalDiskGb: 8192,
    usedDiskGb: 6100,
    cpu: 91,
    ram: 83,
    disk: 74,
    netDownMbps: 8,
    netUpMbps: 210,
    tags: ['server', 'media'],
  },
]

export const processesByDevice: Record<string, ProcessInfo[]> = {
  default: [
    { pid: 4821, name: 'chrome.exe', user: 'anna', cpu: 12.4, memMb: 842, status: 'running' },
    { pid: 1204, name: 'System', user: 'SYSTEM', cpu: 3.1, memMb: 128, status: 'running' },
    { pid: 9932, name: 'Code.exe', user: 'anna', cpu: 8.7, memMb: 1240, status: 'running' },
    { pid: 6610, name: 'explorer.exe', user: 'anna', cpu: 1.2, memMb: 96, status: 'running' },
    { pid: 3345, name: 'node.exe', user: 'anna', cpu: 22.9, memMb: 512, status: 'running' },
    { pid: 7781, name: 'Teams.exe', user: 'anna', cpu: 4.5, memMb: 610, status: 'sleeping' },
    { pid: 2290, name: 'MsMpEng.exe', user: 'SYSTEM', cpu: 6.8, memMb: 340, status: 'running' },
    { pid: 5567, name: 'svchost.exe', user: 'SYSTEM', cpu: 0.4, memMb: 42, status: 'sleeping' },
    { pid: 8123, name: 'spotify.exe', user: 'anna', cpu: 2.1, memMb: 280, status: 'sleeping' },
    { pid: 1090, name: 'sentinel-agent.exe', user: 'SYSTEM', cpu: 0.9, memMb: 58, status: 'running' },
  ],
}

export const filesByPath: FileEntry[] = [
  { name: 'Documents', type: 'folder', size: 0, modified: '2 days ago' },
  { name: 'Downloads', type: 'folder', size: 0, modified: '3h ago' },
  { name: 'Projects', type: 'folder', size: 0, modified: '12m ago' },
  { name: 'Backups', type: 'folder', size: 0, modified: '1 week ago' },
  { name: 'quarterly-report.pdf', type: 'file', size: 4_200_000, modified: 'yesterday', kind: 'PDF' },
  { name: 'build-config.json', type: 'file', size: 12_400, modified: '12m ago', kind: 'JSON' },
  { name: 'deploy.ps1', type: 'file', size: 8_900, modified: '1h ago', kind: 'Script' },
  { name: 'database-dump.sql', type: 'file', size: 92_000_000, modified: '4h ago', kind: 'SQL' },
  { name: 'promo-render.mp4', type: 'file', size: 1_800_000_000, modified: '2 days ago', kind: 'Video' },
  { name: 'notes.txt', type: 'file', size: 2_100, modified: '30m ago', kind: 'Text' },
]

export const auditLog: LogEntry[] = [
  { id: 'l1', time: '10:42:18', actor: 'you', action: 'Started remote session', target: 'Studio Workstation', level: 'info', ip: '84.112.9.14' },
  { id: 'l2', time: '10:39:02', actor: 'you', action: 'Terminated process node.exe (3345)', target: 'Build Server', level: 'warning', ip: '84.112.9.14' },
  { id: 'l3', time: '10:31:55', actor: 'system', action: 'Agent reconnected', target: 'Media Encoder', level: 'info', ip: '10.0.1.12' },
  { id: 'l4', time: '10:15:40', actor: 'you', action: 'Downloaded database-dump.sql', target: 'Build Server', level: 'warning', ip: '84.112.9.14' },
  { id: 'l5', time: '09:58:11', actor: 'system', action: 'Agent went offline', target: 'Lab Test Rig', level: 'critical', ip: '10.0.7.90' },
  { id: 'l6', time: '09:44:20', actor: 'you', action: 'Signed in with 2FA', target: 'Console', level: 'info', ip: '84.112.9.14' },
  { id: 'l7', time: '09:30:03', actor: 'system', action: 'Scheduled backup completed', target: 'Studio Workstation', level: 'info', ip: '10.0.4.21' },
]

export function generateSeries(base: number, points = 40, volatility = 8): number[] {
  const series: number[] = []
  let value = base
  for (let i = 0; i < points; i++) {
    value += (Math.random() - 0.5) * volatility
    value = Math.max(2, Math.min(98, value))
    series.push(Math.round(value))
  }
  return series
}

export const currentUser = {
  name: 'Jordan Reyes',
  email: 'jordan@sentinelrc.io',
  role: 'Administrator',
  initials: 'JR',
}
