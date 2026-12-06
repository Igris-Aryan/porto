import React, { useState, useEffect, useRef } from 'react';
import { 
  ShieldAlert, 
  ShieldCheck, 
  Zap, 
  Activity, 
  Radio, 
  RefreshCw, 
  Sliders, 
  Cpu, 
  AlertTriangle, 
  Terminal as TerminalIcon, 
  Play, 
  Pause,
  Lock,
  Unlock,
  Power
} from 'lucide-react';
import { playUiClick, playUiHover, playSuccessChord } from '../utils/audio';

type AttackType = 'none' | 'modbus_coil' | 'false_data' | 'dnp3_flood' | 'mitm_replay';
type ThreatLevel = 'NOMINAL' | 'ELEVATED' | 'CRITICAL';

interface SubstationNode {
  id: string;
  name: string;
  type: 'GENERATION' | 'TRANSMISSION' | 'DISTRIBUTION' | 'RTU_EDGE';
  voltage: string;
  loadMW: number;
  status: 'ONLINE' | 'ISOLATED' | 'ATTACKED';
  breakerClosed: boolean;
}

interface PacketLog {
  id: string;
  time: string;
  protocol: 'MODBUS/TCP' | 'DNP3' | 'IEC-60870' | 'ICCP';
  src: string;
  dst: string;
  func: string;
  status: 'NOMINAL' | 'ANOMALY' | 'BLOCKED';
  detail: string;
}

interface ScadaSandboxProps {
  onCursorChange?: (mode: 'default' | 'hover') => void;
}

