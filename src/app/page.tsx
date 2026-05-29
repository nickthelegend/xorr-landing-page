"use client";

import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import { Footer } from "@/components/layout/footer";

export default function Home() {
  // State for dynamic latency simulation
  const [latency, setLatency] = useState(1.4);
  // State for simulated console
  const [promptInput, setPromptInput] = useState("optimize_neural_nodes --depth=9");
  const [terminalLogs, setTerminalLogs] = useState<string[]>([
    "SYS // INITIALIZING COMPUTE AGENTS...",
    "SYS // XORR v4.1 ENGINE ONLINE",
    "SYS // LATENCY TARGET: < 1.5ms"
  ]);
  const [isProcessing, setIsProcessing] = useState(false);
  // Bento grid data visualization state (active bar indices for pulse)
  const [activeBar, setActiveBar] = useState(3);

  // Dynamic system status pulse
  useEffect(() => {
    const interval = setInterval(() => {
      setLatency(prev => {
        const change = (Math.random() - 0.5) * 0.2;
        const next = parseFloat((prev + change).toFixed(2));
        return next > 0.8 && next < 1.8 ? next : prev;
      });
      setActiveBar(prev => (prev + 1) % 6);
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  const handleTerminalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!promptInput.trim() || isProcessing) return;

    setIsProcessing(true);
    const newLogs = [...terminalLogs, `> ${promptInput}`];
    setTerminalLogs(newLogs);
    setPromptInput("");

    setTimeout(() => {
      setTerminalLogs(prev => [
        ...prev,
        "ANALYZING CHANNELS...",
        "✔ ALLOCATED 1,024 CORES",
        `✔ OPTIMIZATION SUCCESSFUL (LATENCY: ${latency}ms)`
      ]);
      setIsProcessing(false);
    }, 1200);
  };

  return (
    <div className="relative min-h-screen bg-black text-[#ebebeb] flex items-center justify-center p-0 md:p-4 overflow-x-hidden selection:bg-lime-accent selection:text-black">
      
      {/* Decorative Radial Glowing Spheres */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-lime-accent/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-emerald-glow/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/2 right-10 w-[300px] h-[300px] bg-lime-accent/10 rounded-full blur-[100px] pointer-events-none animate-pulse-slow" />

      {/* Floating Shell Container */}
      <div className="relative w-full max-w-[1600px] bg-[#0c0c0c] md:rounded-[2.5rem] border-t md:border border-white/10 shadow-[0_0_80px_rgba(0,0,0,0.8)] overflow-hidden flex flex-col min-h-screen">
        
        {/* Subtle grid pattern background */}
        <div className="absolute inset-0 bg-grid pointer-events-none opacity-80" />
        
        {/* Grainy Noise Overlay */}
        <div className="absolute inset-0 bg-noise pointer-events-none" />

        <header className="relative w-full z-20 py-6">
          <div className="w-full max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Logo Mark */}
            <div className="flex items-center gap-3 group cursor-pointer">
              <div className="w-10 h-10 rounded-xl bg-lime-accent text-black font-sans font-black text-xl flex items-center justify-center shadow-[0_0_20px_rgba(204,255,0,0.4)] group-hover:scale-105 transition-transform duration-300">
                X
              </div>
              <span className="font-mono text-sm tracking-[0.25em] font-bold text-white uppercase group-hover:text-lime-accent transition-colors duration-300">
                Xorr
              </span>
            </div>

            {/* Pill-shaped navigation bar */}
            <nav className="glass-pill rounded-full px-6 py-2 flex items-center justify-center gap-6 md:gap-8 backdrop-blur-md shadow-lg">
              <a href="#features" className="text-sm font-sans text-white/70 hover:text-lime-accent transition-colors duration-300">Features</a>
              <a href="#methodology" className="text-sm font-sans text-white/70 hover:text-lime-accent transition-colors duration-300">Methodology</a>
              <a href="#terminal" className="text-sm font-sans text-white/70 hover:text-lime-accent transition-colors duration-300">Terminal</a>
            </nav>

            {/* Technical System Status and Action button */}
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <div className="relative flex h-2 w-2">
                  <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-lime-accent opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-lime-accent"></span>
                </div>
                <span className="font-mono text-[10px] tracking-[0.2em] text-white/60 uppercase">
                  LATENCY // {latency}ms
                </span>
              </div>
              
              <button className="bg-lime-accent text-black px-5 py-2 rounded-full text-xs font-mono font-bold tracking-wider hover:bg-lime-accent/90 hover:scale-105 active:scale-95 transition-all duration-300 shadow-md shadow-lime-accent/20">
                Launch App
              </button>
            </div>
          </div>
        </header>

        {/* Hero Section */}
        <section className="relative z-10 pt-16 pb-20">
          <div className="w-full max-w-7xl mx-auto flex flex-col items-center text-center">
            {/* Top Badge */}
            <div className="flex justify-center mb-8">
              <span className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-[rgba(204,255,0,0.3)] bg-[rgba(204,255,0,0.05)] text-[#CCFF00] text-xs font-mono font-semibold uppercase tracking-wider shadow-[0_0_20px_rgba(204,255,0,0.15)] backdrop-blur-md">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-[#CCFF00] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#CCFF00]"></span>
                </span>
                Sui Developer Hackathon 2026 (Built on Sui)
              </span>
            </div>

            {/* H1 Heading */}
            <h1 className="font-sans font-extrabold text-4xl sm:text-6xl md:text-7xl xl:text-[5.5rem] tracking-[-0.05em] leading-[1.05] text-[#ebebeb] max-w-5xl mb-6 mx-auto">
              Autonomous AI Agents. <br />
              <span className="italic bg-gradient-to-r from-lime-accent via-emerald-glow to-white bg-clip-text text-transparent drop-shadow-[0_0_25px_rgba(204,255,0,0.3)]">
                Intelligent Trading.
              </span>
            </h1>

            {/* Subheadline */}
            <p className="font-sans text-white/60 text-lg md:text-xl max-w-2xl mb-10 leading-relaxed mx-auto">
              Build, backtest and deploy quantitative trading strategies with a visual DAG editor — Built on Sui.
            </p>

            {/* Two CTAs Side-by-Side */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 w-full sm:w-auto">
              <button className="relative group overflow-hidden bg-lime-accent text-black font-sans font-black text-sm py-4 px-8 rounded-full shadow-[0_0_35px_rgba(204,255,0,0.35)] hover:scale-105 active:scale-95 hover:shadow-[0_0_45px_rgba(204,255,0,0.5)] transition-all duration-300">
                <span className="absolute inset-0 bg-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
                <span className="relative z-10 flex items-center gap-2">
                  Launch App <span className="font-sans font-normal">→</span>
                </span>
              </button>
              <button className="inline-flex items-center justify-center font-sans font-semibold rounded-full px-8 py-4 border border-white/10 backdrop-blur-md bg-white/3 hover:bg-white/7 text-white text-sm transition-all duration-300">
                View Agent Builder
              </button>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-2 gap-8 md:gap-16 max-w-md mx-auto border-t border-b border-white/10 py-6 mb-16 w-full font-mono">
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-extrabold text-lime-accent">12ms</div>
                <div className="text-[10px] tracking-wider text-white/40 uppercase mt-1">Avg Execution</div>
              </div>
              <div className="text-center border-l border-white/10">
                <div className="text-2xl md:text-3xl font-extrabold text-[#ebebeb]">Built on Sui</div>
                <div className="text-[10px] tracking-wider text-white/40 uppercase mt-1">Blockchain</div>
              </div>
            </div>

            {/* Swap Preview App Interface Image with premium hardware shell */}
            <div className="relative w-full max-w-[1240px] mx-auto group mt-[-3rem] md:mt-[-6rem] z-10">
              {/* Soft Ambient glowing backlight behind the mockup */}
              <div className="absolute top-12 left-1/2 -translate-x-1/2 w-[70%] h-[70%] bg-lime-accent/10 rounded-full blur-[140px] pointer-events-none animate-pulse-slow" />
              <div className="absolute bottom-4 left-1/3 w-[50%] h-[50%] bg-emerald-glow/8 rounded-full blur-[120px] pointer-events-none" />

              {/* Premium outer device panel */}
              <div className="glass-panel rounded-[2rem] p-3 shadow-[0_0_80px_rgba(0,0,0,0.9)] relative overflow-hidden border border-white/10 transition-all duration-500 hover:border-lime-accent/20">
                {/* Internal window control header */}
                <div className="flex items-center justify-between px-6 py-3 bg-[#0a0a0a]/50 border-b border-white/5 font-mono text-[10px] text-white/40 tracking-wider">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-white/10" />
                    <span className="w-2.5 h-2.5 rounded-full bg-white/10" />
                    <span className="w-2.5 h-2.5 rounded-full bg-white/10" />
                  </div>
                  <span>XORR_APP_TERMINAL // MAIN_DASHBOARD</span>
                  <span className="text-lime-accent font-bold">SECURE CONNECTION</span>
                </div>
                
                {/* Image box */}
                <div className="relative w-full aspect-[16/10] rounded-xl overflow-hidden border border-white/10 bg-black">
                  <Image 
                    src="/swap-preview.png"
                    alt="Xorr Trading Dashboard Application Interface"
                    fill
                    className="object-cover object-top transition-transform duration-700 hover:scale-[1.01]"
                    priority
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Bento Grid Features */}
        <section id="features" className="relative z-10 py-16 border-t border-white/5">
          <div className="w-full max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
              <div>
                <span className="font-mono text-[10px] tracking-[0.25em] text-lime-accent uppercase bg-lime-accent/10 border border-lime-accent/20 px-3.5 py-1.5 rounded-full">
                  COGNITIVE ARCHITECTURE
                </span>
                <h2 className="font-sans font-bold text-3xl md:text-5xl tracking-tight text-[#ebebeb] mt-4 leading-tight">
                  Built for explainable agentic trading
                </h2>
              </div>
              <p className="font-sans text-white/50 text-sm md:text-base max-w-xl leading-relaxed">
                Data, signal, graph, regime, risk, and execution agents collaborate in real-time under an explainable, auditable co-pilot framework.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              
              {/* Consensus Engine Card (2x2) */}
              <div className="md:col-span-2 md:row-span-2 glass-panel rounded-[2.5rem] p-8 shadow-lg flex flex-col justify-between hover:border-lime-accent/40 transition-colors duration-300 group min-h-[440px]">
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-mono text-[10px] tracking-[0.2em] text-lime-accent uppercase px-3 py-1 bg-lime-accent/10 border border-lime-accent/20 rounded-full font-bold">
                      CONSENSUS ENGINE
                    </span>
                    <span className="font-mono text-[11px] text-white/30">MODULE_A // 2x2</span>
                  </div>
                  <h3 className="font-sans font-bold text-2xl md:text-3xl text-white tracking-tight leading-snug">
                    Six agents. One decision trail.
                  </h3>
                  <p className="font-sans text-white/60 text-sm mt-3 max-w-md leading-relaxed">
                    The system's decision loop combines specialized analytics: Data, Signal, Graph, Regime, Risk, and Execution agents vote in sequence before writing a traceable consensus receipt.
                  </p>
                </div>

                {/* Six Agents voting visual DAG */}
                <div className="mt-8 p-4 bg-[#0a0a0a]/50 rounded-2xl border border-white/5 relative overflow-hidden flex flex-col gap-4">
                  <div className="flex justify-between items-center gap-2 relative z-10">
                    {["Data", "Signal", "Graph", "Regime", "Risk", "Execution"].map((agent, i) => (
                      <div 
                        key={agent} 
                        className={`flex-1 p-2 rounded-xl text-center font-mono text-[10px] border transition-all duration-300 ${
                          activeBar === i % 6 
                            ? "bg-lime-accent text-black border-lime-accent shadow-[0_0_15px_rgba(204,255,0,0.4)] font-bold scale-105" 
                            : "bg-white/3 text-white/40 border-white/5"
                        }`}
                      >
                        {agent}
                      </div>
                    ))}
                  </div>
                  <div className="flex justify-between items-center bg-white/3 rounded-xl p-3 border border-white/5 relative z-10">
                    <span className="font-mono text-[9px] text-white/40">CONSENSUS STATUS</span>
                    <span className="font-mono text-[10px] text-lime-accent font-bold animate-pulse">
                      ✦ ORCHESTRATOR APPROVAL ACTIVE (SUI)
                    </span>
                  </div>
                </div>
              </div>

              {/* Risk Gatekeeper Card (1x2) */}
              <div className="md:row-span-2 glass-panel rounded-[2.5rem] p-8 shadow-lg flex flex-col justify-between hover:border-lime-accent/40 transition-colors duration-300 group min-h-[440px]">
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-mono text-[10px] tracking-[0.2em] text-emerald-glow uppercase px-3 py-1 bg-emerald-glow/10 border border-emerald-glow/20 rounded-full font-bold">
                      RISK GATEKEEPER
                    </span>
                    <span className="font-mono text-[11px] text-white/30">MODULE_B</span>
                  </div>
                  <h3 className="font-sans font-bold text-2xl text-white tracking-tight leading-tight">
                    Hard vetoes before exposure.
                  </h3>
                  <p className="font-sans text-white/60 text-xs mt-3 leading-relaxed">
                    Position sizing, VaR, drawdown, liquidity, correlation, VIX, and custom crisis rules can immediately intercept and block any automated order signal.
                  </p>
                </div>

                {/* Live Risk Checks swatches */}
                <div className="space-y-2.5 mt-6">
                  {[
                    { name: "VaR Exposure Limit", status: "PASS", color: "text-emerald-glow" },
                    { name: "Max 24h Drawdown < 5%", status: "PASS", color: "text-emerald-glow" },
                    { name: "Sui Liquidity Check", status: "PASS", color: "text-emerald-glow" },
                    { name: "VIX Volatility Ceil", status: "PASS", color: "text-emerald-glow" }
                  ].map((rule, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 rounded-xl bg-white/3 border border-white/5">
                      <span className="text-[11px] font-sans text-white/80">{rule.name}</span>
                      <span className={`font-mono text-[10px] font-bold ${rule.color}`}>{rule.status}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Strategy Builder Card (1x1) */}
              <div className="glass-panel rounded-[2.5rem] p-8 shadow-lg flex flex-col justify-between hover:border-lime-accent/40 transition-colors duration-300 group min-h-[210px]">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] tracking-[0.2em] text-white/40 uppercase">STRATEGY BUILDER</span>
                  </div>
                  <h4 className="font-sans font-bold text-lg text-white mt-4 leading-tight">Build with agent data</h4>
                  <p className="font-sans text-white/50 text-xs leading-relaxed mt-2">
                    Combine visual DAG blocks or Python DSL with live sentiment, regime, and institutional flow.
                  </p>
                </div>
                <div className="mt-4 p-2.5 rounded-lg bg-white/3 border border-white/5">
                  <code className="text-[10px] text-lime-accent font-mono">strategy.signal(&quot;SUI&quot;)</code>
                </div>
              </div>

              {/* Chain Adapter Card (1x1) */}
              <div className="relative overflow-hidden bg-lime-accent rounded-[2.5rem] p-8 shadow-lg flex flex-col justify-between hover:scale-[1.02] transition-transform duration-300 group min-h-[210px]">
                {/* Noise overlay */}
                <div className="absolute inset-0 bg-noise opacity-30 pointer-events-none" />
                
                <div className="relative z-10">
                  <span className="font-mono text-[9px] font-bold text-black/50 tracking-[0.2em] uppercase">CHAIN ADAPTER</span>
                  <h3 className="font-sans font-black text-xl text-black tracking-tight leading-tight mt-4">
                    ONE ENGINE. MANY EXECUTION RAILS.
                  </h3>
                </div>

                <div className="relative z-10 flex items-center justify-between mt-4 border-t border-black/10 pt-3">
                  <span className="font-mono text-[10px] font-bold text-black">Built on Sui</span>
                  <span className="text-black text-xl font-bold font-sans">→</span>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Interactive Terminal Sandbox Section */}
        <section id="terminal" className="relative z-10 py-16 border-t border-white/5">
          <div className="w-full max-w-7xl mx-auto">
            <div className="max-w-4xl mx-auto flex flex-col items-center text-center mb-12">
              <span className="font-mono text-[10px] tracking-[0.25em] text-lime-accent uppercase bg-lime-accent/10 border border-lime-accent/20 px-3.5 py-1.5 rounded-full mb-4">
                INTERACTIVE SANDBOX
              </span>
              <h2 className="font-sans font-bold text-3xl md:text-5xl tracking-tight text-[#ebebeb]">
                Execute Synapse Commands
              </h2>
              <p className="font-sans text-white/50 text-sm md:text-base mt-3 max-w-xl">
                Simulate high-concurrency neural compute loops. Type optimization and allocation calls directly into the sandbox terminal below.
              </p>
            </div>

            <div className="max-w-3xl mx-auto relative">
              {/* Soft background glow */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70%] h-[70%] bg-lime-accent/5 rounded-full blur-[100px] pointer-events-none" />

              <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] glass-panel rounded-[2rem] p-6 shadow-2xl flex flex-col overflow-hidden">
                {/* Header inside Mockup */}
                <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-4 font-mono text-[9px] tracking-widest text-white/40">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50" />
                    <div className="w-2.5 h-2.5 rounded-full bg-lime-accent" />
                  </div>
                  <span>CONSOLE_SESSION // SECURE_PLAYGROUND</span>
                  <span>STATUS // {latency}ms</span>
                </div>

                {/* Console logs */}
                <div className="flex-1 font-mono text-xs text-white/80 space-y-2 overflow-y-auto pr-1 flex flex-col justify-end">
                  {terminalLogs.map((log, idx) => (
                    <div key={idx} className={`${log.startsWith(">") ? "text-lime-accent font-semibold" : "text-white/60"}`}>
                      {log}
                    </div>
                  ))}
                  {isProcessing && (
                    <div className="text-lime-accent flex items-center gap-1.5 animate-pulse">
                      <span className="w-2 h-2 rounded-full bg-lime-accent animate-ping" />
                      RUNNING SYNAPSE OPTIMIZER...
                    </div>
                  )}
                </div>

                {/* Form Input inside Mockup */}
                <form onSubmit={handleTerminalSubmit} className="mt-4 border-t border-white/5 pt-4 flex gap-2">
                  <span className="font-mono text-lime-accent text-sm select-none">&gt;</span>
                  <input 
                    type="text" 
                    value={promptInput}
                    onChange={(e) => setPromptInput(e.target.value)}
                    disabled={isProcessing}
                    placeholder="Enter dynamic compute query..."
                    className="flex-1 font-mono text-xs bg-transparent border-none outline-none text-white placeholder-white/20 select-text"
                  />
                  <button 
                    type="submit" 
                    disabled={isProcessing}
                    className="font-mono text-[10px] font-bold text-black bg-lime-accent px-3 py-1.5 rounded-md hover:bg-lime-accent/80 transition-colors"
                  >
                    EXEC
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>

        {/* Contrast Methodology Section */}
        <section id="methodology" className="relative bg-[#e5e5e5] text-black rounded-t-[4.5rem] pt-20 pb-16 mt-16 transition-all duration-500">
          <div className="w-full max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              
              {/* Left Side: Text and Numbered List */}
              <div className="lg:col-span-7 flex flex-col items-start text-left">
                <span className="font-mono text-[10px] tracking-[0.3em] text-black/40 uppercase bg-black/5 px-3.5 py-1.5 rounded-full mb-6 font-bold">
                  XORR SYSTEM / METHODOLOGY
                </span>
                
                <h2 className="font-sans font-bold text-4xl md:text-6xl tracking-tight text-black mb-8 leading-[0.95]">
                  High-Contrast <br />
                  Efficiency Matrix.
                </h2>
                
                <p className="font-sans text-black/70 text-base md:text-lg max-w-xl mb-12 leading-relaxed">
                  By segmenting processing operations into strict visual and functional stages, the Xorr methodology isolates workload overheads and accelerates throughput.
                </p>

                {/* Numbered List in circles */}
                <div className="space-y-6 w-full max-w-xl">
                  {[
                    { num: "01", title: "Decentralized Compute Pools", desc: "Instantly delegate computation queries across a secure peer cluster without centralized bottleneck latency." },
                    { num: "02", title: "Quantum Secured Handshakes", desc: "Leverage state-of-the-art encryption tokens guaranteeing bulletproof request provenance on every execution pass." },
                    { num: "03", title: "Cognitive Agent Assemblies", desc: "Chain and compile complex LLM agent instructions, executing them locally within hardware-accelerated shells." }
                  ].map((item, idx) => (
                    <div key={idx} className="flex gap-5 items-start">
                      <div className="w-12 h-12 rounded-full border border-black/10 flex items-center justify-center font-mono font-bold text-sm bg-black/5 text-black shrink-0 shadow-sm">
                        {item.num}
                      </div>
                      <div>
                        <h4 className="font-sans font-bold text-lg text-black">{item.title}</h4>
                        <p className="font-sans text-black/60 text-sm mt-1.5 leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Side: Greyscale Circular Portrait & Overlay Testimonial */}
              <div className="lg:col-span-5 flex justify-center items-center relative py-12">
                {/* Decorative background visual element */}
                <div className="absolute w-[360px] h-[360px] rounded-full border border-black/5 animate-spin-slow pointer-events-none" />

                {/* Main Circle Portrait Wrapper */}
                <div className="relative w-[340px] h-[340px] md:w-[380px] md:h-[380px] rounded-full overflow-hidden border-2 border-white shadow-2xl bg-black">
                  <Image 
                    src="/cyber_pioneer.png"
                    alt="Tech Pioneer Portrait"
                    fill
                    className="object-cover object-center grayscale hover:grayscale-0 transition-all duration-700 hover:scale-105"
                  />
                </div>

                {/* Glassmorphism Testimonial Card Overlay */}
                <div className="absolute -bottom-4 left-4 right-4 md:-left-6 md:right-8 bg-black/60 backdrop-blur-xl border border-white/20 rounded-3xl p-6 shadow-2xl flex flex-col gap-3 transition-transform duration-300 hover:translate-y-[-5px]">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="font-sans font-black text-sm text-lime-accent">ELENA ROVANOV</span>
                      <span className="font-mono text-[8px] text-white/40 tracking-wider">SYSTEMS_DIRECTOR</span>
                    </div>
                    <span className="text-lime-accent text-xs">✦✦✦✦✦</span>
                  </div>
                  
                  <p className="font-sans text-xs text-white/80 leading-relaxed italic">
                    &ldquo;Migrating our latency-critical execution loops to Xorr cut node failure rates to 0% while bringing sub-millisecond dispatch metrics back to main production pipelines.&rdquo;
                  </p>

                  <div className="flex items-center justify-between border-t border-white/10 pt-3 font-mono text-[8px] text-white/40">
                    <span>METRIC: UPTIME 100%</span>
                    <span>NODE: SECURE_77</span>
                  </div>
                </div>

              </div>

            </div>
          </div>
        </section>

        {/* Footer section */}
        <Footer />

      </div>
    </div>
  );
}
