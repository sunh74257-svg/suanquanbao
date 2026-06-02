import { FileCheck, Building2, Network } from 'lucide-react';

export function LeapSection() {
  return (
    <section className="leap-section min-h-screen flex items-center px-6 py-20 relative">
      {/* Background Effects */}
      <div className="absolute inset-0 z-0 opacity-30">
        <div className="absolute top-1/3 left-1/3 w-96 h-96 bg-cyber-green/10 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-1/3 right-1/3 w-96 h-96 bg-cyber-blue/10 rounded-full blur-[120px]"></div>
      </div>

      <div className="max-w-6xl mx-auto w-full relative z-10">
        {/* Main Title */}
        <div className="text-center mb-16 animate-float-up">
          <h2 style={{ fontFamily: 'Orbitron, sans-serif' }} className="text-4xl font-bold mb-4">
            <span className="text-cyber-green">跃迁</span>
          </h2>
        </div>

        {/* Three Phase Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Phase 1: 算权宝1.0 */}
          <div className="glass-panel rounded-2xl p-6 hover:border-cyber-green/50 transition-all duration-500 group animate-float-up" style={{ animationDelay: '0.1s' }}>
            <div className="flex items-start gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-cyber-green/20 border border-cyber-green/40 flex items-center justify-center flex-shrink-0">
                <FileCheck className="w-5 h-5 text-cyber-green" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-cyber-green mb-1">算权宝1.0 (0-1年)</h3>
              </div>
            </div>

            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="text-cyber-green mt-1 flex-shrink-0">•</span>
                <span>上线AI算能版KAI算链，实现AI算权的发行与交易功能</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-cyber-green mt-1 flex-shrink-0">•</span>
                <span>接入A级算能中心、C空空数字产业园，实现算权的发行与交易功能</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-cyber-green mt-1 flex-shrink-0">•</span>
                <span>完成版本迭代</span>
              </li>
            </ul>
          </div>

          {/* Phase 2: 算权宝2.0 */}
          <div className="glass-panel rounded-2xl p-6 hover:border-cyber-blue/50 transition-all duration-500 group animate-float-up" style={{ animationDelay: '0.2s' }}>
            <div className="flex items-start gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-cyber-blue/20 border border-cyber-blue/40 flex items-center justify-center flex-shrink-0">
                <Building2 className="w-5 h-5 text-cyber-blue" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-cyber-blue mb-1">算权宝2.0 (1-2年)</h3>
              </div>
            </div>

            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="text-cyber-blue mt-1 flex-shrink-0">•</span>
                <span>打造全国性"绿-电-算-权-模-融"一体化平台</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-cyber-blue mt-1 flex-shrink-0">•</span>
                <span>实现从"土地房地产"到"算力房地产"的时代跨越</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-cyber-blue mt-1 flex-shrink-0">•</span>
                <span>探索算能资产证券化（ABS/REITs）</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-cyber-blue mt-1 flex-shrink-0">•</span>
                <span>紧跟金融创新拓展，赚取服务费及资产化收益</span>
              </li>
            </ul>
          </div>

          {/* Phase 3: 算权宝3.0 */}
          <div className="glass-panel rounded-2xl p-6 hover:border-cyber-purple/50 transition-all duration-500 group animate-float-up" style={{ animationDelay: '0.3s' }}>
            <div className="flex items-start gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-cyber-purple/20 border border-cyber-purple/40 flex items-center justify-center flex-shrink-0">
                <Network className="w-5 h-5 text-cyber-purple" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-cyber-purple mb-1">算权宝3.0 (2-3年)</h3>
              </div>
            </div>

            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="text-cyber-purple mt-1 flex-shrink-0">•</span>
                <span>打造全国级新AI算能交易中心、全国新能源电力网络</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-cyber-purple mt-1 flex-shrink-0">•</span>
                <span>完成算网、融电"三三网融合"和"算网融创"的设计</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-cyber-purple mt-1 flex-shrink-0">•</span>
                <span>完成算权算子产品化（ABS/REITS）</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-cyber-purple mt-1 flex-shrink-0">•</span>
                <span>资产数科平台（ABS/M）</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-cyber-purple mt-1 flex-shrink-0">•</span>
                <span>完成首次AI数字资产证券化，建设智慧资产交易体系</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
