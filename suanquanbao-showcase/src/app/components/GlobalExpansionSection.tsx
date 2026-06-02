import { Building, Zap, Database, Globe } from 'lucide-react';

export function GlobalExpansionSection() {
  return (
    <section className="global-expansion-section min-h-screen flex items-center px-6 py-20 relative">
      {/* Background Effects */}
      <div className="absolute inset-0 z-0 opacity-30">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-cyber-blue/10 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-cyber-green/10 rounded-full blur-[120px]"></div>
      </div>

      <div className="max-w-6xl mx-auto w-full relative z-10">
        {/* Main Title */}
        <div className="text-center mb-16 animate-float-up">
          <h2 style={{ fontFamily: 'Orbitron, sans-serif' }} className="text-3xl md:text-4xl font-bold mb-4">
            <span className="text-cyber-blue">算力出海：</span>
            <span className="text-foreground">中国产业优势赋能全球AI产业</span>
          </h2>
        </div>

        {/* Four Advantage Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* 1. 基建优势 */}
          <div className="glass-panel rounded-2xl p-8 hover:border-cyber-green/50 transition-all duration-500 group animate-float-up" style={{ animationDelay: '0.1s' }}>
            <div className="flex items-start gap-4 mb-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyber-green/20 to-cyber-green/5 border-2 border-cyber-green/40 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                <Building className="w-6 h-6 text-cyber-green" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-cyber-green mb-1">基建优势 · 坚实物理底座</h3>
              </div>
            </div>

            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="text-cyber-green mt-1 flex-shrink-0">●</span>
                <span>拥有全球规模最大、技术领先的数据中心集群，支撑海量AI算力需求。</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-cyber-green mt-1 flex-shrink-0">●</span>
                <span>5G与光纤网络全覆盖，实现算力资源的高效调度与数据高速传输</span>
              </li>
            </ul>
          </div>

          {/* 2. 能源优势 */}
          <div className="glass-panel rounded-2xl p-8 hover:border-cyber-blue/50 transition-all duration-500 group animate-float-up" style={{ animationDelay: '0.2s' }}>
            <div className="flex items-start gap-4 mb-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyber-blue/20 to-cyber-blue/5 border-2 border-cyber-blue/40 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                <Zap className="w-6 h-6 text-cyber-blue" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-cyber-blue mb-1">能源优势 · 稳定零碳成本</h3>
              </div>
            </div>

            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="text-cyber-blue mt-1 flex-shrink-0">●</span>
                <span>核电与绿电为主的多元结构，保障算力中心长期稳定、零碳能源供应。</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-cyber-blue mt-1 flex-shrink-0">●</span>
                <span>具备极具竞争力的能源成本优势，大幅降低全球AI企业的算力运营支出</span>
              </li>
            </ul>
          </div>

          {/* 3. 数据人才 */}
          <div className="glass-panel rounded-2xl p-8 hover:border-cyber-purple/50 transition-all duration-500 group animate-float-up" style={{ animationDelay: '0.3s' }}>
            <div className="flex items-start gap-4 mb-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyber-purple/20 to-cyber-purple/5 border-2 border-cyber-purple/40 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                <Database className="w-6 h-6 text-cyber-purple" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-cyber-purple mb-1">数据人才 · 核心智力引擎</h3>
              </div>
            </div>

            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="text-cyber-purple mt-1 flex-shrink-0">●</span>
                <span>依托庞大数字经济体量，提供丰富多样、高质量的AI模型训练数据。</span>
              </li>
            </ul>
          </div>

          {/* 4. 算权宝 */}
          <div className="glass-panel rounded-2xl p-8 hover:border-cyber-gold/50 transition-all duration-500 group animate-float-up" style={{ animationDelay: '0.4s' }}>
            <div className="flex items-start gap-4 mb-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyber-gold/20 to-cyber-gold/5 border-2 border-cyber-gold/40 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                <Globe className="w-6 h-6 text-cyber-gold" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-cyber-gold mb-1">算权宝 · 全球服务连接器</h3>
              </div>
            </div>

            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="text-cyber-gold mt-1 flex-shrink-0">●</span>
                <span>整合中国算力、能源与数据优势，构建合规、高效的算力服务平台。</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-cyber-gold mt-1 flex-shrink-0">●</span>
                <span>为全球AI企业提供一站式解决方案，架起中国优势与全球需求的合作桥梁</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
