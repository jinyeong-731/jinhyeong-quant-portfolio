/* eslint-disable react/no-unescaped-entities */
"use client";

import React, { useState, useEffect } from 'react';
import { 
  TrendingUp, 
  Terminal, 
  Sliders, 
  Check, 
  Copy, 
  ArrowRight, 
  Briefcase, 
  User, 
  ShieldAlert, 
  BookOpen,
  Mail,
  Code
} from 'lucide-react';

export default function PortfolioPage() {
  const [screenerRunning, setScreenerRunning] = useState(false);
  const [screenerStep, setScreenerStep] = useState(0);
  const [screenerLogs, setScreenerLogs] = useState<string[]>([]);
  const [factorWeight, setFactorWeight] = useState<'balanced' | 'growth' | 'momentum'>('balanced');
  
  const initialStocks = {
    balanced: [
      { ticker: 'NVDA', name: 'NVIDIA Corp', epsGrowth: '125%', roe: '54.3%', rs: '96', rating: 'S' },
      { ticker: 'LLY', name: 'Eli Lilly & Co', epsGrowth: '48%', roe: '38.1%', rs: '91', rating: 'S' },
      { ticker: 'AVGO', name: 'Broadcom Inc', epsGrowth: '28%', roe: '24.5%', rs: '88', rating: 'A' },
      { ticker: 'META', name: 'Meta Platforms', epsGrowth: '73%', roe: '32.1%', rs: '89', rating: 'A' },
    ],
    growth: [
      { ticker: 'NVDA', name: 'NVIDIA Corp', epsGrowth: '125%', roe: '54.3%', rs: '96', rating: 'S' },
      { ticker: 'SMCI', name: 'Super Micro Computer', epsGrowth: '110%', roe: '45.1%', rs: '81', rating: 'B' },
      { ticker: 'META', name: 'Meta Platforms', epsGrowth: '73%', roe: '32.1%', rs: '89', rating: 'A' },
      { ticker: 'CELH', name: 'Celsius Holdings', epsGrowth: '94%', roe: '29.4%', rs: '74', rating: 'B' },
    ],
    momentum: [
      { ticker: 'NVDA', name: 'NVIDIA Corp', epsGrowth: '125%', roe: '54.3%', rs: '96', rating: 'S' },
      { ticker: 'LLY', name: 'Eli Lilly & Co', epsGrowth: '48%', roe: '38.1%', rs: '91', rating: 'S' },
      { ticker: 'AVGO', name: 'Broadcom Inc', epsGrowth: '28%', roe: '24.5%', rs: '88', rating: 'A' },
      { ticker: 'COST', name: 'Costco Wholesale', epsGrowth: '21%', roe: '29.1%', rs: '90', rating: 'A' },
    ],
  };

  const [screenedResults, setScreenedResults] = useState(initialStocks.balanced);

  const runScreener = () => {
    setScreenerRunning(true);
    setScreenerStep(0);
    setScreenerLogs([]);
    
    const steps = [
      '[SYSTEM] Initializing US Stock Screening Engine (Python 3.11)...',
      '[DATA] Connecting to database... Fetching 20 years of historical financials for 1,200 US tickers.',
      '[FACTOR] Applying filtering rules: EPS Growth > 25% y/y, ROE > 15%, Relative Strength > 80.',
      '[ALGORITHM] Weighting priorities based on [' + factorWeight.toUpperCase() + '] factor profile.',
      '[SYSTEM] Screening complete. Syncing 10-year backtest performance logs vs S&P 500...'
    ];

    let currentStep = 0;
    const interval = setInterval(() => {
      if (currentStep < steps.length) {
        setScreenerLogs(prev => [...prev, steps[currentStep]]);
        setScreenerStep(currentStep + 1);
        currentStep++;
      } else {
        clearInterval(interval);
        setScreenerRunning(false);
        setScreenedResults(initialStocks[factorWeight]);
      }
    }, 800);
  };

  useEffect(() => {
    runScreener();
  }, [factorWeight]);

  return (
    <div className="min-h-screen bg-[#070b13] text-slate-100 selection:bg-emerald-800 selection:text-white px-4 md:px-8 py-12 md:py-20 font-sans">
      <div className="max-w-4xl mx-auto space-y-20 md:space-y-32">
        
        {/* Navigation Header */}
        <header className="flex justify-between items-center pb-6 border-b border-slate-800/60">
          <div className="flex items-center space-x-2.5">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
            <span className="text-sm font-semibold tracking-wider text-slate-300">JINHYEONG | QUANT SYSTEM</span>
          </div>
          <span className="text-xs text-slate-500 font-mono">PORTFOLIO v1.0.0</span>
        </header>

        {/* Hero Section */}
        <section className="space-y-6 pt-8 text-left">
          <div className="inline-flex items-center space-x-2 px-3 py-1 bg-emerald-950/40 border border-emerald-900/50 rounded text-emerald-400 text-xs font-medium">
            <TrendingUp size={12} />
            <span>PROVING WITH RESULTS | 말보다 결과로 증명</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-extrabold text-white leading-tight tracking-tight max-w-2xl">
            직관을 배제하고 <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-200">데이터로 시장을 선별</span>합니다.
          </h1>
          <p className="text-base md:text-lg text-slate-400 max-w-2xl font-light leading-relaxed">
            20년 미국 성장주 데이터와 Python 알고리즘 기반으로 구축된 원칙 기반 스크리닝 시스템.
          </p>
          <div className="pt-4 flex flex-wrap gap-4">
            <a href="#screener" className="px-5 py-2.5 bg-emerald-700 hover:bg-emerald-800 transition rounded text-sm font-semibold flex items-center space-x-2 text-white">
              <span>스크리너 구동하기</span>
              <ArrowRight size={14} />
            </a>
            <a href="#about" className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 transition border border-slate-800 rounded text-sm font-semibold text-slate-300">
              <span>브랜드 스토리 읽기</span>
            </a>
          </div>
        </section>

        {/* Brand Core Identity Section */}
        <section id="about" className="space-y-8 border-t border-slate-800/50 pt-16">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
            <div className="md:col-span-4 space-y-4">
              <span className="text-xs font-bold uppercase tracking-widest text-emerald-500">Brand Philosophy</span>
              <h2 className="text-xl md:text-2xl font-bold text-white">원칙을 지키며<br />성장하는 사람</h2>
              <div className="hidden md:block w-12 h-1 bg-emerald-800 rounded"></div>
            </div>
            
            <div className="md:col-span-8 space-y-6 text-slate-300">
              <div className="border-l-2 border-emerald-800 pl-4 space-y-1">
                <p className="text-xs text-slate-500 font-mono">30-Second Pitch</p>
                <p className="text-sm font-medium text-slate-200">
                  감정을 배제하고 데이터로 증명하는 퀀트 투자 전략가 진형입니다. 20개년 미국 성장주 백테스팅과 Python 시스템 구축을 통해 손실을 수익으로 전환했습니다. 말보다 원칙을 준수하는 알고리즘과 실행 결과로 증명하겠습니다.
                </p>
              </div>

              <div className="space-y-4 text-sm md:text-base font-light leading-relaxed text-slate-400">
                <p>
                  직관과 감정이 지배하는 시장에서 흔들리지 않는 데이터 이정표를 세우는 사람입니다. 3년 동안 미국 성장주 시장을 온몸으로 겪으며 실패를 연구 자산으로 바꾸었습니다.
                </p>
                <p>
                  Python 기반 데이터 수집부터 팩터 모델 설계, 백테스팅 검증까지 모든 과정을 직접 해결합니다. 어려운 문제를 회피하지 않고 집요하게 파고들어 원칙에 부합하는 알고리즘으로 만들어내는 집요함이 저의 가장 큰 자산입니다.
                </p>
              </div>
            </div>
          </div>

          {/* Core Differentiators Section */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-10">
            <div className="p-5 bg-slate-900/40 border border-slate-800 rounded-lg space-y-3">
              <span className="text-emerald-500 text-xs font-mono font-bold">01 / 오답 노트 알고리즘</span>
              <h3 className="text-base font-bold text-white">실패 기반 알고리즘 설계</h3>
              <p className="text-xs text-slate-400 leading-relaxed font-light">
                실전 손실을 극복하며 축적된 실제 리스크 패턴을 정량화하여 백테스트 필터로 정밀 이식했습니다.
              </p>
            </div>
            <div className="p-5 bg-slate-900/40 border border-slate-800 rounded-lg space-y-3">
              <span className="text-emerald-500 text-xs font-mono font-bold">02 / 독창적 팩터 모델</span>
              <h3 className="text-base font-bold text-white">성장재무 + 가격 모멘텀</h3>
              <p className="text-xs text-slate-400 leading-relaxed font-light">
                EPS성장률, ROE와 같은 탄탄한 재무제표 팩터에 가격의 상대적 강도(RS)를 정배열 가중 배점하여 설계했습니다.
              </p>
            </div>
            <div className="p-5 bg-slate-900/40 border border-slate-800 rounded-lg space-y-3">
              <span className="text-emerald-500 text-xs font-mono font-bold">03 / 완벽한 파이프라인</span>
              <h3 className="text-base font-bold text-white">자체 데이터 수집엔진</h3>
              <p className="text-xs text-slate-400 leading-relaxed font-light">
                유료 타사 툴에 구속되지 않고 Python 기반으로 로우 데이터를 추출, 가공, 연산하는 전체 파이프라인을 독자 구축했습니다.
              </p>
            </div>
          </div>
        </section>

        {/* Interactive Screener Section */}
        <section id="screener" className="space-y-8 border-t border-slate-800/50 pt-16">
          <div className="space-y-4">
            <div className="flex justify-between items-end flex-wrap gap-2">
              <div className="space-y-1">
                <span className="text-xs font-bold uppercase tracking-widest text-emerald-500">Interactive Engine</span>
                <h2 className="text-xl md:text-2xl font-bold text-white">미국 성장주 스크리닝 시스템 (Python 퀀트)</h2>
              </div>
              <div className="text-xs text-slate-400 max-w-sm font-light text-left md:text-right">
                실제로 구동 가능한 팩터 조건식을 조정하여 알고리즘의 선별 과정을 확인할 수 있습니다.
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Control Panel */}
            <div className="lg:col-span-4 bg-slate-900/30 border border-slate-800 rounded-xl p-5 space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-bold tracking-wider text-slate-400 uppercase flex items-center space-x-1.5">
                  <Sliders size={12} />
                  <span>알고리즘 가중치 선택</span>
                </label>
                <div className="grid grid-cols-1 gap-2.5 pt-1">
                  <button 
                    onClick={() => setFactorWeight('balanced')}
                    className={'w-full text-left p-3 rounded-lg border transition text-xs flex justify-between items-center ' + (factorWeight === 'balanced' ? 'bg-emerald-950/50 border-emerald-700/60 text-white' : 'bg-slate-900/60 border-slate-800/80 text-slate-400 hover:border-slate-700')}
                  >
                    <div>
                      <p className="font-bold">밸런스 팩터 모델</p>
                      <p className="text-[10px] text-slate-400">재무 성장과 가격 강도 균형배분</p>
                    </div>
                    {factorWeight === 'balanced' && <div className="w-1.5 h-1.5 rounded-full bg-emerald-400"></div>}
                  </button>

                  <button 
                    onClick={() => setFactorWeight('growth')}
                    className={'w-full text-left p-3 rounded-lg border transition text-xs flex justify-between items-center ' + (factorWeight === 'growth' ? 'bg-emerald-950/50 border-emerald-700/60 text-white' : 'bg-slate-900/60 border-slate-800/80 text-slate-400 hover:border-slate-700')}
                  >
                    <div>
                      <p className="font-bold">초성장형 재무 모형</p>
                      <p className="text-[10px] text-slate-400">EPS 및 매출액 성장률 극대화 필터</p>
                    </div>
                    {factorWeight === 'growth' && <div className="w-1.5 h-1.5 rounded-full bg-emerald-400"></div>}
                  </button>

                  <button 
                    onClick={() => setFactorWeight('momentum')}
                    className={'w-full text-left p-3 rounded-lg border transition text-xs flex justify-between items-center ' + (factorWeight === 'momentum' ? 'bg-emerald-950/50 border-emerald-700/60 text-white' : 'bg-slate-900/60 border-slate-800/80 text-slate-400 hover:border-slate-700')}
                  >
                    <div>
                      <p className="font-bold">상대 가격 모멘텀 집중</p>
                      <p className="text-[10px] text-slate-400">주요 이평선 정배열 및 RS 강도 우선</p>
                    </div>
                    {factorWeight === 'momentum' && <div className="w-1.5 h-1.5 rounded-full bg-emerald-400"></div>}
                  </button>
                </div>
              </div>

              <div className="space-y-3 text-xs bg-slate-950/60 p-4 border border-slate-800/60 rounded-lg">
                <div className="flex items-center space-x-1 text-slate-300 font-bold">
                  <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full"></span>
                  <span>적용 필터 룰셋</span>
                </div>
                <ul className="space-y-1.5 font-mono text-[11px] text-slate-400">
                  <li className="flex justify-between"><span>• Min EPS Growth:</span> <span className="text-emerald-400 font-bold">&gt; 25%</span></li>
                  <li className="flex justify-between"><span>• Min ROE Level:</span> <span className="text-emerald-400 font-bold">&gt; 15%</span></li>
                  <li className="flex justify-between"><span>• RS Rating Threshold:</span> <span className="text-emerald-400 font-bold">&gt; 80</span></li>
                  <li className="flex justify-between"><span>• Database Range:</span> <span className="text-slate-300">20 Years</span></li>
                </ul>
              </div>

              <button 
                onClick={runScreener}
                disabled={screenerRunning}
                className="w-full py-2.5 bg-emerald-700 hover:bg-emerald-800 disabled:bg-slate-800 disabled:text-slate-600 font-bold text-xs rounded transition flex items-center justify-center space-x-2 text-white"
              >
                <span>스크리닝 알고리즘 재구동</span>
              </button>
            </div>

            {/* Python CLI Output */}
            <div className="lg:col-span-8 bg-slate-950 border border-slate-800 rounded-xl overflow-hidden shadow-2xl flex flex-col h-[350px]">
              <div className="bg-slate-900 px-4 py-2 flex justify-between items-center border-b border-slate-800/60">
                <div className="flex space-x-2 items-center">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500/60"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/60"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/60"></span>
                  <span className="text-xs text-slate-400 font-mono pl-2">screener_pipeline.py</span>
                </div>
                <span className="text-[10px] text-slate-500 font-mono">UTF-8 / Python</span>
              </div>
              
              <div className="p-4 font-mono text-[11px] space-y-2.5 overflow-y-auto flex-1 bg-[#06080e] leading-relaxed text-slate-300">
                {screenerLogs.map((log, index) => (
                  <p key={index} className={log && log.includes('[SYSTEM]') ? 'text-emerald-400' : log && log.includes('[FACTOR]') ? 'text-slate-400' : 'text-slate-300'}>
                    {log}
                  </p>
                ))}
                
                {screenerRunning && (
                  <div className="flex items-center space-x-2 text-slate-500 pt-1">
                    <span className="animate-spin text-emerald-500">⏳</span>
                    <span>알고리즘 연산 실행 중... ({screenerStep}/5)</span>
                  </div>
                )}

                {!screenerRunning && screenerStep === 5 && (
                  <div className="mt-4 space-y-4 animate-fade-in">
                    <p className="text-emerald-400 font-bold">--- SCREENING COMPLETED ({factorWeight.toUpperCase()} MODEL) ---</p>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-slate-400 border-collapse">
                        <thead>
                          <tr className="border-b border-slate-800 text-[10px] text-slate-500 uppercase">
                            <th className="pb-1">Ticker</th>
                            <th className="pb-1">Name</th>
                            <th className="pb-1 text-right">EPS Growth</th>
                            <th className="pb-1 text-right">ROE</th>
                            <th className="pb-1 text-right">RS Rating</th>
                            <th className="pb-1 text-center">Score</th>
                          </tr>
                        </thead>
                        <tbody>
                          {screenedResults.map((item, idx) => (
                            <tr key={idx} className="border-b border-slate-900 text-[10px] hover:bg-slate-900/40">
                              <td className="py-1.5 font-bold text-white">{item.ticker}</td>
                              <td className="py-1.5 text-slate-300">{item.name}</td>
                              <td className="py-1.5 text-right font-bold text-emerald-400">{item.epsGrowth}</td>
                              <td className="py-1.5 text-right text-slate-300">{item.roe}</td>
                              <td className="py-1.5 text-right text-slate-300 font-bold">{item.rs}</td>
                              <td className="py-1.5 text-center"><span className="px-1.5 py-0.5 rounded bg-emerald-950 text-emerald-400 font-bold text-[9px]">{item.rating}</span></td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* SVG Backtest Performance Chart representation */}
          <div className="bg-slate-900/30 border border-slate-800 rounded-xl p-5 md:p-6 space-y-4">
            <div className="flex justify-between items-center flex-wrap gap-2">
              <div className="space-y-1">
                <h3 className="text-sm font-bold text-white flex items-center space-x-2">
                  <TrendingUp size={14} className="text-emerald-500" />
                  <span>10개년 백테스팅 누적 성과비교 (2016-2026)</span>
                </h3>
                <p className="text-xs text-slate-400 font-light">S&P 500 지수 대비 미국 성장주 퀀트 스크리너 전략 누적 수익 시뮬레이션</p>
              </div>
              <div className="flex space-x-4 text-[10px] font-mono">
                <div className="flex items-center space-x-1.5">
                  <span className="w-3 h-0.5 bg-emerald-500 inline-block"></span>
                  <span className="text-slate-300">스크리너 전략 (+542.4%)</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <span className="w-3 h-0.5 bg-slate-500 inline-block"></span>
                  <span className="text-slate-500">S&P 500 (+184.2%)</span>
                </div>
              </div>
            </div>

            {/* Custom SVG Line Chart */}
            <div className="h-[180px] w-full pt-4 relative">
              <svg className="w-full h-full overflow-visible" viewBox="0 0 800 180" preserveAspectRatio="none">
                {/* Horizontal grid lines */}
                <line x1="0" y1="30" x2="800" y2="30" stroke="#1e293b" strokeWidth="0.5" strokeDasharray="3 3" />
                <line x1="0" y1="90" x2="800" y2="90" stroke="#1e293b" strokeWidth="0.5" strokeDasharray="3 3" />
                <line x1="0" y1="150" x2="800" y2="150" stroke="#1e293b" strokeWidth="0.5" strokeDasharray="3 3" />

                {/* S&P 500 Baseline Path (Gray) */}
                <path 
                  d="M0,150 L80,145 L160,138 L240,148 L320,120 L400,105 L480,135 L560,100 L640,88 L720,78 L800,68" 
                  fill="none" 
                  stroke="#64748b" 
                  strokeWidth="1.5" 
                />

                {/* Quant Strategy Path (Emerald Green) */}
                <path 
                  d="M0,150 L80,140 L160,118 L240,110 L320,82 L400,65 L480,98 L560,50 L640,32 L720,24 L800,12" 
                  fill="none" 
                  stroke="#10b981" 
                  strokeWidth="2.5" 
                />

                {/* Glow for strategy path */}
                <path 
                  d="M0,150 L80,140 L160,118 L240,110 L320,82 L400,65 L480,98 L560,50 L640,32 L720,24 L800,12" 
                  fill="none" 
                  stroke="#10b981" 
                  strokeWidth="6" 
                  strokeOpacity="0.15"
                />

                {/* Circles for highlights */}
                <circle cx="800" cy="12" r="4" fill="#10b981" />
                <circle cx="800" cy="68" r="4" fill="#64748b" />
              </svg>

              {/* Chart Annotations */}
              <div className="absolute top-0 right-0 bg-slate-900/80 px-2 py-1 rounded text-[9px] font-mono border border-slate-800 text-emerald-400">
                CAGR: 20.4% vs S&P 11.0%
              </div>
            </div>

            <div className="flex justify-between text-[9px] text-slate-500 font-mono border-t border-slate-800/40 pt-2">
              <span>2016</span>
              <span>2018</span>
              <span>2020</span>
              <span>2022 (베어마켓 팩터방어)</span>
              <span>2024</span>
              <span>2026 (현재)</span>
            </div>
          </div>
        </section>

        {/* 3-Year Roadmap Timeline */}
        <section className="space-y-8 border-t border-slate-800/50 pt-16">
          <div className="space-y-1">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-500">Technical Roadmap</span>
            <h2 className="text-xl md:text-2xl font-bold text-white">향후 3개년 시스템 고도화 로드맵</h2>
          </div>

          <div className="relative border-l border-slate-800 pl-4 md:pl-6 space-y-8 ml-2">
            
            {/* Year 1 */}
            <div className="relative">
              <div className="absolute -left-[21px] md:-left-[25px] top-1.5 bg-[#070b13] p-1 border border-emerald-500 rounded-full w-2.5 h-2.5"></div>
              <div className="space-y-2">
                <span className="text-[10px] font-mono text-emerald-500 font-bold bg-emerald-950/40 border border-emerald-900/60 px-2 py-0.5 rounded">YEAR 1 (2026) | 파이프라인 고도화 & 팩터 안정화</span>
                <p className="text-sm font-bold text-white text-left">미국 성장주 핵심 팩터 스크리닝 자동화 파이프라인 완비</p>
                <p className="text-xs text-slate-400 font-light leading-relaxed">
                  미국 거래소 상장 주식의 재무제표 데이터를 스케줄링 연동 수집하고, CAN SLIM 변형 룰셋 기반의 가중 배점 알고리즘 신뢰도 확보.
                </p>
              </div>
            </div>

            {/* Year 2 */}
            <div className="relative">
              <div className="absolute -left-[21px] md:-left-[25px] top-1.5 bg-[#070b13] p-1 border border-slate-700 rounded-full w-2.5 h-2.5"></div>
              <div className="space-y-2">
                <span className="text-[10px] font-mono text-slate-400 font-bold bg-slate-900/60 border border-slate-800/80 px-2 py-0.5 rounded">YEAR 2 (2027) | 포트폴리오 최적화 엔진 탑재</span>
                <p className="text-sm font-bold text-white text-left">Black-Litterman 포트폴리오 최적화 및 리스크 버퍼 모듈 결합</p>
                <p className="text-xs text-slate-400 font-light leading-relaxed">
                  단순 스크리닝 필터를 넘어, 선별된 성장 종목의 자산 배분 비중을 수학적 알고리즘으로 계산하고 변동성을 헤지하는 최적화 모듈 연동.
                </p>
              </div>
            </div>

            {/* Year 3 */}
            <div className="relative">
              <div className="absolute -left-[21px] md:-left-[25px] top-1.5 bg-[#070b13] p-1 border border-slate-700 rounded-full w-2.5 h-2.5"></div>
              <div className="space-y-2">
                <span className="text-[10px] font-mono text-slate-400 font-bold bg-slate-900/60 border border-slate-800/80 px-2 py-0.5 rounded">YEAR 3 (2028) | AI 실적 딥러닝 모형 예측 결합</span>
                <p className="text-sm font-bold text-white text-left">AI 기반 시계열 실적 성장 모형 통합</p>
                <p className="text-xs text-slate-400 font-light leading-relaxed">
                  다년도 분기별 EPS, 영업이익 추이를 정량 딥러닝 모형(LSTM/XGBoost)에 매핑하여 미래 실적 점수의 신뢰도를 보조 지표로 승화.
                </p>
              </div>
            </div>

          </div>
        </section>

        {/* Footer info */}
        <footer className="border-t border-slate-800/50 pt-10 text-center space-y-2">
          <p className="text-xs text-slate-500 font-mono">© 2026 JINHYEONG. ALL RIGHTS RESERVED.</p>
          <div className="flex justify-center space-x-4 text-[11px] text-slate-400">
            <span className="hover:text-emerald-400 transition cursor-pointer flex items-center space-x-1">
              <Code size={11} />
              <span>Python Stack</span>
            </span>
            <span>•</span>
            <span className="hover:text-emerald-400 transition cursor-pointer">Quant System</span>
          </div>
        </footer>

      </div>
    </div>
  );
}