import { ImageWithFallback } from './figma/ImageWithFallback';
import { Users, Building2, TrendingUp, TrendingDown, Shield, Clock, Zap, Check, BarChart3 } from 'lucide-react';

export function UseCasesSection() {
  const useCases = [
    {
      title: '企业 AI 算力采购',
      desc: '大模型训练企业通过平台按需采购算力资源，降低采购成本，提升交付效率',
      image: 'https://images.unsplash.com/photo-1695668548342-c0c1ad479aee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBSSUyMGRhdGElMjBjZW50ZXIlMjBzZXJ2ZXJzJTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3NzYzMTg1NDh8MA&ixlib=rb-4.1.0&q=80&w=1080',
      role: 'AI 企业',
      roleIcon: Users,
      valueTag: '成本优化',
      badges: [
        { label: '成本降低', value: '80%', color: 'cyber-green' },
        { label: '交付周期', value: '< 24h', color: 'cyber-blue' },
        { label: '弹性扩展', value: '10x', color: 'cyber-purple' }
      ],
      miniUI: {
        type: 'resource-list',
        items: [
          { name: 'H100 GPU', status: 'available', qty: '128台' },
          { name: 'A100 GPU', status: 'available', qty: '256台' }
        ]
      }
    },
    {
      title: '算力园区智能管理',
      desc: '数据中心实现算力资源可视化、能源优化、收益最大化，全方位智能运维',
      image: 'https://images.unsplash.com/photo-1656801621983-db8144f8001f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFydCUyMGJ1aWxkaW5nJTIwZW5lcmd5JTIwbWFuYWdlbWVudCUyMGNvbnRyb2x8ZW58MXx8fHwxNzc2MzE4NTUwfDA&ixlib=rb-4.1.0&q=80&w=1080',
      role: '数据中心',
      roleIcon: Building2,
      valueTag: '收益提升',
      badges: [
        { label: '能耗优化', value: '30%', color: 'cyber-green' },
        { label: '收益提升', value: '40%', color: 'cyber-gold' },
        { label: '自动化率', value: '95%', color: 'cyber-blue' }
      ],
      miniUI: {
        type: 'metrics',
        items: [
          { label: 'PUE', value: '1.25', trend: 'down' },
          { label: '利用率', value: '92%', trend: 'up' }
        ]
      }
    },
    {
      title: '算力资产流转交易',
      desc: '算力资产持有方通过平台进行资产租赁、转让、质押融资，实现资产价值最大化',
      image: 'https://images.unsplash.com/photo-1761171720667-b9ac0586c047?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwYXNzZXQlMjB0cmFkaW5nJTIwZmluYW5jZXxlbnwxfHx8fDE3NzYzMTg1NTB8MA&ixlib=rb-4.1.0&q=80&w=1080',
      role: '资产持有方',
      roleIcon: TrendingUp,
      valueTag: '流动性增强',
      badges: [
        { label: 'T+0 结算', value: '即时', color: 'cyber-blue' },
        { label: '链上透明', value: '100%', color: 'cyber-green' },
        { label: '年化收益', value: '12%', color: 'cyber-gold' }
      ],
      miniUI: {
        type: 'transaction',
        items: [
          { type: '租赁', amount: '¥120万', status: 'completed' },
          { type: '质押', amount: '¥500万', status: 'processing' }
        ]
      }
    },
    {
      title: '金融机构风控审批',
      desc: '基于链上数据的智能风控系统，实现算力资产快速评估与审批，保障资金安全',
      image: 'https://images.unsplash.com/photo-1771931322109-180bb1b35bf8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW5hbmNpYWwlMjByaXNrJTIwYW5hbHlzaXMlRTUlQUUlQTElRTYlODklQjklMjBwcm9mZXNzaW9uYWx8ZW58MXx8fHwxNzc2MzE4NTUxfDA&ixlib=rb-4.1.0&q=80&w=1080',
      role: '金融机构',
      roleIcon: Shield,
      valueTag: '风控智能化',
      badges: [
        { label: '审批时效', value: '< 1h', color: 'cyber-blue' },
        { label: '风险评级', value: 'A级', color: 'cyber-green' },
        { label: '不良率', value: '0.3%', color: 'cyber-green' }
      ],
      miniUI: {
        type: 'approval',
        items: [
          { step: '资产评估', status: 'completed' },
          { step: '风险审核', status: 'completed' },
          { step: '额度授信', status: 'processing' }
        ]
      }
    }
  ];

  return (
    <section className="use-cases-section min-h-screen flex items-center px-6 py-20">
      <div className="max-w-6xl mx-auto w-full">
        <div className="text-center mb-16">
          <h2 style={{ fontFamily: 'Orbitron, sans-serif' }} className="text-4xl font-bold mb-4">
            <span className="text-cyber-purple">应用场景</span>
          </h2>
          <p className="text-muted-foreground text-lg">覆盖全产业链的数字化解决方案</p>
        </div>

        <div className="space-y-6">
          {useCases.map((useCase, idx) => (
            <div
              key={idx}
              className="use-case-card glass-panel rounded-2xl overflow-hidden hover:border-cyber-blue/50 transition-all duration-500 group animate-float-up"
              style={{ animationDelay: `${idx * 0.1}s` }}
            >
              <div className="grid grid-cols-5 gap-0">
                {/* Left: Image with Overlay */}
                <div className="use-case-image col-span-2 relative h-72 overflow-hidden">
                  {/* Image with Tech Filter */}
                  <ImageWithFallback
                    src={useCase.image}
                    alt={useCase.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  
                  {/* Tech Filter Overlay - Blue-Green Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-br from-cyber-blue/40 via-cyber-green/20 to-cyber-purple/30 mix-blend-multiply"></div>
                  
                  {/* Dark Gradient Mask */}
                  <div className="absolute inset-0 bg-gradient-to-t from-cyber-black via-cyber-black/60 to-transparent"></div>
                  
                  {/* Role Tag */}
                  <div className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1.5 rounded-full glass-panel border-cyber-green/40">
                    <useCase.roleIcon className="w-4 h-4 text-cyber-green" />
                    <span className="text-xs font-bold text-cyber-green">{useCase.role}</span>
                  </div>

                  {/* Value Tag */}
                  <div className="absolute top-4 right-4 px-3 py-1.5 rounded-full bg-cyber-purple/20 border border-cyber-purple/40 backdrop-blur-sm">
                    <span className="text-xs font-bold text-cyber-purple">{useCase.valueTag}</span>
                  </div>

                  {/* Data Badges - Floating */}
                  <div className="absolute bottom-4 left-4 right-4 flex gap-2">
                    {useCase.badges.map((badge, badgeIdx) => (
                      <div
                        key={badgeIdx}
                        className={`flex-1 glass-panel rounded-lg p-2 border-${badge.color}/40`}
                      >
                        <div className="text-[9px] text-muted-foreground mb-0.5">{badge.label}</div>
                        <div className={`text-sm font-bold text-${badge.color}`}>{badge.value}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right: Content + Mini UI */}
                <div className="use-case-content col-span-3 p-6 flex flex-col">
                  {/* Header */}
                  <div className="mb-4">
                    <h3 className="text-2xl font-bold mb-2 text-foreground">{useCase.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{useCase.desc}</p>
                  </div>

                  {/* Mini UI Layer */}
                  <div className="mt-auto">
                    <div className="glass-panel rounded-xl p-4 border-cyber-blue/30">
                      <div className="flex items-center gap-2 mb-3">
                        <BarChart3 className="w-4 h-4 text-cyber-blue" />
                        <span className="text-xs text-muted-foreground">实时数据</span>
                      </div>

                      {/* Resource List UI */}
                      {useCase.miniUI.type === 'resource-list' && (
                        <div className="space-y-2">
                          {useCase.miniUI.items.map((item, itemIdx) => (
                            <div key={itemIdx} className="flex items-center justify-between p-2 rounded-lg bg-cyber-dark/60 border border-cyber-green/20">
                              <div className="flex items-center gap-2">
                                <div className="w-2 h-2 rounded-full bg-cyber-green animate-pulse"></div>
                                <span className="text-sm text-foreground font-medium">{item.name}</span>
                              </div>
                              <div className="flex items-center gap-3">
                                <span className="text-xs text-cyber-green">{item.status}</span>
                                <span className="text-sm font-bold text-cyber-blue">{item.qty}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Metrics UI */}
                      {useCase.miniUI.type === 'metrics' && (
                        <div className="grid grid-cols-2 gap-3">
                          {useCase.miniUI.items.map((item, itemIdx) => (
                            <div key={itemIdx} className="p-3 rounded-lg bg-cyber-dark/60 border border-cyber-blue/20">
                              <div className="text-xs text-muted-foreground mb-1">{item.label}</div>
                              <div className="flex items-center justify-between">
                                <span className="text-lg font-bold text-cyber-blue">{item.value}</span>
                                {item.trend === 'down' ? (
                                  <TrendingDown className="w-4 h-4 text-cyber-green" />
                                ) : (
                                  <TrendingUp className="w-4 h-4 text-cyber-green" />
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Transaction UI */}
                      {useCase.miniUI.type === 'transaction' && (
                        <div className="space-y-2">
                          {useCase.miniUI.items.map((item, itemIdx) => (
                            <div key={itemIdx} className={`flex items-center justify-between p-2 rounded-lg ${item.status === 'completed' ? 'bg-cyber-green/10 border border-cyber-green/30' : 'bg-cyber-blue/10 border border-cyber-blue/30'}`}>
                              <div className="flex items-center gap-2">
                                {item.status === 'completed' ? (
                                  <Check className="w-4 h-4 text-cyber-green" />
                                ) : (
                                  <Clock className="w-4 h-4 text-cyber-blue animate-pulse" />
                                )}
                                <span className="text-sm text-foreground">{item.type}</span>
                              </div>
                              <span className={`text-sm font-bold ${item.status === 'completed' ? 'text-cyber-green' : 'text-cyber-blue'}`}>
                                {item.amount}
                              </span>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Approval UI */}
                      {useCase.miniUI.type === 'approval' && (
                        <div className="space-y-2">
                          {useCase.miniUI.items.map((item, itemIdx) => (
                            <div key={itemIdx} className="flex items-center gap-3 p-2 rounded-lg bg-cyber-dark/60 border border-cyber-blue/20">
                              {item.status === 'completed' ? (
                                <Check className="w-4 h-4 text-cyber-green" />
                              ) : (
                                <div className="w-4 h-4 border-2 border-cyber-blue rounded-full border-t-transparent animate-spin"></div>
                              )}
                              <span className="text-sm text-foreground">{item.step}</span>
                              <div className="ml-auto">
                                {item.status === 'completed' ? (
                                  <Zap className="w-3 h-3 text-cyber-green" />
                                ) : (
                                  <span className="text-xs text-cyber-blue">处理中</span>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
