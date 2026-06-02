import { Globe, MapPin, Zap, Wind, Sun, Droplet, Leaf, TrendingUp, Users, Network, Cpu, Database, Shield, CheckCircle, TrendingDown, Wifi, Activity, Server, Boxes } from 'lucide-react';

export function GlobalNetworkSection() {
  const regions = [
    { 
      name: '亚太地区', 
      nodes: 15, 
      capacity: '50,000 PH/s', 
      status: 'online',
      position: { top: '40%', left: '75%' },
      color: 'cyber-green'
    },
    { 
      name: '北美地区', 
      nodes: 8, 
      capacity: '35,000 PH/s', 
      status: 'online',
      position: { top: '30%', left: '20%' },
      color: 'cyber-blue'
    },
    { 
      name: '欧洲地区', 
      nodes: 6, 
      capacity: '20,000 PH/s', 
      status: 'online',
      position: { top: '25%', left: '45%' },
      color: 'cyber-purple'
    },
    { 
      name: '中东地区', 
      nodes: 4, 
      capacity: '15,000 PH/s', 
      status: 'preparing',
      position: { top: '45%', left: '52%' },
      color: 'cyber-gold'
    }
  ];

  const energyTypes = [
    { icon: Droplet, name: '水电', percentage: 35, color: 'cyber-blue' },
    { icon: Wind, name: '风电', percentage: 28, color: 'cyber-green' },
    { icon: Sun, name: '光伏', percentage: 25, color: 'cyber-gold' },
    { icon: Leaf, name: '其他清洁能源', percentage: 12, color: 'cyber-purple' }
  ];

  const infrastructureMetrics = [
    { icon: Network, label: '产业协同', value: '200+', desc: '合作伙伴', color: 'cyber-gold' },
    { icon: Shield, label: '标准制定', value: '15项', desc: '行业标准', color: 'cyber-green' },
    { icon: Users, label: '生态共建', value: '50+', desc: '生态企业', color: 'cyber-blue' },
    { icon: Cpu, label: '技术创新', value: '30+', desc: '专利技术', color: 'cyber-purple' }
  ];

  return (
    <section className="global-network-section min-h-screen flex items-center px-6 py-20">
      <div className="max-w-6xl mx-auto w-full">
        <div className="text-center mb-16">
          <h2 style={{ fontFamily: 'Orbitron, sans-serif' }} className="text-4xl font-bold mb-4">
            <span className="bg-gradient-to-r from-cyber-gold to-cyber-green bg-clip-text text-transparent">
              算力出海·全球布局
            </span>
          </h2>
          <p className="text-muted-foreground text-lg">链接全球算力资源，驱动数字经济新基建</p>
        </div>

        <div className="space-y-6">
          {/* Global Network Map */}
          <div className="glass-panel rounded-2xl overflow-hidden group">
            <div className="grid grid-cols-5 gap-0">
              {/* Left: Global Node Monitor Dashboard */}
              <div className="col-span-3 relative h-96 bg-gradient-to-br from-cyber-dark/80 to-cyber-black/90 p-6 flex flex-col">
                {/* Background Circuit Pattern */}
                <div className="absolute inset-0 opacity-10">
                  <svg width="100%" height="100%">
                    <defs>
                      <pattern id="monitor-grid" width="40" height="40" patternUnits="userSpaceOnUse">
                        <circle cx="20" cy="20" r="1" fill="var(--cyber-blue)"/>
                        <path d="M20 0 L20 10 M20 30 L20 40 M0 20 L10 20 M30 20 L40 20" stroke="var(--cyber-blue)" strokeWidth="0.5" opacity="0.3"/>
                      </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#monitor-grid)" />
                  </svg>
                </div>

                <div className="relative z-10 flex flex-col h-full">
                  {/* Header: Global Overview Stats */}
                  <div className="flex items-center justify-between mb-5 pb-4 border-b border-cyber-green/20">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-cyber-green/20 border border-cyber-green/40 flex items-center justify-center">
                        <Globe className="w-5 h-5 text-cyber-green" />
                      </div>
                      <div>
                        <h3 className="text-sm font-bold text-foreground">全球节点监控</h3>
                        <p className="text-xs text-muted-foreground">Real-time Network Status</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-cyber-green animate-pulse"></div>
                      <span className="text-xs text-cyber-green font-bold">LIVE</span>
                    </div>
                  </div>

                  {/* Top Stats Bar */}
                  <div className="grid grid-cols-4 gap-3 mb-5">
                    {[
                      { label: '在线节点', value: '33', unit: '个', color: 'cyber-green', icon: Wifi },
                      { label: '总算力', value: '120K', unit: 'PH/s', color: 'cyber-blue', icon: Cpu },
                      { label: '实时TPS', value: '8.5K', unit: '/s', color: 'cyber-purple', icon: Activity },
                      { label: '平均延迟', value: '12', unit: 'ms', color: 'cyber-gold', icon: Zap }
                    ].map((stat, idx) => (
                      <div key={idx} className={`glass-panel rounded-xl p-3 border-${stat.color}/30 hover:border-${stat.color}/50 transition-all`}>
                        <div className="flex items-center gap-2 mb-1">
                          <stat.icon className={`w-3 h-3 text-${stat.color}`} />
                          <span className="text-[10px] text-muted-foreground">{stat.label}</span>
                        </div>
                        <div className="flex items-baseline gap-1">
                          <span className={`text-xl font-black text-${stat.color}`}>{stat.value}</span>
                          <span className="text-[10px] text-muted-foreground">{stat.unit}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Regional Status Cards - 2x2 Grid */}
                  <div className="grid grid-cols-2 gap-3 mb-4 flex-1">
                    {[
                      { 
                        region: '亚太地区', 
                        code: 'APAC',
                        nodes: 12, 
                        power: '48,000 PH/s',
                        status: 'optimal',
                        uptime: '99.98%',
                        color: 'cyber-green',
                        icon: Server,
                        growth: '+12.5%'
                      },
                      { 
                        region: '北美地区', 
                        code: 'NA',
                        nodes: 8, 
                        power: '32,000 PH/s',
                        status: 'optimal',
                        uptime: '99.95%',
                        color: 'cyber-blue',
                        icon: Database,
                        growth: '+8.2%'
                      },
                      { 
                        region: '欧洲地区', 
                        code: 'EU',
                        nodes: 7, 
                        power: '28,000 PH/s',
                        status: 'optimal',
                        uptime: '99.92%',
                        color: 'cyber-purple',
                        icon: Boxes,
                        growth: '+6.7%'
                      },
                      { 
                        region: '中东地区', 
                        code: 'ME',
                        nodes: 6, 
                        power: '12,000 PH/s',
                        status: 'building',
                        uptime: '85.00%',
                        color: 'cyber-gold',
                        icon: Cpu,
                        growth: 'New'
                      }
                    ].map((region, idx) => (
                      <div key={idx} className={`glass-panel rounded-xl p-3 border-${region.color}/30 hover:border-${region.color}/60 transition-all group/region relative overflow-hidden`}>
                        {/* Hover Glow Effect */}
                        <div className={`absolute inset-0 bg-${region.color}/5 opacity-0 group-hover/region:opacity-100 transition-opacity`}></div>
                        
                        <div className="relative z-10">
                          <div className="flex items-start justify-between mb-2">
                            <div className="flex items-center gap-2">
                              <div className={`w-8 h-8 rounded-lg bg-${region.color}/20 border border-${region.color}/40 flex items-center justify-center`}>
                                <region.icon className={`w-4 h-4 text-${region.color}`} />
                              </div>
                              <div>
                                <div className="text-xs font-bold text-foreground">{region.region}</div>
                                <div className={`text-[10px] text-${region.color} font-mono`}>{region.code}</div>
                              </div>
                            </div>
                            <div className={`px-2 py-0.5 rounded-full ${region.status === 'optimal' ? 'bg-cyber-green/10 border border-cyber-green/30' : 'bg-cyber-gold/10 border border-cyber-gold/30'}`}>
                              <span className={`text-[9px] font-bold ${region.status === 'optimal' ? 'text-cyber-green' : 'text-cyber-gold'}`}>
                                {region.status === 'optimal' ? '运行正常' : '筹备中'}
                              </span>
                            </div>
                          </div>

                          <div className="space-y-1.5 mb-2">
                            <div className="flex items-center justify-between text-[10px]">
                              <span className="text-muted-foreground">节点数</span>
                              <span className={`font-bold text-${region.color}`}>{region.nodes} 个</span>
                            </div>
                            <div className="flex items-center justify-between text-[10px]">
                              <span className="text-muted-foreground">算力</span>
                              <span className="font-bold text-foreground">{region.power}</span>
                            </div>
                          </div>

                          <div className="flex items-center justify-between pt-2 border-t border-cyber-green/10">
                            <div className="flex items-center gap-1">
                              <div className={`w-1.5 h-1.5 rounded-full ${region.status === 'optimal' ? 'bg-cyber-green animate-pulse' : 'bg-cyber-gold'}`}></div>
                              <span className="text-[9px] text-muted-foreground">在线 {region.uptime}</span>
                            </div>
                            <div className={`text-[10px] font-bold text-${region.color}`}>
                              {region.growth}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Bottom: Live Activity Log */}
                  <div className="glass-panel rounded-lg p-3 bg-cyber-dark/50 border-cyber-blue/20">
                    <div className="flex items-center gap-2 mb-2">
                      <Activity className="w-3 h-3 text-cyber-blue" />
                      <span className="text-[10px] text-muted-foreground font-bold">实时活动日志</span>
                    </div>
                    <div className="space-y-1 max-h-16 overflow-hidden">
                      {[
                        { time: '14:23:05', region: 'APAC', event: '新节点上线', color: 'cyber-green' },
                        { time: '14:22:58', region: 'NA', event: '算力分配优化', color: 'cyber-blue' },
                        { time: '14:22:45', region: 'EU', event: '负载均衡调整', color: 'cyber-purple' }
                      ].map((log, idx) => (
                        <div 
                          key={idx} 
                          className="flex items-center gap-2 text-[9px] animate-float-up"
                          style={{ animationDelay: `${idx * 0.1}s` }}
                        >
                          <span className="text-muted-foreground font-mono">{log.time}</span>
                          <span className={`px-1.5 py-0.5 rounded bg-${log.color}/10 border border-${log.color}/30 text-${log.color} font-bold`}>
                            {log.region}
                          </span>
                          <span className="text-muted-foreground">{log.event}</span>
                          <div className={`ml-auto w-1 h-1 rounded-full bg-${log.color} animate-pulse`}></div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Right: Regional Data Cards */}
              <div className="col-span-2 p-6 space-y-3 bg-gradient-to-br from-cyber-dark/40 to-cyber-black/60">
                <div className="flex items-center gap-2 mb-4">
                  <Database className="w-5 h-5 text-cyber-blue" />
                  <h3 className="font-bold text-foreground">区域分布</h3>
                </div>

                {regions.map((region, idx) => (
                  <div 
                    key={idx} 
                    className={`glass-panel rounded-xl p-4 border-${region.color}/30 hover:border-${region.color}/50 transition-all duration-300 group/card`}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <MapPin className={`w-4 h-4 text-${region.color}`} />
                        <span className={`font-bold text-${region.color}`}>{region.name}</span>
                      </div>
                      {region.status === 'online' ? (
                        <CheckCircle className="w-4 h-4 text-cyber-green" />
                      ) : (
                        <div className="w-4 h-4 border-2 border-cyber-gold rounded-full border-t-transparent animate-spin"></div>
                      )}
                    </div>

                    <div className="grid grid-cols-2 gap-3 text-xs">
                      <div className="space-y-1">
                        <div className="text-muted-foreground">节点数</div>
                        <div className={`text-lg font-bold text-${region.color}`}>{region.nodes}+</div>
                      </div>
                      <div className="space-y-1">
                        <div className="text-muted-foreground">算力规模</div>
                        <div className="text-xs font-bold text-cyber-blue">{region.capacity}</div>
                      </div>
                    </div>

                    {/* Resource Status Bar */}
                    <div className="mt-3 pt-3 border-t border-cyber-blue/20">
                      <div className="flex items-center justify-between text-[10px] mb-1">
                        <span className="text-muted-foreground">资源状态</span>
                        <span className={`text-${region.color}`}>
                          {region.status === 'online' ? '92%' : '筹备中'}
                        </span>
                      </div>
                      {region.status === 'online' && (
                        <div className="h-1.5 bg-cyber-dark rounded-full overflow-hidden">
                          <div className={`h-full bg-gradient-to-r from-${region.color} to-${region.color}/50`} style={{ width: '92%' }}></div>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom: Infographic Cards */}
          <div className="grid grid-cols-2 gap-6">
            {/* Left: Green Energy Structure */}
            <div className="glass-panel rounded-2xl p-8 hover:border-cyber-green/50 transition-all duration-500 group relative overflow-hidden">
              {/* Background Tech Lines */}
              <div className="absolute inset-0 opacity-5">
                <svg width="100%" height="100%">
                  <defs>
                    <pattern id="energy-grid" width="40" height="40" patternUnits="userSpaceOnUse">
                      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="var(--cyber-green)" strokeWidth="0.5"/>
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#energy-grid)" />
                </svg>
              </div>

              <div className="relative z-10">
                {/* Header */}
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-cyber-green/20 to-cyber-green/5 border-2 border-cyber-green/40 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Zap className="w-7 h-7 text-cyber-green" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-foreground">绿色能源结构</h3>
                    <p className="text-xs text-muted-foreground">清洁能源驱动 · 低碳可持续</p>
                  </div>
                </div>

                {/* Total Energy Display */}
                <div className="glass-panel rounded-xl p-4 mb-6 bg-gradient-to-br from-cyber-green/10 to-transparent border-cyber-green/30">
                  <div className="flex items-end justify-between">
                    <div>
                      <div className="text-xs text-muted-foreground mb-1">总供电容量</div>
                      <div className="text-3xl font-black text-cyber-green">2,850 MW</div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs text-muted-foreground mb-1">清洁能源占比</div>
                      <div className="text-2xl font-bold text-cyber-blue">94.2%</div>
                    </div>
                  </div>
                  <div className="mt-3 h-2 bg-cyber-dark rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-cyber-green via-cyber-blue to-cyber-green animate-energy-flow" style={{ width: '94.2%' }}></div>
                  </div>
                </div>

                {/* Energy Type Distribution - Enhanced */}
                <div className="space-y-4 mb-6">
                  {[
                    { icon: Droplet, name: '水电站', percentage: 42, capacity: '1,197 MW', color: 'cyber-blue', tag: '稳定基荷' },
                    { icon: Wind, name: '风电场', percentage: 28, capacity: '798 MW', color: 'cyber-green', tag: '清洁供给' },
                    { icon: Sun, name: '光伏电站', percentage: 18, capacity: '513 MW', color: 'cyber-gold', tag: '日间高峰' },
                    { icon: Zap, name: '核电 / 其他', percentage: 6, capacity: '171 MW', color: 'cyber-purple', tag: '补充调峰' }
                  ].map((energy, idx) => (
                    <div key={idx} className="group/energy">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-xl bg-gradient-to-br from-${energy.color}/20 to-${energy.color}/5 border border-${energy.color}/40 flex items-center justify-center group-hover/energy:scale-110 transition-transform`}>
                            <energy.icon className={`w-5 h-5 text-${energy.color}`} />
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-bold text-foreground">{energy.name}</span>
                              <span className={`text-[10px] px-2 py-0.5 rounded-full bg-${energy.color}/10 border border-${energy.color}/30 text-${energy.color}`}>
                                {energy.tag}
                              </span>
                            </div>
                            <div className="text-xs text-muted-foreground">{energy.capacity}</div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className={`text-2xl font-bold text-${energy.color}`}>{energy.percentage}%</div>
                        </div>
                      </div>
                      <div className="h-3 bg-cyber-dark rounded-full overflow-hidden relative">
                        <div 
                          className={`h-full bg-gradient-to-r from-${energy.color} to-${energy.color}/60 transition-all duration-1000 relative`}
                          style={{ width: `${energy.percentage}%` }}
                        >
                          {/* Animated shimmer effect */}
                          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer"></div>
                        </div>
                        {/* Grid marks */}
                        <div className="absolute inset-0 flex items-center">
                          {[25, 50, 75].map((mark) => (
                            <div key={mark} className="absolute h-full w-px bg-cyber-green/20" style={{ left: `${mark}%` }}></div>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Key Advantages - 4 Icon Cards */}
                <div className="grid grid-cols-4 gap-2 pt-4 border-t border-cyber-green/20">
                  {[
                    { icon: Leaf, label: '清洁供给', color: 'cyber-green' },
                    { icon: TrendingUp, label: '成本-40%', color: 'cyber-blue' },
                    { icon: CheckCircle, label: '低碳稳定', color: 'cyber-gold' },
                    { icon: Globe, label: '可持续', color: 'cyber-purple' }
                  ].map((tag, idx) => (
                    <div 
                      key={idx} 
                      className={`flex flex-col items-center gap-2 px-2 py-3 rounded-xl bg-${tag.color}/10 border border-${tag.color}/30 hover:bg-${tag.color}/20 hover:scale-105 transition-all`}
                    >
                      <div className={`w-8 h-8 rounded-lg bg-${tag.color}/20 border border-${tag.color}/40 flex items-center justify-center`}>
                        <tag.icon className={`w-4 h-4 text-${tag.color}`} />
                      </div>
                      <span className={`text-[10px] text-${tag.color} font-bold text-center leading-tight`}>{tag.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Business Transformation Flow */}
            <div className="glass-panel rounded-2xl p-8 hover:border-cyber-blue/50 transition-all duration-500 group relative overflow-hidden">
              {/* Background Circuit Pattern */}
              <div className="absolute inset-0 opacity-5">
                <svg width="100%" height="100%">
                  <defs>
                    <pattern id="circuit" width="60" height="60" patternUnits="userSpaceOnUse">
                      <circle cx="30" cy="30" r="2" fill="var(--cyber-blue)"/>
                      <path d="M30 0 L30 15 M30 45 L30 60 M0 30 L15 30 M45 30 L60 30" stroke="var(--cyber-blue)" strokeWidth="0.5"/>
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#circuit)" />
                </svg>
              </div>

              <div className="relative z-10">
                {/* Header */}
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-cyber-blue/20 to-cyber-blue/5 border-2 border-cyber-blue/40 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <TrendingUp className="w-7 h-7 text-cyber-blue" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-foreground">能源价值转化路径</h3>
                    <p className="text-xs text-muted-foreground">从绿电到融资估值的全链路增值</p>
                  </div>
                </div>

                {/* Flow Chart - Vertical with connecting lines */}
                <div className="relative">
                  {/* Connecting Line Backbone */}
                  <div className="absolute left-8 top-12 bottom-12 w-0.5 bg-gradient-to-b from-cyber-green via-cyber-blue to-cyber-purple"></div>

                  {/* Flow animated particles */}
                  <div className="absolute left-8 top-12 bottom-12 w-0.5 overflow-hidden">
                    <div className="w-full h-2 bg-cyber-green rounded-full animate-flow-down"></div>
                  </div>

                  <div className="space-y-5 relative">
                    {[
                      { 
                        icon: Zap, 
                        title: '绿电接入', 
                        desc: '清洁能源供给', 
                        metric: '2,850 MW',
                        color: 'cyber-green',
                        details: ['水电 42%', '风电 28%', '光伏 18%']
                      },
                      { 
                        icon: Network, 
                        title: '智能调度', 
                        desc: 'AI 动态配置', 
                        metric: '99.95% 可用',
                        color: 'cyber-blue',
                        details: ['负载均衡', '峰谷优化', '故障切换']
                      },
                      { 
                        icon: Cpu, 
                        title: '算力中心', 
                        desc: '高效算力输出', 
                        metric: '120,000 PH/s',
                        color: 'cyber-purple',
                        details: ['AI 训练', '模型推理', '边缘计算']
                      },
                      { 
                        icon: TrendingDown, 
                        title: '成本下降', 
                        desc: '运营成本优化', 
                        metric: '-40% TCO',
                        color: 'cyber-gold',
                        details: ['电费节省', '碳交易收益', '运维效率']
                      },
                      { 
                        icon: TrendingUp, 
                        title: '估值提升', 
                        desc: 'ESG & 资本溢价', 
                        metric: '+35% 溢价',
                        color: 'cyber-green',
                        details: ['绿色金融', '碳资产', 'ESG评级']
                      }
                    ].map((step, idx) => (
                      <div key={idx} className="flex items-start gap-4 relative">
                        {/* Node Icon */}
                        <div className={`relative z-10 w-16 h-16 rounded-2xl bg-gradient-to-br from-${step.color}/30 to-${step.color}/10 border-2 border-${step.color}/50 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform`}>
                          <step.icon className={`w-8 h-8 text-${step.color}`} />
                          {/* Pulse ring */}
                          <div className={`absolute inset-0 rounded-2xl border-2 border-${step.color}/30 animate-ping`} style={{ animationDelay: `${idx * 0.3}s`, animationDuration: '2s' }}></div>
                        </div>

                        {/* Content Card */}
                        <div className={`flex-1 glass-panel rounded-xl p-4 border-${step.color}/30 hover:border-${step.color}/60 transition-all`}>
                          <div className="flex items-start justify-between mb-2">
                            <div>
                              <div className="flex items-center gap-2 mb-1">
                                <span className={`text-sm font-bold text-${step.color}`}>
                                  {String(idx + 1).padStart(2, '0')}
                                </span>
                                <h4 className="font-bold text-foreground">{step.title}</h4>
                              </div>
                              <p className="text-xs text-muted-foreground">{step.desc}</p>
                            </div>
                            <div className={`text-lg font-black text-${step.color}`}>
                              {step.metric}
                            </div>
                          </div>

                          {/* Details tags */}
                          <div className="flex flex-wrap gap-1.5 mt-3">
                            {step.details.map((detail, detailIdx) => (
                              <span 
                                key={detailIdx} 
                                className={`text-[10px] px-2 py-1 rounded-full bg-${step.color}/10 border border-${step.color}/30 text-${step.color}`}
                              >
                                {detail}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Connector arrow (except last) */}
                        {idx < 4 && (
                          <div className={`absolute left-8 top-16 w-0.5 h-5 bg-gradient-to-b from-${step.color} to-transparent`}></div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom Summary */}
                <div className="mt-6 pt-6 border-t border-cyber-blue/20">
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-cyber-green animate-pulse"></div>
                      <span className="text-muted-foreground">绿电优势转化为平台核心竞争力</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-cyber-green font-bold">年度 ROI</span>
                      <span className="text-2xl font-black text-cyber-green">28.5%</span>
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
