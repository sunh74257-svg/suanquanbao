import { useState, useEffect, useLayoutEffect, useRef } from 'react';
import { ImageWithFallback } from './components/figma/ImageWithFallback';
import { IntroSection } from './components/IntroSection';
import { EcosystemPlatformSection } from './components/EcosystemPlatformSection';
import { LeapSection } from './components/LeapSection';
import { GlobalExpansionSection } from './components/GlobalExpansionSection';
import { GlobalComplianceSection } from './components/GlobalComplianceSection';
import { FeaturesSection } from './components/FeaturesSection';
import { UseCasesSection } from './components/UseCasesSection';
import { GlobalNetworkSection } from './components/GlobalNetworkSection';
import { CTASection } from './components/CTASection';
import { FooterSection } from './components/FooterSection';
import { applyLanguage, type Language } from './translations';
import { ChevronRight, Zap, Shield, TrendingUp, Database, Lock, Globe, BarChart3, Boxes, Wallet, FileCheck, Bell, Cpu, Coins, Activity, ArrowRight, Check, Sparkles, Leaf, Power, Server, Key, Brain, DollarSign, Wifi, TrendingDown } from 'lucide-react';

export default function App() {
  const [activeSection, setActiveSection] = useState(0);
  const pageRef = useRef<HTMLDivElement>(null);
  const [language, setLanguage] = useState<Language>(() => {
    if (typeof window === 'undefined') {
      return 'zh';
    }

    return window.localStorage.getItem('suanquanbao-language') === 'en' ? 'en' : 'zh';
  });

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll('section');
      const scrollPosition = window.scrollY + window.innerHeight / 2;

      sections.forEach((section, index) => {
        const sectionTop = section.offsetTop;
        const sectionBottom = sectionTop + section.offsetHeight;

        if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
          setActiveSection(index);
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useLayoutEffect(() => {
    const root = pageRef.current;

    if (!root) {
      return;
    }

    const applyCurrentLanguage = () => {
      window.localStorage.setItem('suanquanbao-language', language);
      applyLanguage(root, language);
    };

    let frame = 0;
    const syncLanguage = () => {
      applyCurrentLanguage();
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(applyCurrentLanguage);
    };

    syncLanguage();

    const observer = new MutationObserver(syncLanguage);
    observer.observe(root, {
      childList: true,
      characterData: true,
      subtree: true
    });

    return () => {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [language]);

  return (
    <div ref={pageRef} className="home-page min-h-screen bg-cyber-black text-foreground overflow-x-hidden" style={{ fontFamily: 'Exo 2, sans-serif' }}>
      {/* Animated Background Elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {/* Hexagon Grid */}
        <div className="absolute inset-0 opacity-10">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="hexagons" width="50" height="43.4" patternUnits="userSpaceOnUse">
                <path d="M24.8,0l12.4,7.2v14.3l-12.4,7.2l-12.4-7.2V7.2L24.8,0z" fill="none" stroke="rgba(0, 212, 255, 0.3)" strokeWidth="0.5"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#hexagons)"/>
          </svg>
        </div>

        {/* Scan Line Effect */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyber-blue/5 to-transparent h-32 animate-[scan-line_4s_linear_infinite]"></div>

        {/* Radial Gradient */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-cyber-green/5 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-cyber-blue/5 rounded-full blur-[120px]"></div>
      </div>

      {/* Content */}
      <div className="relative z-10">
        <button
          type="button"
          className="language-switcher"
          data-i18n-skip
          aria-label={language === 'zh' ? 'Switch to English' : '切换到中文'}
          onClick={() => setLanguage((current) => (current === 'zh' ? 'en' : 'zh'))}
        >
          {language === 'zh' ? 'EN' : '中文'}
        </button>

        {/* Hero Section - REDESIGNED */}
        <section className="site-hero min-h-screen flex items-center px-6 py-12 relative overflow-hidden">
          {/* Multi-layer Background */}
          <div className="absolute inset-0 z-0">
            {/* Base gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-cyber-black via-[#0a0e1a] to-cyber-black"></div>
            
            {/* Data center background */}
            <div className="absolute inset-0 opacity-10">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwY2VudGVyJTIwc2VydmVycyUyMHRlY2hub2xvZ3l8ZW58MXx8fHwxNzc2MjQ4Mzg3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Data center"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-cyber-black via-cyber-black/60 to-transparent"></div>
            </div>

            {/* AI chip overlay */}
            <div className="absolute top-0 right-0 w-1/2 h-1/2 opacity-5">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1662528730018-45ff5ffb6c67?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBSSUyMGNoaXAlMjBjaXJjdWl0JTIwYm9hcmR8ZW58MXx8fHwxNzc2MzA5MTI2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="AI chip"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Glowing circuit lines */}
            <svg className="absolute inset-0 w-full h-full opacity-20" style={{ mixBlendMode: 'screen' }}>
              <defs>
                <linearGradient id="circuit-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#00FF88" stopOpacity="0.8" />
                  <stop offset="50%" stopColor="#00D4FF" stopOpacity="0.6" />
                  <stop offset="100%" stopColor="#00FF88" stopOpacity="0.8" />
                </linearGradient>
                <filter id="glow">
                  <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                  <feMerge>
                    <feMergeNode in="coloredBlur"/>
                    <feMergeNode in="SourceGraphic"/>
                  </feMerge>
                </filter>
              </defs>
              {/* Horizontal lines */}
              <path d="M 0,100 L 400,100" stroke="url(#circuit-gradient)" strokeWidth="2" fill="none" filter="url(#glow)" opacity="0.6">
                <animate attributeName="d" values="M 0,100 L 400,100; M 0,100 L 800,100; M 0,100 L 400,100" dur="4s" repeatCount="indefinite"/>
              </path>
              <path d="M 100,0 L 100,400" stroke="url(#circuit-gradient)" strokeWidth="2" fill="none" filter="url(#glow)" opacity="0.5">
                <animate attributeName="d" values="M 100,0 L 100,400; M 100,0 L 100,800; M 100,0 L 100,400" dur="5s" repeatCount="indefinite"/>
              </path>
              {/* Diagonal connections */}
              <path d="M 0,0 L 300,300" stroke="url(#circuit-gradient)" strokeWidth="1.5" fill="none" filter="url(#glow)" opacity="0.4"/>
              <path d="M 100%,0 L 70%,30%" stroke="url(#circuit-gradient)" strokeWidth="1.5" fill="none" filter="url(#glow)" opacity="0.4"/>
            </svg>

            {/* Floating particles */}
            <div className="absolute inset-0">
              {[...Array(20)].map((_, i) => (
                <div
                  key={i}
                  className="absolute w-1 h-1 bg-cyber-blue rounded-full animate-float-particles"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                    animationDelay: `${Math.random() * 5}s`,
                    animationDuration: `${5 + Math.random() * 10}s`,
                    opacity: Math.random() * 0.5 + 0.2
                  }}
                ></div>
              ))}
            </div>

            {/* Radial glow effects */}
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyber-green/10 rounded-full blur-[100px]"></div>
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyber-blue/10 rounded-full blur-[100px]"></div>
          </div>

          {/* Logo */}
          <div className="site-hero-brand absolute top-8 left-6 flex items-center gap-2 z-20">
            <div className="w-10 h-10 bg-gradient-to-br from-cyber-green to-cyber-blue rounded-lg flex items-center justify-center">
              <Zap className="w-6 h-6 text-cyber-black" />
            </div>
            <span style={{ fontFamily: 'Orbitron, sans-serif' }} className="text-xl font-bold tracking-wider">算权宝</span>
          </div>

          <a href="#contact" className="mobile-consult-button">
            立即咨询
          </a>

          {/* Main Content Grid */}
          <div className="site-hero-grid max-w-7xl mx-auto w-full relative z-10 flex flex-col lg:flex-row items-center gap-12 mt-16">
            
            {/* Left Side: Brand Copy */}
            <div className="site-hero-copy flex-1 space-y-8 text-center lg:text-left">
              {/* Top Badge */}
              <div className="inline-block">
                <div className="px-4 py-2 rounded-full border border-cyber-green/40 bg-cyber-green/10 backdrop-blur-sm">
                  <span className="text-cyber-green text-sm font-medium tracking-wider flex items-center gap-2">
                    <Sparkles className="w-4 h-4" />
                    AI 黄金十年 · 数字经济基础设施
                  </span>
                </div>
              </div>

              {/* Main Title */}
              <div className="space-y-4">
                <h1
                  style={{ fontFamily: 'Orbitron, sans-serif' }}
                  className="site-hero-title text-4xl md:text-6xl lg:text-7xl font-black leading-[1.1]"
                >
                  <span className="block text-foreground mb-2">全球合规的</span>
                  <span className="block bg-gradient-to-r from-cyber-green via-cyber-blue to-cyber-green bg-clip-text text-transparent animate-energy-flow">
                    AI 算力资产
                  </span>
                  <span className="block text-foreground mt-2">交易与金融<br className="mobile-title-break" />服务</span>
                  <span className="block text-cyber-green text-5xl md:text-6xl mt-2 animate-glow-pulse">综合平台</span>
                </h1>
              </div>

              {/* Subtitle */}
              <p className="site-hero-subtitle text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl">
                链接全球算力资源，构建可信交易基础设施
                <br />
                <span className="text-cyber-blue font-medium">绿-电-算-权-模-融</span> 六位一体生态体系
              </p>

              {/* 4 Capability Tags */}
              <div className="hero-tags grid grid-cols-2 gap-3 max-w-xl">
                {[
                  { icon: Database, text: '算力资产数字化', color: 'cyber-green' },
                  { icon: Shield, text: '可信交易', color: 'cyber-blue' },
                  { icon: Lock, text: '链上存证', color: 'cyber-purple' },
                  { icon: TrendingUp, text: '金融赋能', color: 'cyber-gold' }
                ].map((tag, idx) => (
                  <div
                    key={idx}
                    className={`flex items-center gap-2 px-4 py-3 rounded-xl bg-${tag.color}/10 border border-${tag.color}/30 hover:border-${tag.color}/60 transition-all duration-300 group`}
                    style={{ animationDelay: `${idx * 0.1}s` }}
                  >
                    <tag.icon className={`w-5 h-5 text-${tag.color} group-hover:scale-110 transition-transform`} />
                    <span className={`text-sm font-bold text-${tag.color}`}>{tag.text}</span>
                    <Check className={`w-4 h-4 text-${tag.color} ml-auto`} />
                  </div>
                ))}
              </div>

            </div>

            {/* Right Side: 3 Phones Display */}
            <div className="site-hero-visual flex-1 relative h-[600px] w-full max-w-xl">
              
              {/* Main Phone - Center */}
              <div className="hero-phone hero-phone-main absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 animate-float-up">
                <div className="relative w-[280px] h-[560px] rounded-[3rem] border-4 border-cyber-blue/40 bg-gradient-to-br from-cyber-dark to-cyber-black p-3 shadow-2xl">
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-20 h-6 bg-cyber-black rounded-b-2xl z-10"></div>
                  <div className="w-full h-full rounded-[2.5rem] bg-gradient-to-b from-cyber-dark to-cyber-black overflow-hidden border border-cyber-green/30">
                    {/* Phone Content - Asset Dashboard */}
                    <div className="p-4 space-y-3">
                      <div className="flex justify-between items-center">
                        <div className="text-xs text-cyber-green font-bold">算权宝</div>
                        <div className="text-xs text-muted-foreground">09:41</div>
                      </div>
                      <div className="text-sm text-muted-foreground mb-4">资产看板</div>
                      <div className="space-y-3">
                        <div className="h-28 rounded-xl bg-gradient-to-br from-cyber-green/20 to-cyber-blue/20 border border-cyber-green/40 p-4 flex flex-col justify-between">
                          <div className="text-xs text-muted-foreground">总资产价值</div>
                          <div className="text-3xl font-black text-cyber-green">¥ 8,560,000</div>
                          <div className="text-xs text-cyber-green flex items-center gap-1">
                            <TrendingUp className="w-3 h-3" />
                            +12.5% 本月
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          <div className="h-20 rounded-lg bg-cyber-dark/70 border border-cyber-blue/30 p-3 flex flex-col justify-between">
                            <div className="text-[10px] text-muted-foreground">算力资产</div>
                            <div className="text-base font-bold text-cyber-blue">150 PH/s</div>
                          </div>
                          <div className="h-20 rounded-lg bg-cyber-dark/70 border border-cyber-purple/30 p-3 flex flex-col justify-between">
                            <div className="text-[10px] text-muted-foreground">质押融资</div>
                            <div className="text-base font-bold text-cyber-purple">¥320万</div>
                          </div>
                        </div>
                        <div className="space-y-2">
                          {['实时收益', '链上存证', '算力调度'].map((item, i) => (
                            <div key={i} className="flex items-center justify-between p-2 rounded-lg bg-cyber-dark/50 border border-cyber-green/20">
                              <span className="text-xs text-muted-foreground">{item}</span>
                              <div className="w-2 h-2 rounded-full bg-cyber-green animate-pulse"></div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="absolute -inset-4 bg-gradient-to-r from-cyber-green/30 via-cyber-blue/30 to-cyber-green/30 rounded-[3.5rem] blur-xl -z-10 animate-energy-flow"></div>
                </div>
              </div>

              {/* Secondary Phone 1 - Top Left (Computing Market) */}
              <div className="hero-phone hero-phone-secondary hero-phone-left absolute top-0 left-0 z-20 animate-float-up" style={{ animationDelay: '0.2s' }}>
                <div className="relative w-[200px] h-[400px] rounded-[2rem] border-3 border-cyber-purple/30 bg-gradient-to-br from-cyber-dark to-cyber-black p-2 shadow-xl opacity-90 hover:opacity-100 transition-opacity">
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-14 h-4 bg-cyber-black rounded-b-xl z-10"></div>
                  <div className="w-full h-full rounded-[1.8rem] bg-gradient-to-b from-cyber-dark to-cyber-black overflow-hidden border border-cyber-purple/20">
                    <div className="p-3 space-y-2">
                      <div className="flex justify-between items-center">
                        <div className="text-[10px] text-cyber-purple font-bold">算力市场</div>
                        <div className="text-[10px] text-muted-foreground">09:41</div>
                      </div>
                      <div className="space-y-2">
                        {[
                          { name: 'A100 80GB', price: '¥2,800/天', available: '50+' },
                          { name: 'H100 SXM', price: '¥5,200/天', available: '30+' },
                          { name: 'H800 PCIe', price: '¥4,600/天', available: '20+' }
                        ].map((item, i) => (
                          <div key={i} className="p-2 rounded-lg bg-cyber-dark/60 border border-cyber-purple/20">
                            <div className="flex justify-between items-start mb-1">
                              <div className="text-xs font-bold text-foreground">{item.name}</div>
                              <div className="text-[10px] text-cyber-green">{item.available}</div>
                            </div>
                            <div className="text-xs text-cyber-purple font-bold">{item.price}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="absolute -inset-3 bg-cyber-purple/20 rounded-[2.3rem] blur-lg -z-10"></div>
                </div>
              </div>

              {/* Secondary Phone 2 - Bottom Right (Finance Approval) */}
              <div className="hero-phone hero-phone-secondary hero-phone-right absolute bottom-0 right-0 z-20 animate-float-up" style={{ animationDelay: '0.4s' }}>
                <div className="relative w-[200px] h-[400px] rounded-[2rem] border-3 border-cyber-gold/30 bg-gradient-to-br from-cyber-dark to-cyber-black p-2 shadow-xl opacity-90 hover:opacity-100 transition-opacity">
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-14 h-4 bg-cyber-black rounded-b-xl z-10"></div>
                  <div className="w-full h-full rounded-[1.8rem] bg-gradient-to-b from-cyber-dark to-cyber-black overflow-hidden border border-cyber-gold/20">
                    <div className="p-3 space-y-2">
                      <div className="flex justify-between items-center">
                        <div className="text-[10px] text-cyber-gold font-bold">融资审批</div>
                        <div className="text-[10px] text-muted-foreground">09:41</div>
                      </div>
                      <div className="p-3 rounded-xl bg-gradient-to-br from-cyber-gold/10 to-cyber-green/10 border border-cyber-gold/30">
                        <div className="text-[10px] text-muted-foreground mb-2">申请金额</div>
                        <div className="text-xl font-black text-cyber-gold mb-1">¥ 500万</div>
                        <div className="text-[10px] text-cyber-green">已批准</div>
                      </div>
                      <div className="space-y-2">
                        {[
                          { label: '质押算力', value: '200 PH/s', status: 'verified' },
                          { label: '评估价值', value: '¥650万', status: 'verified' },
                          { label: '审批时长', value: '&lt; 1h', status: 'completed' }
                        ].map((item, i) => (
                          <div key={i} className="flex items-center justify-between p-2 rounded-lg bg-cyber-dark/60 border border-cyber-gold/20">
                            <div>
                              <div className="text-[10px] text-muted-foreground">{item.label}</div>
                              <div className="text-xs font-bold text-foreground">{item.value}</div>
                            </div>
                            <Check className="w-3 h-3 text-cyber-green" />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="absolute -inset-3 bg-cyber-gold/20 rounded-[2.3rem] blur-lg -z-10"></div>
                </div>
              </div>

              {/* Floating Data Badges */}
              <div className="hero-data-badges">
                <div className="hero-floating-badge hero-badge-power absolute -top-8 left-1/4 z-40 animate-float-up" style={{ animationDelay: '0.6s' }}>
                  <div className="px-4 py-2 rounded-full bg-cyber-green/20 border-2 border-cyber-green/60 backdrop-blur-md shadow-lg">
                    <div className="text-xs text-muted-foreground">算力规模</div>
                    <div className="text-lg font-black text-cyber-green">120,000+ PH/s</div>
                  </div>
                </div>

                <div className="hero-floating-badge hero-badge-proof absolute top-1/4 -right-12 z-40 animate-float-up" style={{ animationDelay: '0.8s' }}>
                  <div className="px-4 py-2 rounded-full bg-cyber-blue/20 border-2 border-cyber-blue/60 backdrop-blur-md shadow-lg">
                    <div className="text-xs text-muted-foreground">存证率</div>
                    <div className="text-lg font-black text-cyber-blue">100%</div>
                  </div>
                </div>

                <div className="hero-floating-badge hero-badge-finance absolute bottom-1/4 -left-8 z-40 animate-float-up" style={{ animationDelay: '1s' }}>
                  <div className="px-4 py-2 rounded-full bg-cyber-purple/20 border-2 border-cyber-purple/60 backdrop-blur-md shadow-lg">
                    <div className="text-xs text-muted-foreground">融资规模</div>
                    <div className="text-lg font-black text-cyber-purple">¥50亿+</div>
                  </div>
                </div>

                <div className="hero-floating-badge hero-badge-nodes absolute -bottom-8 right-1/4 z-40 animate-float-up" style={{ animationDelay: '1.2s' }}>
                  <div className="px-4 py-2 rounded-full bg-cyber-gold/20 border-2 border-cyber-gold/60 backdrop-blur-md shadow-lg">
                    <div className="text-xs text-muted-foreground flex items-center gap-1">
                      <Globe className="w-3 h-3" />
                      全球节点
                    </div>
                    <div className="text-lg font-black text-cyber-gold">实时调度</div>
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce z-20">
            <div className="w-6 h-10 border-2 border-cyber-green/50 rounded-full p-1">
              <div className="w-1 h-2 bg-cyber-green rounded-full mx-auto animate-pulse"></div>
            </div>
          </div>
        </section>

        {/* Introduction */}
        <IntroSection />

        {/* Ecosystem Platform */}
        <EcosystemPlatformSection />

        {/* Leap Section */}
        <LeapSection />

        {/* Global Expansion Section */}
        <GlobalExpansionSection />

        {/* Global Compliance Section */}
        <GlobalComplianceSection />

        {/* Core Values - UPGRADED */}
        <section className="core-values-section min-h-screen flex items-center px-6 py-20">
          <div className="max-w-6xl mx-auto w-full">
            <div className="text-center mb-16">
              <h2 style={{ fontFamily: 'Orbitron, sans-serif' }} className="text-4xl font-bold mb-4">
                <span className="text-cyber-green">核心价值</span>
              </h2>
              <p className="text-muted-foreground text-lg">重塑 AI 算力资产流转生态</p>
            </div>

            <div className="space-y-8">
              {/* Card 1: 算力资产数字化 */}
              <div className="glass-panel rounded-2xl p-6 hover:border-cyber-green/50 transition-all duration-500 group animate-float-up">
                <div className="flex flex-col gap-6">
                  {/* Header */}
                  <div className="flex items-start justify-between gap-4 flex-wrap">
                    <div className="flex gap-4 flex-1 min-w-0">
                      <div className="w-16 h-16 rounded-xl bg-cyber-green/10 border-2 border-cyber-green/40 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                        <Database className="w-8 h-8 text-cyber-green" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-2xl font-bold mb-2 text-foreground">算力资产数字化</h3>
                        <p className="text-muted-foreground leading-relaxed">
                          AI 算力资产链上确权，实现算力资源的数字化、标准化、可交易化，构建可信的算力资产流转体系
                        </p>
                      </div>
                    </div>
                    {/* Key Metric Badge */}
                    <div className="px-4 py-2 rounded-xl bg-cyber-green/10 border border-cyber-green/30 flex-shrink-0">
                      <div className="text-xs text-muted-foreground mb-1">已上链算力</div>
                      <div className="text-xl font-black text-cyber-green">10,000+</div>
                      <div className="text-xs text-cyber-green">PH/s</div>
                    </div>
                  </div>

                  {/* Flow Diagram */}
                  <div className="relative">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {/* Step 1 */}
                      <div className="relative">
                        <div className="p-4 rounded-xl bg-cyber-dark/60 border border-cyber-green/30 hover:border-cyber-green/50 transition-all h-full">
                          <div className="flex items-center gap-2 mb-3">
                            <div className="w-8 h-8 rounded-lg bg-cyber-green/20 flex items-center justify-center">
                              <span className="text-cyber-green font-bold text-sm">1</span>
                            </div>
                            <span className="text-sm font-bold text-cyber-green">资源上链</span>
                          </div>
                          <div className="space-y-2">
                            <div className="flex items-center gap-2">
                              <div className="w-1 h-1 rounded-full bg-cyber-green"></div>
                              <span className="text-xs text-muted-foreground">设备采集</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <div className="w-1 h-1 rounded-full bg-cyber-green"></div>
                              <span className="text-xs text-muted-foreground">性能测试</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <div className="w-1 h-1 rounded-full bg-cyber-green"></div>
                              <span className="text-xs text-muted-foreground">链上存证</span>
                            </div>
                          </div>
                        </div>
                        {/* Arrow - Hidden on mobile */}
                        <div className="hidden sm:block absolute top-1/2 -right-2 -translate-y-1/2 z-10">
                          <ChevronRight className="w-4 h-4 text-cyber-green" />
                        </div>
                      </div>

                      {/* Step 2 */}
                      <div className="relative">
                        <div className="p-4 rounded-xl bg-cyber-dark/60 border border-cyber-blue/30 hover:border-cyber-blue/50 transition-all h-full">
                          <div className="flex items-center gap-2 mb-3">
                            <div className="w-8 h-8 rounded-lg bg-cyber-blue/20 flex items-center justify-center">
                              <span className="text-cyber-blue font-bold text-sm">2</span>
                            </div>
                            <span className="text-sm font-bold text-cyber-blue">标准化</span>
                          </div>
                          <div className="space-y-2">
                            <div className="flex items-center gap-2">
                              <div className="w-1 h-1 rounded-full bg-cyber-blue"></div>
                              <span className="text-xs text-muted-foreground">资产评估</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <div className="w-1 h-1 rounded-full bg-cyber-blue"></div>
                              <span className="text-xs text-muted-foreground">定价建模</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <div className="w-1 h-1 rounded-full bg-cyber-blue"></div>
                              <span className="text-xs text-muted-foreground">权益拆分</span>
                            </div>
                          </div>
                        </div>
                        {/* Arrow - Hidden on mobile */}
                        <div className="hidden sm:block absolute top-1/2 -right-2 -translate-y-1/2 z-10">
                          <ChevronRight className="w-4 h-4 text-cyber-blue" />
                        </div>
                      </div>

                      {/* Step 3 */}
                      <div className="p-4 rounded-xl bg-cyber-dark/60 border border-cyber-purple/30 hover:border-cyber-purple/50 transition-all h-full">
                        <div className="flex items-center gap-2 mb-3">
                          <div className="w-8 h-8 rounded-lg bg-cyber-purple/20 flex items-center justify-center">
                            <span className="text-cyber-purple font-bold text-sm">3</span>
                          </div>
                          <span className="text-sm font-bold text-cyber-purple">流转交易</span>
                        </div>
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <div className="w-1 h-1 rounded-full bg-cyber-purple"></div>
                            <span className="text-xs text-muted-foreground">市场挂牌</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="w-1 h-1 rounded-full bg-cyber-purple"></div>
                            <span className="text-xs text-muted-foreground">智能撮合</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="w-1 h-1 rounded-full bg-cyber-purple"></div>
                            <span className="text-xs text-muted-foreground">交割结算</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Stats Bar */}
                  <div className="grid grid-cols-3 gap-4 pt-4 border-t border-cyber-green/20">
                    <div className="flex items-center gap-2">
                      <Activity className="w-5 h-5 text-cyber-green flex-shrink-0" />
                      <div className="min-w-0">
                        <div className="text-xs text-muted-foreground">数字化率</div>
                        <div className="text-sm font-bold text-cyber-green">100%</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Boxes className="w-5 h-5 text-cyber-blue flex-shrink-0" />
                      <div className="min-w-0">
                        <div className="text-xs text-muted-foreground">上链资产</div>
                        <div className="text-sm font-bold text-cyber-blue">5,000+台</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <TrendingUp className="w-5 h-5 text-cyber-purple flex-shrink-0" />
                      <div className="min-w-0">
                        <div className="text-xs text-muted-foreground">流转效率</div>
                        <div className="text-sm font-bold text-cyber-purple">提升10x</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card 2: 可信交易 */}
              <div className="glass-panel rounded-2xl p-6 hover:border-cyber-blue/50 transition-all duration-500 group animate-float-up" style={{ animationDelay: '0.1s' }}>
                <div className="flex flex-col gap-6">
                  {/* Header */}
                  <div className="flex items-start justify-between gap-4 flex-wrap">
                    <div className="flex gap-4 flex-1 min-w-0">
                      <div className="w-16 h-16 rounded-xl bg-cyber-blue/10 border-2 border-cyber-blue/40 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                        <Shield className="w-8 h-8 text-cyber-blue" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-2xl font-bold mb-2 text-foreground">可信交易</h3>
                        <p className="text-muted-foreground leading-relaxed">
                          区块链存证 + 智能合约，保障交易透明、可溯源、防篡改，构建多方信任的交易基础设施
                        </p>
                      </div>
                    </div>
                    {/* Key Metric Badge */}
                    <div className="px-4 py-2 rounded-xl bg-cyber-blue/10 border border-cyber-blue/30 flex-shrink-0">
                      <div className="text-xs text-muted-foreground mb-1">存证率</div>
                      <div className="text-3xl font-black text-cyber-blue">100%</div>
                      <div className="text-xs text-cyber-blue">链上存证</div>
                    </div>
                  </div>

                  {/* State Path Diagram */}
                  <div className="relative py-4">
                    {/* Timeline Path - Hidden on mobile */}
                    <div className="hidden sm:block absolute left-0 top-12 right-0 h-0.5 bg-gradient-to-r from-cyber-green via-cyber-blue to-cyber-purple"></div>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 relative z-10">
                      {/* State 1 */}
                      <div className="flex flex-col items-center">
                        <div className="w-16 h-16 rounded-full bg-cyber-green/20 border-4 border-cyber-green/60 flex items-center justify-center mb-4">
                          <Lock className="w-7 h-7 text-cyber-green" />
                        </div>
                        <div className="text-center">
                          <div className="text-sm font-bold text-cyber-green mb-2">链上确权</div>
                          <div className="text-xs text-muted-foreground mb-3">资产唯一标识 · 所有权证明</div>
                          <div className="space-y-1">
                            <div className="px-2 py-1 rounded bg-cyber-green/10 border border-cyber-green/30">
                              <div className="text-[10px] text-cyber-green font-mono">TX: 0x7a9f...</div>
                            </div>
                            <div className="flex items-center justify-center gap-1 text-[10px] text-cyber-green">
                              <div className="w-1.5 h-1.5 rounded-full bg-cyber-green animate-pulse"></div>
                              <span>已确权</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* State 2 */}
                      <div className="flex flex-col items-center">
                        <div className="w-16 h-16 rounded-full bg-cyber-blue/20 border-4 border-cyber-blue/60 flex items-center justify-center mb-4">
                          <FileCheck className="w-7 h-7 text-cyber-blue" />
                        </div>
                        <div className="text-center">
                          <div className="text-sm font-bold text-cyber-blue mb-2">智能合约</div>
                          <div className="text-xs text-muted-foreground mb-3">自动执行 · 条件触发</div>
                          <div className="space-y-1">
                            <div className="px-2 py-1 rounded bg-cyber-blue/10 border border-cyber-blue/30">
                              <div className="text-[10px] text-cyber-blue font-mono">合约已部署</div>
                            </div>
                            <div className="flex items-center justify-center gap-1 text-[10px] text-cyber-blue">
                              <div className="w-1.5 h-1.5 rounded-full bg-cyber-blue animate-pulse"></div>
                              <span>执行中</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* State 3 */}
                      <div className="flex flex-col items-center">
                        <div className="w-16 h-16 rounded-full bg-cyber-purple/20 border-4 border-cyber-purple/60 flex items-center justify-center mb-4">
                          <Activity className="w-7 h-7 text-cyber-purple" />
                        </div>
                        <div className="text-center">
                          <div className="text-sm font-bold text-cyber-purple mb-2">审计追踪</div>
                          <div className="text-xs text-muted-foreground mb-3">全程留痕 · 可追溯</div>
                          <div className="space-y-1">
                            <div className="px-2 py-1 rounded bg-cyber-purple/10 border border-cyber-purple/30">
                              <div className="text-[10px] text-cyber-purple font-mono">日志同步中</div>
                            </div>
                            <div className="flex items-center justify-center gap-1 text-[10px] text-cyber-purple">
                              <div className="w-1.5 h-1.5 rounded-full bg-cyber-purple animate-pulse"></div>
                              <span>实时监控</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Stats Bar */}
                  <div className="grid grid-cols-3 gap-4 pt-4 border-t border-cyber-blue/20">
                    <div className="flex items-center gap-2">
                      <Shield className="w-5 h-5 text-cyber-green flex-shrink-0" />
                      <div className="min-w-0">
                        <div className="text-xs text-muted-foreground">交易笔数</div>
                        <div className="text-sm font-bold text-cyber-green">50,000+</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Lock className="w-5 h-5 text-cyber-blue flex-shrink-0" />
                      <div className="min-w-0">
                        <div className="text-xs text-muted-foreground">零纠纷率</div>
                        <div className="text-sm font-bold text-cyber-blue">0%</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <FileCheck className="w-5 h-5 text-cyber-purple flex-shrink-0" />
                      <div className="min-w-0">
                        <div className="text-xs text-muted-foreground">平均确认</div>
                        <div className="text-sm font-bold text-cyber-purple">&lt; 3s</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card 3: 金融赋能 */}
              <div className="glass-panel rounded-2xl p-6 hover:border-cyber-purple/50 transition-all duration-500 group animate-float-up" style={{ animationDelay: '0.2s' }}>
                <div className="flex flex-col gap-6">
                  {/* Header */}
                  <div className="flex items-start justify-between gap-4 flex-wrap">
                    <div className="flex gap-4 flex-1 min-w-0">
                      <div className="w-16 h-16 rounded-xl bg-cyber-purple/10 border-2 border-cyber-purple/40 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                        <TrendingUp className="w-8 h-8 text-cyber-purple" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-2xl font-bold mb-2 text-foreground">金融赋能</h3>
                        <p className="text-muted-foreground leading-relaxed">
                          算力资产质押融资、算权租赁、收益权转让等创新金融服务，盘活存量资产，加速资金周转
                        </p>
                      </div>
                    </div>
                    {/* Key Metric Badge */}
                    <div className="px-4 py-2 rounded-xl bg-cyber-purple/10 border border-cyber-purple/30 flex-shrink-0">
                      <div className="text-xs text-muted-foreground mb-1">融资规模</div>
                      <div className="text-2xl font-black text-cyber-purple">¥50亿+</div>
                      <div className="text-xs text-cyber-purple">累计放款</div>
                    </div>
                  </div>

                  {/* Capital Flow Diagram */}
                  <div className="relative">
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {/* Step 1: 质押 */}
                      <div className="relative">
                        <div className="p-3 rounded-xl bg-gradient-to-br from-cyber-green/10 to-cyber-green/5 border border-cyber-green/30 hover:border-cyber-green/50 transition-all h-full">
                          <div className="flex items-center gap-2 mb-2">
                            <div className="w-6 h-6 rounded-full bg-cyber-green text-cyber-black flex items-center justify-center text-xs font-bold">1</div>
                            <span className="text-xs font-bold text-cyber-green">质押</span>
                          </div>
                          <div className="space-y-1.5">
                            <div className="text-[10px] text-muted-foreground">算力资产</div>
                            <div className="text-sm font-bold text-cyber-green">200 PH/s</div>
                            <div className="h-1 bg-cyber-dark rounded-full overflow-hidden">
                              <div className="h-full w-full bg-gradient-to-r from-cyber-green to-cyber-blue animate-energy-flow"></div>
                            </div>
                          </div>
                        </div>
                        <div className="hidden sm:block absolute top-1/2 -right-1.5 -translate-y-1/2 z-10">
                          <div className="w-3 h-3 rotate-45 bg-cyber-green"></div>
                        </div>
                      </div>

                      {/* Step 2: 授信 */}
                      <div className="relative">
                        <div className="p-3 rounded-xl bg-gradient-to-br from-cyber-blue/10 to-cyber-blue/5 border border-cyber-blue/30 hover:border-cyber-blue/50 transition-all h-full">
                          <div className="flex items-center gap-2 mb-2">
                            <div className="w-6 h-6 rounded-full bg-cyber-blue text-cyber-black flex items-center justify-center text-xs font-bold">2</div>
                            <span className="text-xs font-bold text-cyber-blue">授信</span>
                          </div>
                          <div className="space-y-1.5">
                            <div className="text-[10px] text-muted-foreground">评估额度</div>
                            <div className="text-sm font-bold text-cyber-blue">¥650万</div>
                            <div className="flex items-center gap-1 text-[10px] text-cyber-blue">
                              <BarChart3 className="w-3 h-3" />
                              <span>风险 A</span>
                            </div>
                          </div>
                        </div>
                        <div className="hidden sm:block absolute top-1/2 -right-1.5 -translate-y-1/2 z-10">
                          <div className="w-3 h-3 rotate-45 bg-cyber-blue"></div>
                        </div>
                      </div>

                      {/* Step 3: 审批 */}
                      <div className="relative">
                        <div className="p-3 rounded-xl bg-gradient-to-br from-cyber-purple/10 to-cyber-purple/5 border border-cyber-purple/30 hover:border-cyber-purple/50 transition-all h-full">
                          <div className="flex items-center gap-2 mb-2">
                            <div className="w-6 h-6 rounded-full bg-cyber-purple text-cyber-black flex items-center justify-center text-xs font-bold">3</div>
                            <span className="text-xs font-bold text-cyber-purple">审批</span>
                          </div>
                          <div className="space-y-1.5">
                            <div className="text-[10px] text-muted-foreground">审批时长</div>
                            <div className="text-sm font-bold text-cyber-purple">&lt; 1小时</div>
                            <div className="flex items-center gap-1 text-[10px] text-cyber-green">
                              <div className="w-1.5 h-1.5 rounded-full bg-cyber-green animate-pulse"></div>
                              <span>已批准</span>
                            </div>
                          </div>
                        </div>
                        <div className="hidden sm:block absolute top-1/2 -right-1.5 -translate-y-1/2 z-10">
                          <div className="w-3 h-3 rotate-45 bg-cyber-purple"></div>
                        </div>
                      </div>

                      {/* Step 4: 放款 */}
                      <div className="p-3 rounded-xl bg-gradient-to-br from-cyber-gold/10 to-cyber-gold/5 border border-cyber-gold/30 hover:border-cyber-gold/50 transition-all h-full">
                        <div className="flex items-center gap-2 mb-2">
                          <div className="w-6 h-6 rounded-full bg-cyber-gold text-cyber-black flex items-center justify-center text-xs font-bold">4</div>
                          <span className="text-xs font-bold text-cyber-gold">放款</span>
                        </div>
                        <div className="space-y-1.5">
                          <div className="text-[10px] text-muted-foreground">到账金额</div>
                          <div className="text-sm font-bold text-cyber-gold">¥500万</div>
                          <div className="flex items-center gap-1 text-[10px] text-cyber-gold">
                            <Coins className="w-3 h-3" />
                            <span>即时</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Flow Animation Line - Hidden on mobile */}
                    <div className="hidden sm:block absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-cyber-green via-cyber-blue via-cyber-purple to-cyber-gold opacity-30 -translate-y-2"></div>
                  </div>

                  {/* Stats Bar */}
                  <div className="grid grid-cols-3 gap-4 pt-4 border-t border-cyber-purple/20">
                    <div className="flex items-center gap-2">
                      <Wallet className="w-5 h-5 text-cyber-green flex-shrink-0" />
                      <div className="min-w-0">
                        <div className="text-xs text-muted-foreground">服务企业</div>
                        <div className="text-sm font-bold text-cyber-green">300+</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <TrendingUp className="w-5 h-5 text-cyber-blue flex-shrink-0" />
                      <div className="min-w-0">
                        <div className="text-xs text-muted-foreground">平均利率</div>
                        <div className="text-sm font-bold text-cyber-blue">6.8%</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Coins className="w-5 h-5 text-cyber-purple flex-shrink-0" />
                      <div className="min-w-0">
                        <div className="text-xs text-muted-foreground">回款率</div>
                        <div className="text-sm font-bold text-cyber-purple">99.2%</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Six Pillars Ecosystem - REDESIGNED */}
        <section className="six-pillars-section min-h-screen flex items-center px-6 py-20 relative overflow-hidden">
          {/* Background Grid & Effects */}
          <div className="absolute inset-0 z-0">
            {/* Global Node Grid */}
            <div className="absolute inset-0 opacity-20">
              <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <pattern id="ecosystem-grid" width="60" height="60" patternUnits="userSpaceOnUse">
                    <circle cx="30" cy="30" r="1" fill="rgba(0, 212, 255, 0.5)"/>
                    <line x1="30" y1="0" x2="30" y2="60" stroke="rgba(0, 212, 255, 0.2)" strokeWidth="0.5"/>
                    <line x1="0" y1="30" x2="60" y2="30" stroke="rgba(0, 212, 255, 0.2)" strokeWidth="0.5"/>
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#ecosystem-grid)"/>
              </svg>
            </div>

            {/* Energy Flow Lines */}
            <div className="absolute inset-0 overflow-hidden">
              {[...Array(8)].map((_, i) => (
                <div
                  key={i}
                  className="absolute h-px bg-gradient-to-r from-transparent via-cyber-green to-transparent"
                  style={{
                    top: `${(i + 1) * 12}%`,
                    left: '-100%',
                    right: '-100%',
                    animation: `energy-wave ${4 + i * 0.5}s linear infinite`,
                    animationDelay: `${i * 0.3}s`,
                    opacity: 0.3
                  }}
                ></div>
              ))}
            </div>

            {/* Radial Gradients */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyber-green/5 rounded-full blur-[120px]"></div>
            <div className="absolute top-1/4 right-1/4 w-[400px] h-[400px] bg-cyber-blue/5 rounded-full blur-[100px]"></div>
          </div>

          <div className="max-w-6xl mx-auto w-full relative z-10">
            <div className="text-center mb-16">
              <h2 style={{ fontFamily: 'Orbitron, sans-serif' }} className="text-4xl font-bold mb-4">
                <span className="bg-gradient-to-r from-cyber-green to-cyber-blue bg-clip-text text-transparent">
                  六位一体生态中台
                </span>
              </h2>
              <p className="text-muted-foreground text-lg">绿 · 电 · 算 · 权 · 模 · 融</p>
              <p className="text-sm text-cyber-blue mt-2">数字经济基础设施中枢</p>
            </div>

            <div className="six-pillars-stage relative min-h-[600px] flex items-center justify-center">
              {/* Central Core - 3D Glowing Sphere */}
              <div className="six-pillars-core absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30">
                <div className="relative w-40 h-40">
                  {/* Outer Glow Rings */}
                  <div className="absolute inset-0 rounded-full border-2 border-cyber-green/30 animate-ping" style={{ animationDuration: '3s' }}></div>
                  <div className="absolute inset-4 rounded-full border-2 border-cyber-blue/40 animate-ping" style={{ animationDuration: '2.5s', animationDelay: '0.5s' }}></div>
                  
                  {/* Core Sphere */}
                  <div className="absolute inset-6 rounded-full bg-gradient-to-br from-cyber-green via-cyber-blue to-cyber-purple p-1">
                    <div className="w-full h-full rounded-full bg-cyber-black flex items-center justify-center relative overflow-hidden">
                      {/* Inner Glow */}
                      <div className="absolute inset-0 bg-gradient-to-br from-cyber-green/20 via-cyber-blue/20 to-transparent animate-energy-flow"></div>
                      
                      {/* Content */}
                      <div className="relative z-10 text-center">
                        <Zap className="w-10 h-10 text-cyber-green mx-auto mb-2 animate-glow-pulse" />
                        <div style={{ fontFamily: 'Orbitron, sans-serif' }} className="text-base font-black text-cyber-green">算权宝</div>
                        <div className="text-[10px] text-cyber-blue">AI中台</div>
                      </div>
                    </div>
                  </div>

                  {/* Energy Pulse Effect */}
                  <div className="absolute -inset-8 bg-gradient-to-r from-cyber-green/20 via-cyber-blue/20 to-cyber-purple/20 rounded-full blur-2xl animate-energy-flow"></div>
                </div>
              </div>

              {/* Six Ecosystem Modules - Radial Layout */}
              <div className="six-pillars-modules relative w-full h-[600px]">
                {[
                  {
                    icon: Leaf,
                    name: '绿色能源',
                    color: 'cyber-green',
                    position: { top: '5%', left: '50%', transform: 'translateX(-50%)' },
                    tags: ['清洁能源', '低碳供给', '碳中和'],
                    angle: -90
                  },
                  {
                    icon: Power,
                    name: '电力调度',
                    color: 'cyber-blue',
                    position: { top: '20%', right: '5%' },
                    tags: ['智能调度', '负载优化', '实时监控'],
                    angle: -30
                  },
                  {
                    icon: Server,
                    name: '算力资源',
                    color: 'cyber-purple',
                    position: { bottom: '20%', right: '5%' },
                    tags: ['AI算力', '弹性扩展', '全球节点'],
                    angle: 30
                  },
                  {
                    icon: Key,
                    name: '算权凭证',
                    color: 'cyber-gold',
                    position: { bottom: '5%', left: '50%', transform: 'translateX(-50%)' },
                    tags: ['资产确权', '链上流通', '权益拆分'],
                    angle: 90
                  },
                  {
                    icon: Brain,
                    name: '模型服务',
                    color: 'cyber-purple',
                    position: { bottom: '20%', left: '5%' },
                    tags: ['AI模型', '训练推理', '模型市场'],
                    angle: 150
                  },
                  {
                    icon: DollarSign,
                    name: '金融服务',
                    color: 'cyber-blue',
                    position: { top: '20%', left: '5%' },
                    tags: ['质押融资', '收益权转让', '智能风控'],
                    angle: 210
                  }
                ].map((module, idx) => (
                  <div
                    key={idx}
                    className="six-pillars-module absolute z-20 animate-float-up"
                    style={{ 
                      ...module.position,
                      animationDelay: `${idx * 0.15}s`
                    }}
                  >
                    {/* Connection Line to Center */}
                    <svg 
                      className="six-pillars-line absolute pointer-events-none" 
                      style={{
                        top: '50%',
                        left: '50%',
                        width: '400px',
                        height: '400px',
                        transform: 'translate(-50%, -50%)',
                        zIndex: -1
                      }}
                    >
                      <line
                        x1="200"
                        y1="200"
                        x2={200 + Math.cos(module.angle * Math.PI / 180) * 200}
                        y2={200 + Math.sin(module.angle * Math.PI / 180) * 200}
                        stroke={`var(--${module.color})`}
                        strokeWidth="2"
                        strokeDasharray="5,5"
                        opacity="0.3"
                      >
                        <animate
                          attributeName="stroke-dashoffset"
                          from="0"
                          to="10"
                          dur="1s"
                          repeatCount="indefinite"
                        />
                      </line>
                      {/* Data Flow Particles */}
                      <circle r="3" fill={`var(--${module.color})`}>
                        <animateMotion
                          dur="3s"
                          repeatCount="indefinite"
                          path={`M 200 200 L ${200 + Math.cos(module.angle * Math.PI / 180) * 200} ${200 + Math.sin(module.angle * Math.PI / 180) * 200}`}
                        />
                      </circle>
                    </svg>

                    {/* Module Card */}
                    <div className={`six-pillars-module-card glass-panel rounded-xl p-4 w-52 hover:border-${module.color}/60 transition-all duration-500 group hover:scale-105`}>
                      {/* Icon Header */}
                      <div className="flex items-center gap-3 mb-3">
                        <div className={`w-12 h-12 rounded-lg bg-gradient-to-br from-${module.color}/20 to-${module.color}/5 border-2 border-${module.color}/40 flex items-center justify-center group-hover:scale-110 transition-transform relative`}>
                          <module.icon className={`w-6 h-6 text-${module.color}`} />
                          <div className={`absolute -inset-1 bg-${module.color}/20 rounded-lg blur-md -z-10`}></div>
                        </div>
                        <div>
                          <div className="font-bold text-foreground text-sm">{module.name}</div>
                          <div className={`text-xs text-${module.color} flex items-center gap-1`}>
                            <Wifi className="w-3 h-3" />
                            <span>在线</span>
                          </div>
                        </div>
                      </div>

                      {/* Capability Tags */}
                      <div className="space-y-1.5">
                        {module.tags.map((tag, tagIdx) => (
                          <div
                            key={tagIdx}
                            className={`flex items-center gap-2 px-2 py-1 rounded bg-${module.color}/10 border border-${module.color}/20`}
                          >
                            <div className={`w-1 h-1 rounded-full bg-${module.color}`}></div>
                            <span className="text-xs text-muted-foreground">{tag}</span>
                          </div>
                        ))}
                      </div>

                      {/* Status Indicator */}
                      <div className="mt-3 pt-3 border-t border-cyber-green/20 flex items-center justify-between">
                        <div className="flex items-center gap-1">
                          <div className={`w-1.5 h-1.5 rounded-full bg-${module.color} animate-pulse`}></div>
                          <span className="text-[10px] text-muted-foreground">实时同步</span>
                        </div>
                        <div className={`text-[10px] text-${module.color}`}>•••</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Tech Frame Overlay */}
              <div className="absolute inset-0 pointer-events-none">
                <svg width="100%" height="100%" className="opacity-20">
                  <rect x="10" y="10" width="calc(100% - 20px)" height="calc(100% - 20px)" fill="none" stroke="url(#frame-gradient)" strokeWidth="1" strokeDasharray="10,5"/>
                  <defs>
                    <linearGradient id="frame-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="var(--cyber-green)" />
                      <stop offset="50%" stopColor="var(--cyber-blue)" />
                      <stop offset="100%" stopColor="var(--cyber-purple)" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <FeaturesSection />

        {/* Use Cases */}
        <UseCasesSection />

        {/* Global & Industry */}
        <GlobalNetworkSection />

        {/* CTA */}
        <CTASection />

        {/* Footer */}
        <FooterSection />
      </div>
    </div>
  );
}