export const ScadaSandbox: React.FC<ScadaSandboxProps> = ({ onCursorChange }) => {
  // Simulation State
  const [activeAttack, setActiveAttack] = useState<AttackType>('none');
  const [autoDefense, setAutoDefense] = useState<boolean>(true);
  const [isRunning, setIsRunning] = useState<boolean>(true);
  const [threatLevel, setThreatLevel] = useState<ThreatLevel>('NOMINAL');

  // Metrics
  const [frequency, setFrequency] = useState<number>(50.00); // Hz
  const [totalLoad, setTotalLoad] = useState<number>(482.4); // MW
  const [packetRate, setPacketRate] = useState<number>(128); // pps
  const [mitigationLatency, setMitigationLatency] = useState<number>(0); // ms
  const [blockedPacketsCount, setBlockedPacketsCount] = useState<number>(0);

  // Topological Grid Nodes
  const [nodes, setNodes] = useState<SubstationNode[]>([
    {
      id: 'gen-01',
      name: 'GEN-01 (400kV BUS)',
      type: 'GENERATION',
      voltage: '400.0 kV',
      loadMW: 260.0,
      status: 'ONLINE',
      breakerClosed: true
    },
    {
      id: 'sub-alpha',
      name: 'SUB-ALPHA (220kV IND)',
      type: 'TRANSMISSION',
      voltage: '220.0 kV',
      loadMW: 145.2,
      status: 'ONLINE',
      breakerClosed: true
    },
    {
      id: 'sub-beta',
      name: 'SUB-BETA (33kV URBAN)',
      type: 'DISTRIBUTION',
      voltage: '33.0 kV',
      loadMW: 77.2,
      status: 'ONLINE',
      breakerClosed: true
    },
    {
      id: 'rtu-edge',
      name: 'RTU-EDGE (PLC / RELAY)',
      type: 'RTU_EDGE',
      voltage: '11.0 kV',
      loadMW: 14.8,
      status: 'ONLINE',
      breakerClosed: true
    }
  ]);

  // Rolling Packet Stream
  const [packets, setPackets] = useState<PacketLog[]>([
    {
      id: 'p-1',
      time: '12:00:01.104',
      protocol: 'MODBUS/TCP',
      src: '192.168.10.24',
      dst: '192.168.10.1',
      func: 'FC 03 (Read Holding Reg)',
      status: 'NOMINAL',
      detail: 'Telemetry query: Voltage = 220.0kV'
    },
    {
      id: 'p-2',
      time: '12:00:01.218',
      protocol: 'DNP3',
      src: '192.168.10.12',
      dst: '192.168.10.1',
      func: 'Class 1/2/3 Poll',
      status: 'NOMINAL',
      detail: 'Substation sync response ACK'
    }
  ]);

  // Audio trigger timestamp protection
  const lastAlertAudioRef = useRef<number>(0);

  // Main 10Hz Telemetry & Physics Simulation Loop
  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      const now = new Date();
      const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}.${String(Math.floor(now.getMilliseconds())).padStart(3, '0')}`;

      // 1. Process Attack Impacts on Telemetry
      let targetFreq = 50.00;
      let targetPacketRate = 120 + Math.floor(Math.random() * 20);
      let newThreat: ThreatLevel = 'NOMINAL';

      if (activeAttack === 'modbus_coil') {
        newThreat = 'CRITICAL';
        targetFreq = 48.72 + (Math.random() * 0.3 - 0.15);
        targetPacketRate = 340 + Math.floor(Math.random() * 50);

        // RTU node gets compromised
        setNodes(prev => prev.map(n => {
          if (n.id === 'rtu-edge') {
            return { ...n, status: 'ATTACKED', breakerClosed: autoDefense ? false : false };
          }
          return n;
        }));

      } else if (activeAttack === 'false_data') {
        newThreat = 'ELEVATED';
        targetFreq = 51.48 + (Math.random() * 0.4 - 0.2);
        targetPacketRate = 260 + Math.floor(Math.random() * 40);

        setNodes(prev => prev.map(n => {
          if (n.id === 'sub-alpha') return { ...n, status: 'ATTACKED' };
          return n;
        }));

      } else if (activeAttack === 'dnp3_flood') {
        newThreat = 'CRITICAL';
        targetFreq = 49.30 + (Math.random() * 0.2 - 0.1);
        targetPacketRate = 1850 + Math.floor(Math.random() * 300);

        setNodes(prev => prev.map(n => {
          if (n.id === 'sub-beta' || n.id === 'rtu-edge') return { ...n, status: 'ATTACKED' };
          return n;
        }));

      } else if (activeAttack === 'mitm_replay') {
        newThreat = 'ELEVATED';
        targetFreq = 50.35 + (Math.random() * 0.2 - 0.1);
        targetPacketRate = 410 + Math.floor(Math.random() * 60);

        setNodes(prev => prev.map(n => {
          if (n.id === 'sub-alpha') return { ...n, status: 'ATTACKED' };
          return n;
        }));

      } else {
        // Nominal natural drift (±0.02 Hz)
        targetFreq = 50.00 + (Math.random() * 0.04 - 0.02);
        newThreat = 'NOMINAL';

        setNodes(prev => prev.map(n => ({
          ...n,
          status: n.breakerClosed ? 'ONLINE' : 'ISOLATED'
        })));
      }

      // Smooth frequency & telemetry transition
      setFrequency(prev => +(prev + (targetFreq - prev) * 0.25).toFixed(2));
      setPacketRate(targetPacketRate);
      setThreatLevel(newThreat);

      // 2. Generate Real-Time Packet Stream
      const newPacketId = `p-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
      let newPacket: PacketLog;

      if (activeAttack === 'modbus_coil') {
        const isBlocked = autoDefense;
        newPacket = {
          id: newPacketId,
          time: timeStr,
          protocol: 'MODBUS/TCP',
          src: '10.0.4.88 (UNAUTHORIZED)',
          dst: '192.168.10.15 (RTU-01)',
          func: 'FC 05 (Force Single Coil: 0x00)',
          status: isBlocked ? 'BLOCKED' : 'ANOMALY',
          detail: isBlocked ? 'Blocked by AI Zero-Trust Rules (MITIGATED in 84ms)' : 'BREACH: Breaker forced OPEN without SCADA authorization!'
        };
        if (isBlocked) {
          setBlockedPacketsCount(c => c + 1);
          setMitigationLatency(84);
        }
      } else if (activeAttack === 'false_data') {
        const isBlocked = autoDefense;
        newPacket = {
          id: newPacketId,
          time: timeStr,
          protocol: 'MODBUS/TCP',
          src: '192.168.10.11',
          dst: '192.168.10.1',
          func: 'FC 16 (Write Mult Reg)',
          status: isBlocked ? 'BLOCKED' : 'ANOMALY',
          detail: isBlocked ? 'Kalman Filter Residual > Threshold (Spoofed Phase Ang discarded)' : 'Injected forged frequency data (+1.48 Hz deviation)'
        };
        if (isBlocked) {
          setBlockedPacketsCount(c => c + 1);
          setMitigationLatency(112);
        }
      } else if (activeAttack === 'dnp3_flood') {
        const isBlocked = autoDefense;
        newPacket = {
          id: newPacketId,
          time: timeStr,
          protocol: 'DNP3',
          src: '172.16.8.0/24 (SYN/RSP FLOOD)',
          dst: '192.168.10.1',
          func: 'Unsolicited Msg Flood (Buffer Saturation)',
          status: isBlocked ? 'BLOCKED' : 'ANOMALY',
          detail: isBlocked ? 'Adaptive Rate-Limiting engaged: 94% rogue frames dropped' : 'Buffer Overflow imminent: RTU queue latency > 1400ms'
        };
        if (isBlocked) {
          setBlockedPacketsCount(c => c + 1);
          setMitigationLatency(68);
        }
      } else if (activeAttack === 'mitm_replay') {
        const isBlocked = autoDefense;
        newPacket = {
          id: newPacketId,
          time: timeStr,
          protocol: 'IEC-60870',
          src: '10.0.12.99 (INTERCEPTOR)',
          dst: '192.168.10.1',
          func: 'ASDU 100 (Replay Frame Sequence)',
          status: isBlocked ? 'BLOCKED' : 'ANOMALY',
          detail: isBlocked ? 'HMAC Replay Window Expired (Nonce mismatch)' : 'Replaying stale circuit telemetry from 04:12 UTC'
        };
        if (isBlocked) {
          setBlockedPacketsCount(c => c + 1);
          setMitigationLatency(96);
        }
      } else {
        // Nominal random polling
        const sampleFuncs = [
          'FC 03 (Read Holding Reg)',
          'FC 04 (Read Input Reg)',
          'Class 1 Event Poll',
          'Interrogation Command (C_IC_NA_1)'
        ];
        newPacket = {
          id: newPacketId,
          time: timeStr,
          protocol: Math.random() > 0.4 ? 'MODBUS/TCP' : 'DNP3',
          src: '192.168.10.1',
          dst: '192.168.10.24',
          func: sampleFuncs[Math.floor(Math.random() * sampleFuncs.length)],
          status: 'NOMINAL',
          detail: 'Substation telemetry synchronized successfully'
        };
      }

      setPackets(prev => [newPacket, ...prev.slice(0, 19)]);

      // 3. Automated Defense Auto-Recovery Logic
      if (activeAttack !== 'none' && autoDefense) {
        // AI Defense automatically absorbs and stabilizes within 2.5 seconds
        if (Date.now() - (lastAlertAudioRef.current || 0) > 4000) {
          lastAlertAudioRef.current = Date.now();
        }
      }
    }, 450);

    return () => clearInterval(interval);
  }, [isRunning, activeAttack, autoDefense]);

  // Attack trigger handler
  const triggerAttack = (attack: AttackType) => {
    playUiClick();
    if (activeAttack === attack) {
      // Toggle off
      setActiveAttack('none');
      setThreatLevel('NOMINAL');
      playSuccessChord();
    } else {
      setActiveAttack(attack);
      // If auto-defense is active, schedule acoustic mitigation chord
      if (autoDefense) {
        setTimeout(() => {
          playSuccessChord();
        }, 1200);
      }
    }
  };

  // Toggle Breaker manually
  const toggleBreaker = (nodeId: string) => {
    playUiClick();
    setNodes(prev => prev.map(n => {
      if (n.id === nodeId) {
        const nextState = !n.breakerClosed;
        return {
          ...n,
          breakerClosed: nextState,
          status: nextState ? 'ONLINE' : 'ISOLATED'
        };
      }
      return n;
    }));
  };

  // Reset Grid to Perfect Nominal
  const resetGrid = () => {
    playUiClick();
    setActiveAttack('none');
    setThreatLevel('NOMINAL');
    setFrequency(50.00);
    setPacketRate(124);
    setNodes(prev => prev.map(n => ({
      ...n,
      breakerClosed: true,
      status: 'ONLINE'
    })));
    setBlockedPacketsCount(0);
    setMitigationLatency(0);
    playSuccessChord();
  };

  return (
    <div className="rounded-2xl border border-white/10 bg-[#090a0d] p-4 sm:p-6 shadow-2xl relative overflow-hidden font-mono select-none">
      {/* Top Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-white/10 gap-3">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-[#ff007f]/20 border border-[#ff007f]/50 text-[#ff007f] shadow-[0_0_12px_rgba(255,0,127,0.3)]">
            <Radio className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-sm sm:text-base font-bold text-white tracking-wide">
                CYBER-PHYSICAL SCADA GRID DEFENSE
              </span>
              <span className="text-[10px] py-0.5 px-2 rounded-full border border-[#ccff00]/40 bg-[#ccff00]/10 text-[#ccff00] font-bold shadow-[0_0_8px_rgba(204,255,0,0.15)]">
                LIVE 10Hz
              </span>
            </div>
            <div className="text-[11px] text-neutral-400 mt-0.5">
              ICS / SCADA Protocol Injection & Autonomous Defense Simulation
            </div>
          </div>
        </div>

        {/* Global Action Tools */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              playUiClick();
              setAutoDefense(!autoDefense);
            }}
            onMouseEnter={() => onCursorChange?.('hover')}
            onMouseLeave={() => onCursorChange?.('default')}
            className={`px-3 py-1.5 rounded-lg border text-xs flex items-center gap-1.5 transition-all cursor-pointer ${
              autoDefense 
                ? 'border-[#ccff00]/40 bg-[#ccff00]/15 text-[#ccff00] font-bold shadow-[0_0_12px_rgba(204,255,0,0.25)]' 
                : 'border-white/15 bg-white/5 text-neutral-400 hover:text-white'
            }`}
            title="Toggle autonomous zero-trust heuristic firewall"
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>AI DEFENDER: {autoDefense ? 'ENGAGED' : 'OFFLINE'}</span>
          </button>

          <button
            onClick={resetGrid}
            onMouseEnter={() => onCursorChange?.('hover')}
            onMouseLeave={() => onCursorChange?.('default')}
            className="p-1.5 rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 text-neutral-400 hover:text-white transition-colors cursor-pointer"
            title="Reset Grid to 100% nominal state"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Grid Viewport (2 Zones: Left Topology / Right Attack Control & Packet Inspector) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-6">
        
        {/* Left Column (7 Cols): Topology Map & Breaker Matrix */}
        <div className="lg:col-span-7 space-y-4">
          {/* Substation Physical Nodes */}
          <div className="rounded-xl border border-white/10 bg-[#0d0e13] p-4 relative">
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/5 text-xs">
              <span className="text-neutral-400 flex items-center gap-1.5">
                <Zap className="w-3.5 h-3.5 text-amber-400" />
                POWER & TELEMETRY BUS TOPOLOGY
              </span>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                threatLevel === 'NOMINAL' ? 'text-emerald-400 bg-emerald-500/10' :
                threatLevel === 'ELEVATED' ? 'text-amber-400 bg-amber-500/10' :
                'text-red-400 bg-red-500/15 animate-pulse'
              }`}>
                STATUS: {threatLevel}
              </span>
            </div>

            {/* Visual Node Circuit Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {nodes.map((node) => {
                const isAttacked = node.status === 'ATTACKED';
                const isIsolated = !node.breakerClosed;

                return (
                  <div
                    key={node.id}
                    className={`p-3 rounded-xl border transition-all ${
                      isAttacked
                        ? 'border-red-500/60 bg-red-950/25 shadow-[0_0_15px_rgba(239,68,68,0.2)]'
                        : isIsolated
                        ? 'border-amber-500/30 bg-amber-950/15 text-neutral-400'
                        : 'border-white/10 bg-[#101217]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="text-[11px] font-bold text-white flex items-center gap-1.5">
                        <span className={`w-2 h-2 rounded-full ${
                          isAttacked ? 'bg-red-500 animate-ping' :
                          isIsolated ? 'bg-amber-500' :
                          'bg-emerald-500'
                        }`} />
                        <span>{node.name}</span>
                      </div>

                      {/* Manual Breaker Trip Button */}
                      <button
                        onClick={() => toggleBreaker(node.id)}
                        onMouseEnter={() => onCursorChange?.('hover')}
                        onMouseLeave={() => onCursorChange?.('default')}
                        className={`px-2 py-0.5 rounded text-[10px] border font-bold transition-all cursor-pointer ${
                          node.breakerClosed
                            ? 'border-emerald-500/30 bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500/25'
                            : 'border-red-500/40 bg-red-500/20 text-red-300 hover:bg-red-500/30'
                        }`}
                        title={node.breakerClosed ? 'Click to open/isolate circuit breaker' : 'Click to close circuit breaker'}
                      >
                        {node.breakerClosed ? 'CLOSED (ON)' : 'TRIPPED (ISOL)'}
                      </button>
                    </div>

                    <div className="mt-2.5 grid grid-cols-2 gap-1 text-[11px] text-neutral-400">
                      <div>VOLTAGE: <span className="text-white font-medium">{node.voltage}</span></div>
                      <div>ACTIVE LOAD: <span className="text-white font-medium">{node.loadMW} MW</span></div>
                    </div>

                    <div className="mt-2 pt-2 border-t border-white/5 flex items-center justify-between text-[10px]">
                      <span className="text-neutral-500">STATE:</span>
                      <span className={
                        isAttacked ? 'text-red-400 font-bold' :
                        isIsolated ? 'text-amber-400 font-medium' :
                        'text-emerald-400'
                      }>
                        {isAttacked ? 'ANOMALY DETECTED' : isIsolated ? 'MANUALLY ISOLATED' : 'SYNCHRONIZED'}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Inter-node Signal conduits simulation banner */}
            <div className="mt-4 p-2.5 rounded-lg bg-black/40 border border-white/5 flex items-center justify-between text-xs text-neutral-400">
              <div className="flex items-center gap-2">
                <Activity className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
                <span>Modbus/TCP Ring Bus: <strong className="text-white">Active Conduits 4/4</strong></span>
              </div>
              <span className="text-neutral-500 text-[11px]">
                {autoDefense ? 'AI Auto-Isolation Armed' : 'Manual Defense Mode Active'}
              </span>
            </div>
          </div>

          {/* Real-time Telemetry Dashboard (Gauges) */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {/* Frequency */}
            <div className="p-3 rounded-xl border border-white/10 bg-[#0d0e13]">
              <div className="text-[10px] text-neutral-500 font-bold">GRID FREQUENCY</div>
              <div className={`text-xl sm:text-2xl font-bold mt-1 ${
                Math.abs(frequency - 50.00) > 0.4 ? 'text-red-400' :
                Math.abs(frequency - 50.00) > 0.15 ? 'text-amber-400' :
                'text-emerald-400'
              }`}>
                {frequency.toFixed(2)} <span className="text-xs font-normal text-neutral-500">Hz</span>
              </div>
              <div className="text-[9px] text-neutral-500 mt-0.5">Tolerance: 49.8 - 50.2 Hz</div>
            </div>

            {/* Total Load */}
            <div className="p-3 rounded-xl border border-white/10 bg-[#0d0e13]">
              <div className="text-[10px] text-neutral-500 font-bold">GRID ACTIVE LOAD</div>
              <div className="text-xl sm:text-2xl font-bold text-white mt-1">
                {totalLoad.toFixed(1)} <span className="text-xs font-normal text-neutral-500">MW</span>
              </div>
              <div className="text-[9px] text-emerald-500 mt-0.5">Capacity: 92.4%</div>
            </div>

            {/* Packet Rate */}
            <div className="p-3 rounded-xl border border-white/10 bg-[#0d0e13]">
              <div className="text-[10px] text-neutral-500 font-bold">TELEMETRY INGRESS</div>
              <div className={`text-xl sm:text-2xl font-bold mt-1 ${
                packetRate > 1000 ? 'text-red-400 animate-pulse' :
                packetRate > 300 ? 'text-amber-400' :
                'text-cyan-400'
              }`}>
                {packetRate} <span className="text-xs font-normal text-neutral-500">pps</span>
              </div>
              <div className="text-[9px] text-neutral-500 mt-0.5">Baseline: ~120 pps</div>
            </div>

            {/* Mitigation Latency */}
            <div className="p-3 rounded-xl border border-white/10 bg-[#0d0e13]">
              <div className="text-[10px] text-neutral-500 font-bold">DEFENSE RESPONSE</div>
              <div className="text-xl sm:text-2xl font-bold text-purple-400 mt-1">
                {mitigationLatency > 0 ? `${mitigationLatency} ms` : '—'}
              </div>
              <div className="text-[9px] text-neutral-500 mt-0.5">
                {blockedPacketsCount > 0 ? `${blockedPacketsCount} frames dropped` : 'Zero anomalies'}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column (5 Cols): Attack Control Deck & Live Packet Stream */}
        <div className="lg:col-span-5 space-y-4">
          {/* Threat Vector Launcher */}
          <div className="rounded-xl border border-white/10 bg-[#0d0e13] p-4">
            <div className="flex items-center justify-between pb-2 mb-3 border-b border-white/5 text-xs text-neutral-400">
              <span className="flex items-center gap-1.5 text-white font-medium">
                <ShieldAlert className="w-3.5 h-3.5 text-[#ff007f]" />
                ATTACK VECTOR INJECTOR
              </span>
              <span className="text-[10px] text-neutral-500">SELECT TO SIMULATE</span>
            </div>

            <div className="space-y-2">
              {/* Attack 1: Modbus Coil Override */}
              <button
                onClick={() => triggerAttack('modbus_coil')}
                onMouseEnter={() => {
                  playUiHover();
                  onCursorChange?.('hover');
                }}
                onMouseLeave={() => onCursorChange?.('default')}
                className={`w-full p-2.5 rounded-lg border text-left transition-all cursor-pointer ${
                  activeAttack === 'modbus_coil'
                    ? 'border-red-500 bg-red-950/40 text-white shadow-[0_0_12px_rgba(239,68,68,0.25)]'
                    : 'border-white/10 bg-[#101217] text-neutral-300 hover:border-white/20 hover:text-white'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white">01. MODBUS COIL TRIP OVERRIDE</span>
                  <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                    activeAttack === 'modbus_coil' ? 'bg-red-500 text-white' : 'text-neutral-500'
                  }`}>
                    {activeAttack === 'modbus_coil' ? 'INJECTING' : 'IDLE'}
                  </span>
                </div>
                <div className="text-[11px] text-neutral-400 mt-1">
                  Transmits forged FC 05 coil frames to trip substation circuit breakers.
                </div>
              </button>

              {/* Attack 2: False Data Injection */}
              <button
                onClick={() => triggerAttack('false_data')}
                onMouseEnter={() => {
                  playUiHover();
                  onCursorChange?.('hover');
                }}
                onMouseLeave={() => onCursorChange?.('default')}
                className={`w-full p-2.5 rounded-lg border text-left transition-all cursor-pointer ${
                  activeAttack === 'false_data'
                    ? 'border-red-500 bg-red-950/40 text-white shadow-[0_0_12px_rgba(239,68,68,0.25)]'
                    : 'border-white/10 bg-[#101217] text-neutral-300 hover:border-white/20 hover:text-white'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white">02. FALSE DATA INJECTION (FDI)</span>
                  <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                    activeAttack === 'false_data' ? 'bg-red-500 text-white' : 'text-neutral-500'
                  }`}>
                    {activeAttack === 'false_data' ? 'INJECTING' : 'IDLE'}
                  </span>
                </div>
                <div className="text-[11px] text-neutral-400 mt-1">
                  Corrupts PMU phase angle measurements to trigger artificial oscillation.
                </div>
              </button>

              {/* Attack 3: DNP3 Flood */}
              <button
                onClick={() => triggerAttack('dnp3_flood')}
                onMouseEnter={() => {
                  playUiHover();
                  onCursorChange?.('hover');
                }}
                onMouseLeave={() => onCursorChange?.('default')}
                className={`w-full p-2.5 rounded-lg border text-left transition-all cursor-pointer ${
                  activeAttack === 'dnp3_flood'
                    ? 'border-red-500 bg-red-950/40 text-white shadow-[0_0_12px_rgba(239,68,68,0.25)]'
                    : 'border-white/10 bg-[#101217] text-neutral-300 hover:border-white/20 hover:text-white'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white">03. DNP3 BUFFER EXHAUSTION DOS</span>
                  <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                    activeAttack === 'dnp3_flood' ? 'bg-red-500 text-white' : 'text-neutral-500'
                  }`}>
                    {activeAttack === 'dnp3_flood' ? 'INJECTING' : 'IDLE'}
                  </span>
                </div>
                <div className="text-[11px] text-neutral-400 mt-1">
                  Floods RTUs with malformed unsolicited frames, freezing telemetry.
                </div>
              </button>

              {/* Attack 4: MITM Replay */}
              <button
                onClick={() => triggerAttack('mitm_replay')}
                onMouseEnter={() => {
                  playUiHover();
                  onCursorChange?.('hover');
                }}
                onMouseLeave={() => onCursorChange?.('default')}
                className={`w-full p-2.5 rounded-lg border text-left transition-all cursor-pointer ${
                  activeAttack === 'mitm_replay'
                    ? 'border-red-500 bg-red-950/40 text-white shadow-[0_0_12px_rgba(239,68,68,0.25)]'
                    : 'border-white/10 bg-[#101217] text-neutral-300 hover:border-white/20 hover:text-white'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white">04. IEC-60870 REPLAY ATTACK</span>
                  <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                    activeAttack === 'mitm_replay' ? 'bg-red-500 text-white' : 'text-neutral-500'
                  }`}>
                    {activeAttack === 'mitm_replay' ? 'INJECTING' : 'IDLE'}
                  </span>
                </div>
                <div className="text-[11px] text-neutral-400 mt-1">
                  Replays captured historical ASDU packets to mask real physical faults.
                </div>
              </button>
            </div>
          </div>

          {/* Rolling Industrial Packet Inspector */}
          <div className="rounded-xl border border-white/10 bg-[#0d0e13] p-4">
            <div className="flex items-center justify-between pb-2 mb-2 border-b border-white/5 text-xs text-neutral-400">
              <span className="flex items-center gap-1.5 text-white font-medium">
                <TerminalIcon className="w-3.5 h-3.5 text-emerald-400" />
                PACKET STREAM INSPECTOR
              </span>
              <span className="text-[10px] text-neutral-500">LIVE ETH-0</span>
            </div>

            <div className="h-44 overflow-y-auto space-y-1.5 pr-1 text-[10px]">
              {packets.map((pkt) => {
                const isAnomaly = pkt.status === 'ANOMALY';
                const isBlocked = pkt.status === 'BLOCKED';

                return (
                  <div
                    key={pkt.id}
                    className={`p-2 rounded border font-mono transition-all ${
                      isBlocked
                        ? 'border-emerald-500/30 bg-emerald-950/20 text-emerald-300'
                        : isAnomaly
                        ? 'border-red-500/40 bg-red-950/30 text-red-300'
                        : 'border-white/5 bg-black/40 text-neutral-400'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-neutral-500">{pkt.time}</span>
                      <span className="font-bold text-white">{pkt.protocol}</span>
                      <span className={`px-1 rounded text-[9px] font-bold ${
                        isBlocked ? 'bg-emerald-500/20 text-emerald-400' :
                        isAnomaly ? 'bg-red-500/20 text-red-400' :
                        'text-neutral-500'
                      }`}>
                        {pkt.status}
                      </span>
                    </div>

                    <div className="text-white mt-1 truncate">
                      {pkt.src} &rarr; {pkt.dst}: {pkt.func}
                    </div>

                    <div className="text-[9px] opacity-80 mt-0.5 truncate">
                      {pkt.detail}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Footer Info & Verification Bar */}
      <div className="mt-6 pt-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between text-xs text-neutral-400 gap-2">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>Autonomous Defense Engine: Deterministic Heuristic Anomaly Filter & Kalman Residual Classifier.</span>
        </div>
        <div className="text-[11px] font-mono text-neutral-500">
          Aryan Kaushal · Cyber-Physical Systems Lab (2026)
        </div>
      </div>
    </div>
  );
};
