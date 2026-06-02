import { BarChart3, Boxes, Wallet, FileCheck, Bell, Cpu, TrendingUp, Activity, Check, ArrowRight } from 'lucide-react';

export function FeaturesSection() {
  return (
    <section className="features-section min-h-screen flex items-center px-6 py-20">
      <div className="max-w-6xl mx-auto w-full">
        <div className="text-center mb-16">
          <h2 style={{ fontFamily: 'Orbitron, sans-serif' }} className="text-4xl font-bold mb-4">
            <span className="text-cyber-blue">功能亮点</span>
          </h2>
          <p className="text-muted-foreground text-lg">一站式算力资产综合服务平台</p>
        </div>

        <div className="space-y-4">
          {/* Hero Feature Card - 算力市场 */}
          <div className="glass-panel rounded-2xl p-6 hover:border-cyber-green/50 transition-all duration-500 group animate-float-up">
            <div className="flex items-start gap-4 mb-4">
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-cyber-green/20 to-cyber-green/5 border-2 border-cyber-green/40 flex items-center justify-center group-hover:scale-110 transition-transform">
                <BarChart3 className="w-8 h-8 text-cyber-green" />
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold mb-2 text-foreground">算力市场</h3>
                <p className="text-muted-foreground">实时交易撮合 · 全球算力资源池</p>
              </div>
              <div className="px-3 py-1 rounded-full bg-cyber-green/10 border border-cyber-green/30">
                <span className="text-xs text-cyber-green font-bold">实时交易</span>
              </div>
            </div>

            {/* Mini UI: Market List + Trend */}
            <div className="grid grid-cols-2 gap-4">
              {/* Resource List */}
              <div className="space-y-2">
                <div className="text-xs text-muted-foreground mb-3 flex items-center gap-2">
                  <TrendingUp className="w-3 h-3" />
                  <span>热门算力资源</span>
                </div>
                {[
                  { name: 'NVIDIA H100', price: '¥12.5/h', trend: '+8%', available: 128 },
                  { name: 'AMD MI300X', price: '¥9.8/h', trend: '+5%', available: 64 },
                  { name: 'NVIDIA A100', price: '¥6.2/h', trend: '-2%', available: 256 }
                ].map((item, i) => (
                  <div key={i} className="p-3 rounded-lg bg-cyber-dark/60 border border-cyber-green/20 hover:border-cyber-green/40 transition-all">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-bold text-foreground">{item.name}</span>
                      <span className={`text-xs px-2 py-0.5 rounded ${item.trend.startsWith('+') ? 'bg-cyber-green/10 text-cyber-green' : 'bg-cyber-red/10 text-cyber-red'}`}>
                        {item.trend}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-cyber-green font-bold">{item.price}</span>
                      <span className="text-muted-foreground">{item.available} 台可用</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* K-Line Chart */}
              <div>
                <div className="text-xs text-muted-foreground mb-3 flex items-center gap-2">
                  <Activity className="w-3 h-3" />
                  <span>H100 价格走势</span>
                </div>
                <div className="p-4 rounded-lg bg-cyber-dark/60 border border-cyber-blue/20 relative overflow-hidden">
                  {/* Grid Background */}
                  <div className="absolute inset-0 opacity-10">
                    <svg width="100%" height="100%">
                      <defs>
                        <pattern id="kline-grid" width="40" height="40" patternUnits="userSpaceOnUse">
                          <path d="M 40 0 L 0 0 0 40" fill="none" stroke="var(--cyber-blue)" strokeWidth="0.5"/>
                        </pattern>
                      </defs>
                      <rect width="100%" height="100%" fill="url(#kline-grid)" />
                    </svg>
                  </div>

                  {/* K-Line Chart */}
                  <div className="relative flex items-end justify-between h-32 gap-1.5 px-2">
                    {[
                      { open: 60, close: 75, high: 80, low: 55, bullish: true },
                      { open: 75, close: 70, high: 78, low: 68, bullish: false },
                      { open: 70, close: 82, high: 85, low: 68, bullish: true },
                      { open: 82, close: 78, high: 84, low: 75, bullish: false },
                      { open: 78, close: 88, high: 92, low: 76, bullish: true },
                      { open: 88, close: 85, high: 90, low: 82, bullish: false },
                      { open: 85, close: 95, high: 98, low: 84, bullish: true },
                      { open: 95, close: 92, high: 96, low: 88, bullish: false },
                      { open: 92, close: 100, high: 102, low: 90, bullish: true }
                    ].map((candle, i) => (
                      <div key={i} className="flex-1 flex flex-col items-center justify-end relative group">
                        {/* High-Low Line (Wick) */}
                        <div 
                          className={`w-0.5 absolute ${candle.bullish ? 'bg-cyber-green' : 'bg-cyber-red'}`}
                          style={{
                            height: `${candle.high - candle.low}%`,
                            bottom: `${candle.low}%`,
                            opacity: 0.6
                          }}
                        ></div>
                        
                        {/* Open-Close Body (Candle) */}
                        <div 
                          className={`w-full rounded-sm transition-all duration-300 ${
                            candle.bullish 
                              ? 'bg-cyber-green border border-cyber-green/60' 
                              : 'bg-cyber-red border border-cyber-red/60'
                          } group-hover:shadow-[0_0_12px_rgba(0,255,136,0.6)]`}
                          style={{
                            height: `${Math.abs(candle.close - candle.open)}%`,
                            marginBottom: `${Math.min(candle.open, candle.close)}%`,
                            minHeight: '2px'
                          }}
                        ></div>

                        {/* Tooltip on hover */}
                        <div className="absolute -top-12 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity z-10 pointer-events-none">
                          <div className="px-2 py-1 rounded bg-cyber-black/90 border border-cyber-green/40 backdrop-blur-sm whitespace-nowrap">
                            <div className={`text-[9px] font-bold ${candle.bullish ? 'text-cyber-green' : 'text-cyber-red'}`}>
                              ¥{(12.5 * (candle.close / 100)).toFixed(1)}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Price Info */}
                  <div className="mt-4 pt-3 border-t border-cyber-blue/20 flex items-center justify-between text-xs">
                    <div>
                      <div className="text-muted-foreground text-[10px]">当前价格</div>
                      <div className="text-cyber-green font-bold">¥12.5/h</div>
                    </div>
                    <div className="text-center">
                      <div className="text-muted-foreground text-[10px]">24h 涨跌</div>
                      <div className="text-cyber-green font-bold">+8.2%</div>
                    </div>
                    <div className="text-right">
                      <div className="text-muted-foreground text-[10px]">成交量</div>
                      <div className="text-cyber-blue font-bold">2.4K</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Medium Cards Row - 资产管理 + 质押融资 */}
          <div className="grid grid-cols-2 gap-4">
            {/* 资产管理 */}
            <div className="glass-panel rounded-xl p-5 hover:border-cyber-blue/50 transition-all duration-500 group animate-float-up" style={{ animationDelay: '0.1s' }}>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-cyber-blue/20 to-cyber-blue/5 border-2 border-cyber-blue/40 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Boxes className="w-6 h-6 text-cyber-blue" />
                </div>
                <div>
                  <h3 className="font-bold text-foreground">资产管理</h3>
                  <p className="text-xs text-muted-foreground">多维度监控</p>
                </div>
              </div>

              {/* Mini UI: Asset Distribution */}
              <div className="space-y-3">
                <div className="text-xs text-muted-foreground mb-2">持仓分布</div>
                {[
                  { name: 'GPU 算力', value: 45, color: 'cyber-blue' },
                  { name: 'CPU 算力', value: 30, color: 'cyber-green' },
                  { name: '存储资源', value: 25, color: 'cyber-purple' }
                ].map((asset, i) => (
                  <div key={i}>
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="text-muted-foreground">{asset.name}</span>
                      <span className={`text-${asset.color} font-bold`}>{asset.value}%</span>
                    </div>
                    <div className="h-2 bg-cyber-dark rounded-full overflow-hidden">
                      <div className={`h-full bg-gradient-to-r from-${asset.color} to-${asset.color}/50`} style={{ width: `${asset.value}%` }}></div>
                    </div>
                  </div>
                ))}
                <div className="mt-4 pt-3 border-t border-cyber-blue/20 flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">总资产价值</span>
                  <span className="text-cyber-blue font-bold">¥3,280万</span>
                </div>
              </div>
            </div>

            {/* 质押融资 */}
            <div className="glass-panel rounded-xl p-5 hover:border-cyber-purple/50 transition-all duration-500 group animate-float-up" style={{ animationDelay: '0.15s' }}>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-cyber-purple/20 to-cyber-purple/5 border-2 border-cyber-purple/40 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Wallet className="w-6 h-6 text-cyber-purple" />
                </div>
                <div>
                  <h3 className="font-bold text-foreground">质押融资</h3>
                  <p className="text-xs text-muted-foreground">灵活金融方案</p>
                </div>
              </div>

              {/* Mini UI: Approval Process */}
              <div className="space-y-3">
                <div className="text-xs text-muted-foreground mb-2">审批流程</div>
                {[
                  { step: '资产评估', status: 'completed', value: '¥650万' },
                  { step: '风险审核', status: 'completed', value: '评级 A' },
                  { step: '额度授信', status: 'processing', value: '处理中' }
                ].map((item, i) => (
                  <div key={i} className={`p-2 rounded-lg ${item.status === 'completed' ? 'bg-cyber-green/10 border border-cyber-green/30' : 'bg-cyber-purple/10 border border-cyber-purple/30'}`}>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        {item.status === 'completed' ? (
                          <Check className="w-3 h-3 text-cyber-green" />
                        ) : (
                          <div className="w-3 h-3 border-2 border-cyber-purple rounded-full border-t-transparent animate-spin"></div>
                        )}
                        <span className="text-xs text-foreground">{item.step}</span>
                      </div>
                      <span className={`text-xs font-bold ${item.status === 'completed' ? 'text-cyber-green' : 'text-cyber-purple'}`}>
                        {item.value}
                      </span>
                    </div>
                  </div>
                ))}
                <div className="mt-3 pt-3 border-t border-cyber-purple/20 flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">预计额度</span>
                  <span className="text-cyber-purple font-bold">¥500万</span>
                </div>
              </div>
            </div>
          </div>

          {/* Small Cards Row - 链上存证 + 智能告警 + 算力调度 */}
          <div className="grid grid-cols-3 gap-4">
            {/* 链上存证 */}
            <div className="glass-panel rounded-xl p-4 hover:border-cyber-gold/50 transition-all duration-500 group animate-float-up" style={{ animationDelay: '0.2s' }}>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyber-gold/20 to-cyber-gold/5 border border-cyber-gold/40 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <FileCheck className="w-5 h-5 text-cyber-gold" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-foreground">链上存证</h3>
                  <p className="text-[10px] text-muted-foreground">不可篡改</p>
                </div>
              </div>

              {/* Mini UI: Hash Records */}
              <div className="space-y-2">
                {[
                  { hash: '0x7a9f...3c2d', status: 'verified', time: '2分钟前' },
                  { hash: '0x8b1e...4f5a', status: 'verified', time: '15分钟前' }
                ].map((record, i) => (
                  <div key={i} className="p-2 rounded bg-cyber-dark/60 border border-cyber-gold/20">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[10px] font-mono text-cyber-gold">{record.hash}</span>
                      <Check className="w-3 h-3 text-cyber-green" />
                    </div>
                    <div className="text-[9px] text-muted-foreground">{record.time}</div>
                  </div>
                ))}
                <div className="pt-2 border-t border-cyber-gold/20 flex items-center justify-between text-[10px]">
                  <span className="text-muted-foreground">总记录</span>
                  <span className="text-cyber-gold font-bold">12,450</span>
                </div>
              </div>
            </div>

            {/* 智能告警 */}
            <div className="glass-panel rounded-xl p-4 hover:border-cyber-red/50 transition-all duration-500 group animate-float-up" style={{ animationDelay: '0.25s' }}>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyber-red/20 to-cyber-red/5 border border-cyber-red/40 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Bell className="w-5 h-5 text-cyber-red" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-foreground">智能告警</h3>
                  <p className="text-[10px] text-muted-foreground">风险预警</p>
                </div>
              </div>

              {/* Mini UI: Risk Levels */}
              <div className="space-y-2">
                {[
                  { level: '低风险', count: 3, color: 'cyber-green' },
                  { level: '中风险', count: 1, color: 'cyber-gold' },
                  { level: '高风险', count: 0, color: 'cyber-red' }
                ].map((risk, i) => (
                  <div key={i} className={`p-2 rounded bg-${risk.color}/10 border border-${risk.color}/30 flex items-center justify-between`}>
                    <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full bg-${risk.color} ${risk.count > 0 ? 'animate-pulse' : ''}`}></div>
                      <span className="text-xs text-foreground">{risk.level}</span>
                    </div>
                    <span className={`text-xs font-bold text-${risk.color}`}>{risk.count}</span>
                  </div>
                ))}
                <div className="pt-2 border-t border-cyber-green/20 text-[10px] text-center text-cyber-green">
                  系统运行正常
                </div>
              </div>
            </div>

            {/* 算力调度 */}
            <div className="glass-panel rounded-xl p-4 hover:border-cyber-green/50 transition-all duration-500 group animate-float-up" style={{ animationDelay: '0.3s' }}>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyber-green/20 to-cyber-green/5 border border-cyber-green/40 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Cpu className="w-5 h-5 text-cyber-green" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-foreground">算力调度</h3>
                  <p className="text-[10px] text-muted-foreground">智能分配</p>
                </div>
              </div>

              {/* Mini UI: Resource Allocation Path */}
              <div className="space-y-2">
                <div className="relative py-3">
                  {/* Allocation Flow */}
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <div className="w-16 px-2 py-1 rounded bg-cyber-green/20 border border-cyber-green/40 text-[10px] text-center text-cyber-green font-bold">
                        Pool
                      </div>
                      <ArrowRight className="w-3 h-3 text-cyber-green" />
                      <div className="flex-1 h-1 bg-gradient-to-r from-cyber-green to-cyber-blue rounded-full animate-energy-flow"></div>
                    </div>
                    <div className="grid grid-cols-3 gap-1">
                      {['节点A', '节点B', '节点C'].map((node, i) => (
                        <div key={i} className="px-1.5 py-1 rounded bg-cyber-blue/20 border border-cyber-blue/30 text-[9px] text-center text-cyber-blue">
                          {node}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="pt-2 border-t border-cyber-green/20 flex items-center justify-between text-[10px]">
                  <span className="text-muted-foreground">调度效率</span>
                  <span className="text-cyber-green font-bold">98.5%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
