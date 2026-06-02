import { Zap, TrendingUp, Shield, Globe, Sparkles, ChevronRight, AlertTriangle, DollarSign, Clock, XCircle, FileWarning, Scale, Link, Repeat, ShieldCheck, Cpu, Target, Star, GitMerge, Lock, Gauge, Layers, Circle } from 'lucide-react';

export function IntroSection() {
  return (
    <section className="intro-section min-h-screen flex items-center px-6 py-20 relative overflow-hidden">
      {/* Enhanced Background Effects */}
      <div className="absolute inset-0 z-0">
        {/* Tech Grid */}
        <div className="absolute inset-0 opacity-5">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="intro-grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(0, 255, 136, 0.3)" strokeWidth="0.5"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#intro-grid)"/>
          </svg>
        </div>

        {/* Glowing Orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyber-green/10 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyber-blue/10 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '1s' }}></div>

        {/* Scan Lines */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyber-green/5 to-transparent h-32 animate-[scan-line_6s_linear_infinite]"></div>
      </div>

      <div className="max-w-6xl mx-auto w-full relative z-10">
        {/* Enhanced Main Title Section with Chapter Feel */}
        <div className="relative mb-20 animate-float-up">
          <div className="text-center relative">
            {/* Decorative Lines */}
            <div className="absolute left-1/2 -translate-x-1/2 top-0 w-px h-12 bg-gradient-to-b from-transparent to-cyber-green/50"></div>

            <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-cyber-green/40 bg-cyber-green/10 backdrop-blur-sm mb-8 relative">
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-cyber-green/20 to-cyber-blue/20 blur-xl"></div>
              <Sparkles className="w-5 h-5 text-cyber-green relative z-10 animate-pulse" />
              <span className="text-cyber-green text-sm font-bold tracking-[0.3em] uppercase relative z-10">项目概述</span>
              <div className="w-2 h-2 rounded-full bg-cyber-green animate-pulse relative z-10"></div>
            </div>

            <h2 style={{ fontFamily: 'Orbitron, sans-serif' }} className="text-5xl md:text-6xl font-black mb-6 relative">
              <span className="bg-gradient-to-r from-cyber-green via-cyber-blue to-cyber-green bg-clip-text text-transparent animate-gradient">
                关于算权宝
              </span>
              {/* Glow Effect */}
              <div className="absolute inset-0 blur-2xl bg-gradient-to-r from-cyber-green/20 via-cyber-blue/20 to-cyber-green/20 -z-10"></div>
            </h2>

            <div className="relative inline-block">
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed px-8 py-4 rounded-2xl border border-cyber-blue/20 bg-cyber-dark/40 backdrop-blur-sm">
                全球合规的 AI 算力资产交易与综合金融服务平台
              </p>
              {/* Corner Decorations */}
              <div className="absolute top-0 left-0 w-3 h-3 border-l-2 border-t-2 border-cyber-green"></div>
              <div className="absolute top-0 right-0 w-3 h-3 border-r-2 border-t-2 border-cyber-blue"></div>
              <div className="absolute bottom-0 left-0 w-3 h-3 border-l-2 border-b-2 border-cyber-blue"></div>
              <div className="absolute bottom-0 right-0 w-3 h-3 border-r-2 border-b-2 border-cyber-green"></div>
            </div>

            {/* Decorative Lines */}
            <div className="absolute left-1/2 -translate-x-1/2 bottom-0 w-px h-8 bg-gradient-to-b from-cyber-green/50 to-transparent"></div>
          </div>
        </div>

        {/* Content Grid */}
        <div className="space-y-8">
          {/* Block 1: 项目背景 - Enhanced as Core Statement Card */}
          <div className="relative group animate-float-up">
            {/* Background Glow */}
            <div className="absolute -inset-1 bg-gradient-to-r from-cyber-green/20 via-cyber-blue/20 to-cyber-green/20 rounded-3xl blur-xl opacity-50 group-hover:opacity-100 transition-opacity"></div>

            <div className="relative glass-panel rounded-3xl p-10 border-2 border-cyber-green/30 hover:border-cyber-green/60 transition-all duration-500 overflow-hidden">
              {/* Corner Accents */}
              <div className="absolute top-0 left-0 w-20 h-20 border-l-2 border-t-2 border-cyber-green opacity-50"></div>
              <div className="absolute bottom-0 right-0 w-20 h-20 border-r-2 border-b-2 border-cyber-green opacity-50"></div>

              <div className="flex items-start gap-6">
                {/* Enhanced Icon */}
                <div className="relative flex-shrink-0">
                  <div className="absolute inset-0 bg-cyber-green/20 rounded-2xl blur-md animate-pulse"></div>
                  <div className="relative w-16 h-16 rounded-2xl bg-gradient-to-br from-cyber-green/30 to-cyber-green/10 border-2 border-cyber-green/50 flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                    <Zap className="w-8 h-8 text-cyber-green" />
                  </div>
                  {/* Connecting Line */}
                  <div className="absolute top-full left-1/2 -translate-x-1/2 w-px h-8 bg-gradient-to-b from-cyber-green/50 to-transparent mt-4"></div>
                </div>

                <div className="flex-1">
                  {/* Enhanced Title */}
                  <div className="mb-6">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="inline-block px-3 py-1 rounded-full text-xs font-bold text-cyber-green bg-cyber-green/10 border border-cyber-green/30 uppercase tracking-wider">Core</span>
                      <h3 className="text-2xl md:text-3xl font-black text-foreground" style={{ fontFamily: 'Orbitron, sans-serif' }}>项目背景</h3>
                    </div>
                    <div className="h-1 w-32 bg-gradient-to-r from-cyber-green via-cyber-blue to-transparent rounded-full"></div>
                  </div>

                  {/* Enhanced Content */}
                  <div className="space-y-5">
                    <div className="relative p-5 rounded-xl bg-cyber-dark/60 border border-cyber-green/20">
                      <div className="absolute top-2 left-2 w-1 h-8 bg-cyber-green rounded-full"></div>
                      <p className="text-base text-muted-foreground leading-relaxed pl-4">
                        随着人工智能技术的快速发展，AI 算力已成为数字经济的核心生产要素。然而，当前算力资源存在分布不均、流转效率低、资产属性不清晰等问题。企业持有大量算力设备却难以盘活，资金方缺乏可信的算力资产标的，市场急需一个能够连接算力供需、实现资产数字化流转、提供综合金融服务的基础设施平台。
                      </p>
                    </div>

                    <div className="relative p-5 rounded-xl bg-gradient-to-br from-cyber-green/10 to-cyber-blue/10 border border-cyber-green/30">
                      <div className="absolute top-2 left-2 w-1 h-8 bg-gradient-to-b from-cyber-green to-cyber-blue rounded-full"></div>
                      <p className="text-base text-muted-foreground leading-relaxed pl-4">
                        <span className="text-cyber-green font-bold text-lg">算权宝</span>应运而生，致力于通过区块链、物联网、人工智能等技术，构建全球合规的算力资产交易与金融服务生态，推动算力资源的高效配置与价值释放。
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Block 2: 平台定位 - Enhanced Four Core Values */}
          <div className="relative group animate-float-up" style={{ animationDelay: '0.1s' }}>
            <div className="glass-panel rounded-3xl p-10 hover:border-cyber-blue/50 transition-all duration-500 border-2 border-cyber-blue/20">
              <div className="flex items-start gap-6">
                {/* Enhanced Icon */}
                <div className="relative flex-shrink-0">
                  <div className="absolute inset-0 bg-cyber-blue/20 rounded-2xl blur-md animate-pulse" style={{ animationDelay: '0.5s' }}></div>
                  <div className="relative w-16 h-16 rounded-2xl bg-gradient-to-br from-cyber-blue/30 to-cyber-blue/10 border-2 border-cyber-blue/50 flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                    <Globe className="w-8 h-8 text-cyber-blue" />
                  </div>
                </div>

                <div className="flex-1">
                  {/* Enhanced Title */}
                  <div className="mb-6">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="inline-block px-3 py-1 rounded-full text-xs font-bold text-cyber-blue bg-cyber-blue/10 border border-cyber-blue/30 uppercase tracking-wider">Platform</span>
                      <h3 className="text-2xl md:text-3xl font-black text-foreground" style={{ fontFamily: 'Orbitron, sans-serif' }}>平台定位</h3>
                    </div>
                    <div className="h-1 w-32 bg-gradient-to-r from-cyber-blue via-cyber-purple to-transparent rounded-full"></div>
                  </div>

                  {/* Platform Statement */}
                  <div className="mb-6 p-5 rounded-xl bg-gradient-to-r from-cyber-blue/10 to-transparent border-l-4 border-cyber-blue">
                    <p className="text-base text-muted-foreground leading-relaxed">
                      算权宝定位为<span className="text-cyber-blue font-bold text-lg mx-1">全球合规的 AI 算力资产交易与综合金融服务平台</span>，聚焦以下核心价值：
                    </p>
                  </div>

                  {/* Enhanced Four Core Values Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                      { icon: Link, num: '01', title: '算力资产数字化', desc: '通过链上确权、可信计量、标准化定价，将算力资源转化为可交易的数字资产', color: 'cyber-green' },
                      { icon: Repeat, num: '02', title: '算权流转与交易', desc: '提供算力资产买卖、租赁、收益权转让等多元化交易服务，提升资源配置效率', color: 'cyber-blue' },
                      { icon: DollarSign, num: '03', title: '金融赋能', desc: '基于算力资产提供质押融资、资产证券化等创新金融产品，盘活存量资产', color: 'cyber-purple' },
                      { icon: ShieldCheck, num: '04', title: '全球化与合规', desc: '构建跨境算力交易网络，严格遵守各地监管要求，保障交易安全与合法性', color: 'cyber-gold' }
                    ].map((item, idx) => (
                      <div key={idx} className="relative group/card">
                        {/* Card Glow */}
                        <div className={`absolute -inset-0.5 bg-gradient-to-r from-${item.color}/20 to-transparent rounded-2xl opacity-0 group-hover/card:opacity-100 transition-opacity blur-sm`}></div>

                        <div className={`relative p-5 rounded-2xl bg-cyber-dark/80 border border-${item.color}/20 hover:border-${item.color}/50 transition-all duration-300 h-full`}>
                          {/* Number Badge */}
                          <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-cyber-dark border border-${item.color}/30 flex items-center justify-center">
                            <span className={`text-xs font-bold text-${item.color}`}>{item.num}</span>
                          </div>

                          <div className="flex items-start gap-3">
                            {/* Icon */}
                            <div className={`w-10 h-10 rounded-lg bg-${item.color}/10 border border-${item.color}/30 flex items-center justify-center flex-shrink-0 group-hover/card:scale-110 transition-transform`}>
                              <item.icon className={`w-5 h-5 text-${item.color}`} />
                            </div>

                            <div className="flex-1">
                              <div className={`text-sm font-bold text-${item.color} mb-2 flex items-center gap-2`}>
                                {item.title}
                                <ChevronRight className={`w-4 h-4 opacity-0 group-hover/card:opacity-100 transition-opacity`} />
                              </div>
                              <div className="text-xs text-muted-foreground leading-relaxed">{item.desc}</div>
                            </div>
                          </div>

                          {/* Bottom Accent Line */}
                          <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-${item.color}/50 to-transparent rounded-b-2xl opacity-0 group-hover/card:opacity-100 transition-opacity`}></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Block 3: AI算力的资源错配与调度 - Enhanced Pain Point Analysis */}
          <div className="relative group animate-float-up" style={{ animationDelay: '0.2s' }}>
            {/* Alert Badge */}
            <div className="absolute -top-3 left-8 z-10 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-500/20 border border-red-500/40 backdrop-blur-sm">
              <AlertTriangle className="w-4 h-4 text-red-400" />
              <span className="text-xs font-bold text-red-400 uppercase tracking-wider">Problem</span>
            </div>

            <div className="glass-panel rounded-3xl p-10 hover:border-red-500/30 transition-all duration-500 border-2 border-red-500/10">
              {/* Diagonal Warning Stripes Background */}
              <div className="absolute inset-0 opacity-5 rounded-3xl overflow-hidden">
                <div className="absolute inset-0" style={{ background: 'repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255, 0, 0, 0.1) 10px, rgba(255, 0, 0, 0.1) 20px)' }}></div>
              </div>

              <div className="relative flex items-start gap-6">
                <div className="flex-shrink-0">
                  <div className="absolute inset-0 bg-red-500/20 rounded-2xl blur-md animate-pulse"></div>
                  <div className="relative w-16 h-16 rounded-2xl bg-gradient-to-br from-red-500/30 to-red-500/10 border-2 border-red-500/50 flex items-center justify-center">
                    <Shield className="w-8 h-8 text-red-400" />
                  </div>
                </div>

                <div className="flex-1">
                  <div className="mb-6">
                    <h3 className="text-2xl md:text-3xl font-black text-foreground mb-2" style={{ fontFamily: 'Orbitron, sans-serif' }}>AI算力的资源错配与调度</h3>
                    <div className="h-1 w-40 bg-gradient-to-r from-red-500/50 via-orange-500/50 to-transparent rounded-full"></div>
                  </div>

                  {/* Pain Points Grid */}
                  <div className="grid grid-cols-1 gap-4">
                    {[
                      {
                        icon: AlertTriangle,
                        num: '01',
                        title: '算力资源错配',
                        desc: '企业无法根据自身业务需求动态、精准地匹配算力资源导致资源浪费或性能瓶颈，无法实现成本与效率的最佳平衡。',
                        color: 'cyber-green'
                      },
                      {
                        icon: DollarSign,
                        num: '02',
                        title: '成本管理复杂',
                        desc: '算力成本构成复杂，涉及电费、硬件折旧、运维等多个方面，企业缺乏有效的工具和平台进行精细化管理和优化。',
                        color: 'cyber-blue'
                      },
                      {
                        icon: Clock,
                        num: '03',
                        title: '调度效率低下',
                        desc: '跨地域、跨供应商的算力调度困难重重，无法实现全局最优资源配置，响应市场变化的速度慢。',
                        color: 'cyber-purple'
                      }
                    ].map((item, idx) => (
                      <div key={idx} className="relative group/pain">
                        <div className={`absolute -inset-0.5 bg-gradient-to-r from-${item.color}/20 to-red-500/20 rounded-xl opacity-0 group-hover/pain:opacity-100 transition-opacity blur-sm`}></div>

                        <div className={`relative p-5 rounded-xl bg-cyber-dark/90 border-l-4 border-${item.color}/50 hover:border-${item.color} transition-all`}>
                          <div className="flex items-start gap-4">
                            {/* Number Badge */}
                            <div className="flex flex-col items-center gap-2">
                              <div className={`w-12 h-12 rounded-xl bg-${item.color}/10 border-2 border-${item.color}/40 flex items-center justify-center group-hover/pain:scale-110 transition-transform`}>
                                <item.icon className={`w-6 h-6 text-${item.color}`} />
                              </div>
                              <span className="text-xs font-bold text-${item.color}/50">{item.num}</span>
                            </div>

                            <div className="flex-1">
                              <div className={`text-lg font-bold text-${item.color} mb-2 flex items-center gap-2`}>
                                {item.title}
                                <div className={`flex-1 h-px bg-gradient-to-r from-${item.color}/30 to-transparent`}></div>
                              </div>
                              <div className="text-sm text-muted-foreground leading-relaxed">{item.desc}</div>
                            </div>

                            <AlertTriangle className={`w-5 h-5 text-red-400 opacity-50 flex-shrink-0`} />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Block 4: 区块链的落地困局 - Enhanced Challenge Cards */}
          <div className="relative group animate-float-up" style={{ animationDelay: '0.3s' }}>
            {/* Warning Badge */}
            <div className="absolute -top-3 left-8 z-10 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-500/20 border border-orange-500/40 backdrop-blur-sm">
              <XCircle className="w-4 h-4 text-orange-400" />
              <span className="text-xs font-bold text-orange-400 uppercase tracking-wider">Challenge</span>
            </div>

            <div className="glass-panel rounded-3xl p-10 hover:border-orange-500/30 transition-all duration-500 border-2 border-orange-500/10">
              {/* Warning Pattern Background */}
              <div className="absolute top-0 right-0 w-64 h-64 opacity-5">
                <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <pattern id="warning-pattern" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
                    <circle cx="10" cy="10" r="1" fill="currentColor" className="text-orange-500"/>
                  </pattern>
                  <rect width="100%" height="100%" fill="url(#warning-pattern)"/>
                </svg>
              </div>

              <div className="relative flex items-start gap-6">
                <div className="flex-shrink-0">
                  <div className="absolute inset-0 bg-orange-500/20 rounded-2xl blur-md animate-pulse" style={{ animationDelay: '0.7s' }}></div>
                  <div className="relative w-16 h-16 rounded-2xl bg-gradient-to-br from-orange-500/30 to-orange-500/10 border-2 border-orange-500/50 flex items-center justify-center">
                    <Shield className="w-8 h-8 text-orange-400" />
                  </div>
                </div>

                <div className="flex-1">
                  <div className="mb-6">
                    <h3 className="text-2xl md:text-3xl font-black text-foreground mb-1" style={{ fontFamily: 'Orbitron, sans-serif' }}>区块链的落地困局</h3>
                    <p className="text-sm text-orange-400 font-semibold">脱离实体、无现金流、合规风险</p>
                    <div className="h-1 w-40 bg-gradient-to-r from-orange-500/50 via-yellow-500/50 to-transparent rounded-full mt-2"></div>
                  </div>

                  {/* Challenge Cards */}
                  <div className="grid grid-cols-1 gap-4">
                    {[
                      {
                        icon: XCircle,
                        num: '01',
                        title: '脱离实体经济',
                        desc: '大量区块链项目聚焦于虚拟资产交易、DeFi、NFT 等纯数字化场景，缺乏与实体经济的深度结合。这导致区块链技术的应用价值受限，难以解决真实世界的商业痛点，也使得监管机构对其实用性产生质疑。',
                        color: 'cyber-green',
                        bgPattern: 'diagonal'
                      },
                      {
                        icon: FileWarning,
                        num: '02',
                        title: '缺乏稳定现金流',
                        desc: '区块链项目多依赖代币发行、投机交易等方式获取收入，缺乏可持续的商业模式与稳定的现金流。这使得项目抗风险能力弱，难以吸引传统金融机构和企业客户的信任与参与。',
                        color: 'cyber-blue',
                        bgPattern: 'dots'
                      },
                      {
                        icon: Scale,
                        num: '03',
                        title: '合规性挑战',
                        desc: '区块链项目在全球范围内面临复杂的法律法规环境，尤其是在数据隐私、反洗钱（AML）、证券合规等方面。许多项目因合规成本高、政策不确定性强而陷入困境，甚至被迫关闭或转型。',
                        color: 'cyber-purple',
                        bgPattern: 'grid'
                      }
                    ].map((item, idx) => (
                      <div key={idx} className="relative group/challenge">
                        <div className={`absolute -inset-0.5 bg-gradient-to-r from-${item.color}/20 to-orange-500/20 rounded-xl opacity-0 group-hover/challenge:opacity-100 transition-opacity blur-sm`}></div>

                        <div className={`relative p-6 rounded-xl bg-cyber-dark/90 border border-${item.color}/30 hover:border-${item.color}/60 transition-all`}>
                          {/* Top Bar with Number */}
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center gap-3">
                              <div className={`w-8 h-8 rounded-lg bg-${item.color}/20 border border-${item.color}/40 flex items-center justify-center`}>
                                <span className={`text-xs font-bold text-${item.color}`}>{item.num}</span>
                              </div>
                              <div className={`h-px flex-1 w-16 bg-gradient-to-r from-${item.color}/50 to-transparent`}></div>
                            </div>
                            <item.icon className={`w-5 h-5 text-${item.color}`} />
                          </div>

                          <div className="flex items-start gap-4">
                            <div className="flex-1">
                              <div className={`text-lg font-bold text-${item.color} mb-3 flex items-center gap-2`}>
                                {item.title}
                                <XCircle className="w-4 h-4 opacity-50" />
                              </div>
                              <div className="text-sm text-muted-foreground leading-relaxed pl-4 border-l-2 border-${item.color}/20">
                                {item.desc}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Block 5: 区块链的破局之路 - Enhanced Solution Module */}
          <div className="relative group animate-float-up" style={{ animationDelay: '0.4s' }}>
            {/* Solution Badge */}
            <div className="absolute -top-3 left-8 z-10 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyber-green/20 border border-cyber-green/40 backdrop-blur-sm">
              <Sparkles className="w-4 h-4 text-cyber-green animate-pulse" />
              <span className="text-xs font-bold text-cyber-green uppercase tracking-wider">Solution</span>
            </div>

            <div className="relative overflow-hidden">
              {/* Animated Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-cyber-green/5 via-cyber-blue/5 to-cyber-purple/5 rounded-3xl"></div>
              <div className="absolute top-0 right-0 w-96 h-96 bg-cyber-green/10 rounded-full blur-[100px] animate-pulse"></div>

              <div className="relative glass-panel rounded-3xl p-10 hover:border-cyber-green/50 transition-all duration-500 border-2 border-cyber-green/20">
                <div className="flex items-start gap-6">
                  <div className="flex-shrink-0">
                    <div className="absolute inset-0 bg-cyber-green/30 rounded-2xl blur-lg animate-pulse" style={{ animationDelay: '1s' }}></div>
                    <div className="relative w-16 h-16 rounded-2xl bg-gradient-to-br from-cyber-green/40 to-cyber-green/10 border-2 border-cyber-green/60 flex items-center justify-center">
                      <Sparkles className="w-8 h-8 text-cyber-green animate-pulse" />
                    </div>
                  </div>

                  <div className="flex-1">
                    <div className="mb-6">
                      <div className="flex items-center gap-3 mb-2">
                        <Star className="w-6 h-6 text-cyber-green" />
                        <h3 className="text-2xl md:text-3xl font-black text-foreground" style={{ fontFamily: 'Orbitron, sans-serif' }}>区块链的破局之路</h3>
                      </div>
                      <p className="text-sm text-cyber-green font-semibold mb-2">与AI算能深度融合</p>
                      <div className="h-1 w-48 bg-gradient-to-r from-cyber-green via-cyber-blue to-cyber-purple rounded-full"></div>
                    </div>

                    {/* Solution Path - Three Stage Flow */}
                    <div className="relative">
                      <div className="space-y-6">
                        {[
                          {
                            icon: XCircle,
                            stage: 'Stage 1',
                            title: '行业困局：旁氏循环的怪圈',
                            desc: '过往项目深陷"攒局、设计模式、拉盘、崩盘"的流程，行业在兴奋与冷却中消沉，大众对行业的印象仅停留在"被收割"。',
                            color: 'red-500',
                            badge: '问题'
                          },
                          {
                            icon: Zap,
                            stage: 'Stage 2',
                            title: '破局关键：技术的深度融合',
                            desc: '区块链行业要想真正实现落地应用并获得市场与政府的认可，必须与AI技术深度结合，这是跳出旧有循环的唯一选择。',
                            color: 'cyber-blue',
                            badge: '方案'
                          },
                          {
                            icon: TrendingUp,
                            stage: 'Stage 3',
                            title: '融合路径：算能与智能调度',
                            desc: '核心在于与AI算能的结合及相互调度。这是一条天花板足够高、能解决实际痛点并获得广泛认可的可行方案。',
                            color: 'cyber-green',
                            badge: '路径'
                          }
                        ].map((item, idx) => (
                          <div key={idx} className="relative group/solution">
                            <div className="relative">
                              <div className={`absolute -inset-0.5 bg-gradient-to-r from-${item.color}/20 to-transparent rounded-xl opacity-0 group-hover/solution:opacity-100 transition-opacity blur-sm`}></div>

                              <div className={`relative p-6 rounded-xl bg-gradient-to-r from-${item.color}/5 to-transparent border-l-4 border-${item.color}/50 hover:border-${item.color} transition-all`}>
                                {/* Header */}
                                <div className="flex items-start justify-between mb-4">
                                  <div className="flex items-center gap-3">
                                    <div className={`w-12 h-12 rounded-xl bg-${item.color}/10 border-2 border-${item.color}/40 flex items-center justify-center group-hover/solution:scale-110 transition-transform`}>
                                      <item.icon className={`w-6 h-6 text-${item.color}`} />
                                    </div>
                                    <div>
                                      <div className={`text-xs font-bold text-${item.color}/70 uppercase tracking-wider mb-1`}>{item.stage}</div>
                                      <span className={`inline-block px-2 py-0.5 rounded text-xs font-bold text-${item.color} bg-${item.color}/10 border border-${item.color}/30`}>{item.badge}</span>
                                    </div>
                                  </div>
                                  <ChevronRight className={`w-5 h-5 text-${item.color} opacity-0 group-hover/solution:opacity-100 group-hover/solution:translate-x-1 transition-all`} />
                                </div>

                                {/* Content */}
                                <div className="pl-16">
                                  <h4 className={`text-lg font-bold text-${item.color} mb-3`}>{item.title}</h4>
                                  <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Block 6: AI算能 - Enhanced Definition Module */}
          <div className="relative group animate-float-up" style={{ animationDelay: '0.5s' }}>
            {/* Concept Badge */}
            <div className="absolute -top-3 left-8 z-10 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyber-blue/20 border border-cyber-blue/40 backdrop-blur-sm">
              <Cpu className="w-4 h-4 text-cyber-blue" />
              <span className="text-xs font-bold text-cyber-blue uppercase tracking-wider">Concept</span>
            </div>

            <div className="relative overflow-hidden">
              {/* Circuit Pattern Background */}
              <div className="absolute inset-0 opacity-5">
                <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                  <pattern id="circuit" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
                    <path d="M 10 10 L 30 10 L 30 30 M 70 10 L 90 10 L 90 30 M 10 70 L 30 70 L 30 90 M 70 70 L 90 70 L 90 90"
                          stroke="currentColor" strokeWidth="0.5" fill="none" className="text-cyber-blue"/>
                    <circle cx="30" cy="30" r="2" fill="currentColor" className="text-cyber-blue"/>
                    <circle cx="90" cy="30" r="2" fill="currentColor" className="text-cyber-blue"/>
                    <circle cx="30" cy="90" r="2" fill="currentColor" className="text-cyber-blue"/>
                    <circle cx="90" cy="90" r="2" fill="currentColor" className="text-cyber-blue"/>
                  </pattern>
                  <rect width="100%" height="100%" fill="url(#circuit)"/>
                </svg>
              </div>

              <div className="relative glass-panel rounded-3xl p-10 hover:border-cyber-blue/50 transition-all duration-500 border-2 border-cyber-blue/20">
                <div className="flex items-start gap-6">
                  <div className="flex-shrink-0">
                    <div className="absolute inset-0 bg-cyber-blue/20 rounded-2xl blur-md animate-pulse" style={{ animationDelay: '1.2s' }}></div>
                    <div className="relative w-16 h-16 rounded-2xl bg-gradient-to-br from-cyber-blue/30 to-cyber-blue/10 border-2 border-cyber-blue/50 flex items-center justify-center">
                      <Cpu className="w-8 h-8 text-cyber-blue" />
                    </div>
                  </div>

                  <div className="flex-1">
                    <div className="mb-6">
                      <div className="flex items-center gap-3 mb-2">
                        <Layers className="w-6 h-6 text-cyber-blue" />
                        <h3 className="text-2xl md:text-3xl font-black text-foreground" style={{ fontFamily: 'Orbitron, sans-serif' }}>AI算能</h3>
                      </div>
                      <p className="text-sm text-cyber-blue font-semibold mb-2">未来数字经济的基石，新时代的房地产</p>
                      <div className="h-1 w-48 bg-gradient-to-r from-cyber-blue via-cyber-purple to-transparent rounded-full"></div>
                    </div>

                    {/* Definition Framework */}
                    <div className="space-y-4">
                      {[
                        {
                          icon: Cpu,
                          label: 'Definition',
                          title: '核心定义',
                          desc: 'AI算能是AI大模型、训练、推理及数据中心所消耗的算力与电力的总和是驱动数字经济发展的核心生产资料。',
                          color: 'cyber-green',
                          accentIcon: Circle
                        },
                        {
                          icon: Target,
                          label: 'Value',
                          title: '战略价值',
                          desc: 'AI算能是新时代的"数字石油"，其储备与调度能力已成为衡量未来企业竞争力与国家科技实力的关键指标。',
                          color: 'cyber-blue',
                          accentIcon: Star
                        },
                        {
                          icon: Star,
                          label: 'Features',
                          title: '关键特点',
                          desc: '具备高能耗属性与刚性需求，且能量化、可定价，正在逐步成为标准化的数字资产。',
                          color: 'cyber-purple',
                          accentIcon: Sparkles
                        }
                      ].map((item, idx) => (
                        <div key={idx} className="relative group/def">
                          <div className={`absolute -inset-0.5 bg-gradient-to-r from-${item.color}/20 to-transparent rounded-xl opacity-0 group-hover/def:opacity-100 transition-opacity blur-sm`}></div>

                          <div className={`relative p-5 rounded-xl bg-cyber-dark/80 border border-${item.color}/30 hover:border-${item.color}/60 transition-all`}>
                            {/* Header with Label */}
                            <div className="flex items-center justify-between mb-3">
                              <div className="flex items-center gap-3">
                                <div className={`w-10 h-10 rounded-lg bg-${item.color}/10 border border-${item.color}/40 flex items-center justify-center group-hover/def:scale-110 transition-transform`}>
                                  <item.icon className={`w-5 h-5 text-${item.color}`} />
                                </div>
                                <div>
                                  <div className={`text-xs font-bold text-${item.color}/70 uppercase tracking-wider mb-0.5`}>{item.label}</div>
                                  <div className={`text-base font-bold text-${item.color} flex items-center gap-2`}>
                                    {item.title}
                                    <div className={`h-px w-8 bg-${item.color}/30`}></div>
                                  </div>
                                </div>
                              </div>
                              <item.accentIcon className={`w-5 h-5 text-${item.color}/50`} />
                            </div>

                            {/* Content */}
                            <div className="pl-13">
                              <p className="text-sm text-muted-foreground leading-relaxed border-l-2 border-${item.color}/20 pl-4">{item.desc}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Block 7: 算链协同 - Enhanced Synergy Diagram */}
          <div className="relative group animate-float-up" style={{ animationDelay: '0.6s' }}>
            {/* Synergy Badge */}
            <div className="absolute -top-3 left-8 z-10 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyber-purple/20 border border-cyber-purple/40 backdrop-blur-sm">
              <GitMerge className="w-4 h-4 text-cyber-purple" />
              <span className="text-xs font-bold text-cyber-purple uppercase tracking-wider">Synergy</span>
            </div>

            <div className="relative overflow-hidden">
              {/* Network Pattern Background */}
              <div className="absolute inset-0 opacity-5">
                <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <pattern id="network" x="0" y="0" width="80" height="80" patternUnits="userSpaceOnUse">
                      <circle cx="40" cy="40" r="2" fill="currentColor" className="text-cyber-purple"/>
                      <line x1="40" y1="40" x2="80" y2="40" stroke="currentColor" strokeWidth="0.5" className="text-cyber-purple" opacity="0.3"/>
                      <line x1="40" y1="40" x2="40" y2="80" stroke="currentColor" strokeWidth="0.5" className="text-cyber-purple" opacity="0.3"/>
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#network)"/>
                </svg>
              </div>

              <div className="relative glass-panel rounded-3xl p-10 hover:border-cyber-purple/50 transition-all duration-500 border-2 border-cyber-purple/20">
                <div className="flex items-start gap-6">
                  <div className="flex-shrink-0">
                    <div className="absolute inset-0 bg-cyber-purple/20 rounded-2xl blur-md animate-pulse" style={{ animationDelay: '1.5s' }}></div>
                    <div className="relative w-16 h-16 rounded-2xl bg-gradient-to-br from-cyber-purple/30 to-cyber-purple/10 border-2 border-cyber-purple/50 flex items-center justify-center">
                      <GitMerge className="w-8 h-8 text-cyber-purple" />
                    </div>
                  </div>

                  <div className="flex-1">
                    <div className="mb-6">
                      <div className="flex items-center gap-3 mb-2">
                        <Repeat className="w-6 h-6 text-cyber-purple" />
                        <h3 className="text-2xl md:text-3xl font-black text-foreground" style={{ fontFamily: 'Orbitron, sans-serif' }}>算链协同</h3>
                      </div>
                      <p className="text-sm text-cyber-purple font-semibold mb-2">连接算力与电力的智能枢纽</p>
                      <div className="h-1 w-48 bg-gradient-to-r from-cyber-purple via-cyber-blue to-cyber-green rounded-full"></div>
                    </div>

                    {/* Core Concept Statement */}
                    <div className="mb-8 p-6 rounded-2xl bg-gradient-to-br from-cyber-purple/10 via-cyber-blue/10 to-cyber-green/10 border border-cyber-purple/30 relative overflow-hidden">
                      {/* Decorative Corner Elements */}
                      <div className="absolute top-0 left-0 w-12 h-12 border-l-2 border-t-2 border-cyber-purple/50 rounded-tl-2xl"></div>
                      <div className="absolute bottom-0 right-0 w-12 h-12 border-r-2 border-b-2 border-cyber-green/50 rounded-br-2xl"></div>

                      <p className="text-base text-muted-foreground leading-relaxed relative z-10">
                        算链协同是AI与区块链两大技术的深度融合与相互赋能。它并非简单的叠加，而是通过双向调度，让AI成为区块链的<span className="inline-flex items-center gap-1 text-cyber-blue font-bold px-2 py-0.5 rounded bg-cyber-blue/20 border border-cyber-blue/40 mx-1">&#39;智能大脑&#39;</span>，同时让区块链成为AI的<span className="inline-flex items-center gap-1 text-cyber-green font-bold px-2 py-0.5 rounded bg-cyber-green/20 border border-cyber-green/40 mx-1">&#39;可信基石&#39;</span>，从而解决各自的瓶颈，释放出指数级的价值。
                      </p>
                    </div>

                    {/* Bidirectional Empowerment Diagram */}
                    <div className="relative">
                      {/* Center Connection Line */}
                      <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-cyber-green via-cyber-purple to-cyber-blue"></div>
                      <div className="hidden md:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-cyber-purple/30 border-2 border-cyber-purple flex items-center justify-center">
                        <GitMerge className="w-3 h-3 text-cyber-purple" />
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {[
                          {
                            icon: Lock,
                            direction: '→',
                            title: '区块链赋能AI：可信与安全',
                            desc: '利用区块链的不可篡改特性，为AI模型、数据和算力提供可信确权与溯源，确保数据来源可靠、模型知识产权受保护，并为多方协同训练提供安全的\'数据可用不可见\'环境。',
                            color: 'cyber-green',
                            from: 'Blockchain',
                            to: 'AI',
                            badge: '安全赋能'
                          },
                          {
                            icon: Gauge,
                            direction: '←',
                            title: 'AI赋能区块链：智能与效率',
                            desc: '利用AI算法优化区块链的共识机制和智能合约，提升交易处理速度和扩展性。同时，AI作为\'调度大脑\'，根据链上实时数据和算力需求，智能匹配最优资源，实现算力市场的高效运转。',
                            color: 'cyber-blue',
                            from: 'AI',
                            to: 'Blockchain',
                            badge: '智能赋能'
                          }
                        ].map((item, idx) => (
                          <div key={idx} className="relative group/sync">
                            <div className={`absolute -inset-0.5 bg-gradient-to-br from-${item.color}/30 to-transparent rounded-2xl opacity-0 group-hover/sync:opacity-100 transition-opacity blur-md`}></div>

                            <div className={`relative p-6 rounded-2xl bg-cyber-dark/90 border-2 border-${item.color}/30 hover:border-${item.color}/60 transition-all h-full`}>
                              {/* Header with Direction */}
                              <div className="flex items-center justify-between mb-4">
                                <div className="flex items-center gap-2">
                                  <span className={`text-xs font-bold text-${item.color}/70 uppercase tracking-wider px-2 py-1 rounded bg-${item.color}/10 border border-${item.color}/30`}>{item.badge}</span>
                                </div>
                                <div className={`text-2xl font-bold text-${item.color}`}>{item.direction}</div>
                              </div>

                              {/* Icon and Title */}
                              <div className="flex items-start gap-4 mb-4">
                                <div className={`w-12 h-12 rounded-xl bg-${item.color}/20 border-2 border-${item.color}/50 flex items-center justify-center group-hover/sync:scale-110 group-hover/sync:rotate-12 transition-all`}>
                                  <item.icon className={`w-6 h-6 text-${item.color}`} />
                                </div>
                                <div className="flex-1">
                                  <h4 className={`text-base font-bold text-${item.color} mb-1`}>{item.title}</h4>
                                  <div className={`h-px bg-gradient-to-r from-${item.color}/50 to-transparent`}></div>
                                </div>
                              </div>

                              {/* Description */}
                              <p className="text-sm text-muted-foreground leading-relaxed pl-4 border-l-2 border-${item.color}/30">{item.desc}</p>

                              {/* From -> To Flow */}
                              <div className="mt-4 flex items-center justify-center gap-2 opacity-70">
                                <span className={`text-xs font-mono text-${item.color}`}>{item.from}</span>
                                <ChevronRight className={`w-4 h-4 text-${item.color}`} />
                                <span className={`text-xs font-mono text-${item.color}`}>{item.to}</span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
