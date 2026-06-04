import { Server, Brain, DollarSign, Zap, ChevronRight, Sparkles, Check, X, ArrowRight, GitBranch } from 'lucide-react';

export function EcosystemPlatformSection() {
  return (
    <section className="platform-section min-h-screen flex items-center px-6 pt-20 pb-10 md:pb-12 relative">
      {/* Background Effects */}
      <div className="absolute inset-0 z-0 opacity-30">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyber-green/10 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyber-blue/10 rounded-full blur-[120px]"></div>
      </div>

      <div className="max-w-6xl mx-auto w-full relative z-10">
        {/* Main Title Section */}
        <div className="text-center mb-16 animate-float-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-cyber-blue/40 bg-cyber-blue/10 backdrop-blur-sm mb-6">
            <Sparkles className="w-4 h-4 text-cyber-blue" />
            <span className="text-cyber-blue text-sm font-medium tracking-wider">平台介绍</span>
          </div>
          <h2 style={{ fontFamily: 'Orbitron, sans-serif' }} className="text-3xl md:text-4xl font-bold mb-6 leading-tight">
            <span className="block text-foreground mb-3">
              假设一个聚焦AI算力的新<span className="relative inline-block">
                <span className="text-cyber-green font-black text-4xl md:text-5xl" style={{ textShadow: '0 0 20px rgba(0, 255, 136, 0.8), 0 0 40px rgba(0, 255, 136, 0.4)' }}>KAI</span>
              </span>网
            </span>
            <span className="block text-xl md:text-2xl text-cyber-blue mb-3">
              AI算能 · 算链协同 · 算权宝
            </span>
          </h2>
        </div>

        {/* New Leading Section */}
        <div className="glass-panel rounded-2xl p-8 mb-8 animate-float-up" style={{ animationDelay: '0.05s' }}>
          <div className="text-center mb-6">
            <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
              中国领先的绿算融一体化基础设施服务商
            </h3>
            <div className="text-base md:text-lg text-cyber-blue leading-relaxed mb-1">
              新能源园区 + AI算能 + 算链协同 + 供应链金融
            </div>
            <div className="text-base md:text-lg text-cyber-purple leading-relaxed">
              新一代数字地产开发商 + 数字房东 + 数字链上银行
            </div>
          </div>

          <div className="space-y-4 mb-6">
            <p className="text-sm md:text-base text-muted-foreground leading-relaxed text-center">
              AI算能园区 = 数字时代的"核心房地产"，算权即产权，比传统地产更具金融属性。
            </p>
            <p className="text-sm md:text-base text-muted-foreground leading-relaxed text-center">
              过去20年是土地房地产，未来20年是算力房地产，确定性更高。
            </p>
            <p className="text-sm md:text-base text-muted-foreground leading-relaxed text-center">
              AI算能园区就是数字时代的核心CBD，汇聚数据资产与智能算力。
            </p>
            <p className="text-sm md:text-base text-muted-foreground leading-relaxed text-center">
              算权宝= 数字时代的不动产登记中心 + 链上交易所，实现资产可信流转。
            </p>
          </div>

          <div className="pt-6 border-t border-cyber-green/20">
            <div className="text-center">
              <div className="text-base md:text-lg text-cyber-gold font-semibold leading-relaxed mb-2">
                算链金融：多元盈利模式
              </div>
              <div className="text-sm md:text-base text-cyber-green leading-relaxed">
                算力服务费 + 金融服务费 + 绿电费 + 平台费 + 资产化收益
              </div>
            </div>
          </div>
        </div>

        {/* Content Grid */}
        <div className="space-y-6">
          {/* Block 1: 核心定位 */}
          <div className="glass-panel rounded-2xl p-8 hover:border-cyber-green/50 transition-all duration-500 group animate-float-up">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyber-green/20 to-cyber-green/5 border-2 border-cyber-green/40 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                <Zap className="w-6 h-6 text-cyber-green" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
                  <span>核心定位</span>
                  <div className="h-px flex-1 bg-gradient-to-r from-cyber-green/50 to-transparent"></div>
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  对标数交宝，打造国内合规的AI算能资产交易平台
                </p>
              </div>
            </div>
          </div>

          {/* Block 2-5: 核心功能 */}
          {[
            {
              icon: Server,
              title: '算力标准化',
              desc: '将GPU算力转化为标准化的"算权"单位，实现资产数字化。',
              color: 'cyber-blue',
              delay: '0.1s'
            },
            {
              icon: Zap,
              title: '可信计量',
              desc: '基于英伟达DCGM工具，实现算力使用的实时、精准计量。',
              color: 'cyber-purple',
              delay: '0.2s'
            },
            {
              icon: DollarSign,
              title: '合规交易',
              desc: '提供算权的发行、交易、质押和融资服务，确保合规流通。',
              color: 'cyber-gold',
              delay: '0.3s'
            },
            {
              icon: Brain,
              title: '链上存证',
              desc: '利用区块链技术确保交易和计量数据的不可篡改与可追溯。',
              color: 'cyber-green',
              delay: '0.4s'
            }
          ].map((block, idx) => (
            <div key={idx} className="glass-panel rounded-2xl p-8 hover:border-cyber-green/50 transition-all duration-500 group animate-float-up" style={{ animationDelay: block.delay }}>
              <div className="flex items-start gap-4">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br from-${block.color}/20 to-${block.color}/5 border-2 border-${block.color}/40 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform`}>
                  <block.icon className={`w-6 h-6 text-${block.color}`} />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
                    <span>{block.title}</span>
                    <div className={`h-px flex-1 bg-gradient-to-r from-${block.color}/50 to-transparent`}></div>
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {block.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}

          {/* Comparison Table */}
          <div className="glass-panel rounded-2xl p-8 hover:border-cyber-purple/50 transition-all duration-500 group animate-float-up" style={{ animationDelay: '0.5s' }}>
            <div className="mb-6 text-center">
              <h3 className="text-2xl font-bold text-foreground mb-2">竞品对比</h3>
              <p className="text-sm text-muted-foreground">算权宝 vs 数交宝</p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="border-b border-cyber-green/30">
                    <th className="text-left py-4 px-4 text-foreground font-bold">对比维度</th>
                    <th className="text-center py-4 px-4 text-cyber-green font-bold">算权宝</th>
                    <th className="text-center py-4 px-4 text-cyber-blue font-bold">数交宝</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    {
                      dimension: '定位',
                      suanquanbao: '国内合规的AI算能资产交易与金融服务平台',
                      shuquanbao: '基于区块链的泛能源数字资产交易平台',
                      advantage: 'suanquanbao'
                    },
                    {
                      dimension: '核心模式',
                      suanquanbao: '以AI算力为核心，融合新能源与供应链金融，打造"绿算融一体化"生态',
                      shuquanbao: '以能源数据为基础，发行数字权证·侧重碳资产绿电证书交易',
                      advantage: 'suanquanbao'
                    },
                    {
                      dimension: '核心资产',
                      suanquanbao: 'AI算力（GPU）',
                      shuquanbao: '数据资产',
                      advantage: 'suanquanbao'
                    },
                    {
                      dimension: '标准化方式',
                      suanquanbao: '基于DCGM精准计量',
                      shuquanbao: '数据价值评估',
                      advantage: 'suanquanbao'
                    },
                    {
                      dimension: '市场需求',
                      suanquanbao: 'AI训练/推理刚需',
                      shuquanbao: '数据交易',
                      advantage: 'suanquanbao'
                    },
                    {
                      dimension: '流动性',
                      suanquanbao: '高（算力即时可用）',
                      shuquanbao: '中（需数据验证）',
                      advantage: 'suanquanbao'
                    },
                    {
                      dimension: '合规性',
                      suanquanbao: '区块链存证+合规框架',
                      shuquanbao: '数据隐私保护',
                      advantage: 'both'
                    },
                    {
                      dimension: '应用场景',
                      suanquanbao: 'AI大模型训练、推理',
                      shuquanbao: '数据交易、数据资产化',
                      advantage: 'both'
                    }
                  ].map((row, idx) => (
                    <tr key={idx} className="border-b border-cyber-green/10 hover:bg-cyber-green/5 transition-colors">
                      <td className="py-4 px-4 text-muted-foreground font-medium">{row.dimension}</td>
                      <td className="py-4 px-4 text-center">
                        <div className="flex items-center justify-center gap-2">
                          {row.advantage === 'suanquanbao' && (
                            <Check className="w-5 h-5 text-cyber-green flex-shrink-0" />
                          )}
                          <span className={`text-sm ${row.advantage === 'suanquanbao' ? 'text-cyber-green font-semibold' : 'text-muted-foreground'}`}>
                            {row.suanquanbao}
                          </span>
                        </div>
                      </td>
                      <td className="py-4 px-4 text-center">
                        <div className="flex items-center justify-center gap-2">
                          <span className="text-sm text-muted-foreground">
                            {row.shuquanbao}
                          </span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Summary */}
            <div className="mt-6 p-4 rounded-xl bg-gradient-to-r from-cyber-green/10 to-cyber-blue/10 border border-cyber-green/30">
              <div className="flex items-start gap-3">
                <Sparkles className="w-5 h-5 text-cyber-green flex-shrink-0 mt-0.5" />
                <div>
                  <div className="text-sm font-bold text-cyber-green mb-1">差异化优势</div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    算权宝聚焦AI算力资产化，通过精准计量与标准化，满足AI时代的刚性需求；数交宝专注数据资产交易，两者形成互补生态。
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* KAI Strategic Leap Section */}
          <div className="glass-panel rounded-2xl p-8 hover:border-cyber-blue/50 transition-all duration-500 group animate-float-up" style={{ animationDelay: '0.6s' }}>
            <div className="mb-8 text-center">
              <h3 className="text-2xl font-bold text-foreground mb-2">
                <span className="text-cyber-green">KAI</span>的战略飞跃：从旧基建到新引擎
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* 战略飞跃 */}
              <div className="p-6 rounded-xl bg-gradient-to-r from-cyber-green/10 to-cyber-blue/10 border border-cyber-green/30 hover:border-cyber-green/50 transition-all">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-cyber-green/20 border border-cyber-green/40 flex items-center justify-center flex-shrink-0">
                    <Zap className="w-5 h-5 text-cyber-green" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-lg font-bold text-cyber-green mb-2">战略飞跃：从虚拟到实体</h4>
                  </div>
                </div>
              </div>

              {/* 能力跃迁 */}
              <div className="p-6 rounded-xl bg-gradient-to-r from-cyber-blue/10 to-cyber-purple/10 border border-cyber-blue/30 hover:border-cyber-blue/50 transition-all">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-cyber-blue/20 border border-cyber-blue/40 flex items-center justify-center flex-shrink-0">
                    <ArrowRight className="w-5 h-5 text-cyber-blue" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-lg font-bold text-cyber-blue mb-2">能力跃迁：金融级能力的迁移</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      将成熟的金融交易系统开发与运营经验，迁移并应用于AI算力交易平台。
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Infinite Possibilities Section */}
          <div className="glass-panel rounded-2xl p-8 hover:border-cyber-purple/50 transition-all duration-500 group animate-float-up" style={{ animationDelay: '0.7s' }}>
            <div className="mb-8 text-center">
              <h3 className="text-2xl font-bold text-foreground mb-2">
                算权宝的无限可能：AI+区块链落地的新范式
              </h3>
            </div>

            <div className="space-y-6">
              {/* Phase 1 */}
              <div className="p-6 rounded-xl bg-gradient-to-r from-cyber-green/10 to-transparent border border-cyber-green/30 hover:border-cyber-green/50 transition-all">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-cyber-green/20 border-2 border-cyber-green/40 flex items-center justify-center flex-shrink-0">
                    <span className="text-cyber-green font-bold">1</span>
                  </div>
                  <div className="flex-1">
                    <h4 className="text-lg font-bold text-cyber-green mb-2">Phase 1 (2023) · 技术验证与原型</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      基于KAI框架完成1.0开发，实现算力计量、撮合与基础交易功能。
                    </p>
                  </div>
                </div>
              </div>

              {/* Phase 2 */}
              <div className="p-6 rounded-xl bg-gradient-to-r from-cyber-blue/10 to-transparent border border-cyber-blue/30 hover:border-cyber-blue/50 transition-all">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-cyber-blue/20 border-2 border-cyber-blue/40 flex items-center justify-center flex-shrink-0">
                    <span className="text-cyber-blue font-bold">2</span>
                  </div>
                  <div className="flex-1">
                    <h4 className="text-lg font-bold text-cyber-blue mb-2">Phase 2 (2024) · 产品迭代与生态</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      上线2.0版本，接入首个AI算能园区，与银行深度对接，正式推出。
                    </p>
                  </div>
                </div>
              </div>

              {/* Phase 3 */}
              <div className="p-6 rounded-xl bg-gradient-to-r from-cyber-purple/10 to-transparent border border-cyber-purple/30 hover:border-cyber-purple/50 transition-all">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-cyber-purple/20 border-2 border-cyber-purple/40 flex items-center justify-center flex-shrink-0">
                    <span className="text-cyber-purple font-bold">3</span>
                  </div>
                  <div className="flex-1">
                    <h4 className="text-lg font-bold text-cyber-purple mb-2">Phase 3 (2025) · 平台升级与价值扩张</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      启动3.0开发，致力于打造全国算力网络，并积极探索算能资产证券化(ABS/REITS)等创新路径。这标志着我们的商业模式天花板被彻底拔高，从单一的技术服务迈向万亿级的金融资产领域。
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* From Digital Real Estate to Digital Central Bank */}
            <div className="mt-10">
              <div className="mb-6 text-center">
                <h4 className="text-xl font-bold text-foreground">
                  从"数字地产"到"数字央行"
                </h4>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* 数字地产商 */}
                <div className="p-6 rounded-xl bg-gradient-to-r from-cyber-green/10 to-transparent border border-cyber-green/30 hover:border-cyber-green/50 transition-all">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-cyber-green/20 border border-cyber-green/40 flex items-center justify-center flex-shrink-0 font-bold text-cyber-green">
                      1
                    </div>
                    <div className="flex-1">
                      <h5 className="text-lg font-bold text-cyber-green mb-2">数字地产商</h5>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        建设和运营AI算能园区，出租算力机柜（数字房产），构建算力基础设施底座
                      </p>
                    </div>
                  </div>
                </div>

                {/* 数字能源商 */}
                <div className="p-6 rounded-xl bg-gradient-to-r from-cyber-blue/10 to-transparent border border-cyber-blue/30 hover:border-cyber-blue/50 transition-all">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-cyber-blue/20 border border-cyber-blue/40 flex items-center justify-center flex-shrink-0 font-bold text-cyber-blue">
                      2
                    </div>
                    <div className="flex-1">
                      <h5 className="text-lg font-bold text-cyber-blue mb-2">数字能源商</h5>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        整合核电、绿电资源，提供稳定低价的电力服务，并参与虚拟电厂运营，保障算力动力。
                      </p>
                    </div>
                  </div>
                </div>

                {/* 数字资产商 */}
                <div className="p-6 rounded-xl bg-gradient-to-r from-cyber-purple/10 to-transparent border border-cyber-purple/30 hover:border-cyber-purple/50 transition-all">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-cyber-purple/20 border border-cyber-purple/40 flex items-center justify-center flex-shrink-0 font-bold text-cyber-purple">
                      3
                    </div>
                    <div className="flex-1">
                      <h5 className="text-lg font-bold text-cyber-purple mb-2">数字资产商</h5>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        通过算权宝发行和交易算力权证，实现资产的数字化和流通，激活算力价值。
                      </p>
                    </div>
                  </div>
                </div>

                {/* 数字银行 */}
                <div className="p-6 rounded-xl bg-gradient-to-r from-cyber-gold/10 to-transparent border border-cyber-gold/30 hover:border-cyber-gold/50 transition-all">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-cyber-gold/20 border border-cyber-gold/40 flex items-center justify-center flex-shrink-0 font-bold text-cyber-gold">
                      4
                    </div>
                    <div className="flex-1">
                      <h5 className="text-lg font-bold text-cyber-gold mb-2">数字银行</h5>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        基于可信的算力资产，提供供应链金融服务，如算权质押贷、ABS等，构建数字金融生态
                      </p>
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
