import { Shield, TrendingUp, Users } from 'lucide-react';

export function GlobalComplianceSection() {
  return (
    <section className="global-compliance-section min-h-screen flex items-center px-6 py-20 relative">
      {/* Background Effects */}
      <div className="absolute inset-0 z-0 opacity-30">
        <div className="absolute top-1/3 left-1/3 w-96 h-96 bg-cyber-purple/10 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-1/3 right-1/3 w-96 h-96 bg-cyber-gold/10 rounded-full blur-[120px]"></div>
      </div>

      <div className="max-w-6xl mx-auto w-full relative z-10">
        {/* Main Title */}
        <div className="text-center mb-16 animate-float-up">
          <h2 style={{ fontFamily: 'Orbitron, sans-serif' }} className="text-3xl md:text-4xl font-bold mb-4">
            <span className="text-cyber-green">全球合规，</span>
            <span className="text-foreground">无界生长</span>
          </h2>
        </div>

        {/* Three Content Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* 1. 全球政策友好 */}
          <div className="glass-panel rounded-2xl p-8 hover:border-cyber-green/50 transition-all duration-500 group animate-float-up" style={{ animationDelay: '0.1s' }}>
            <div className="flex items-start gap-4 mb-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyber-green/20 to-cyber-green/5 border-2 border-cyber-green/40 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                <Shield className="w-6 h-6 text-cyber-green" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-cyber-green mb-1">全球政策友好</h3>
              </div>
            </div>

            <p className="text-sm text-muted-foreground leading-relaxed">
              聚焦AI算力核心，深度契合全球各国数字经济发展战略，在中美及全球主要市场均无政策限制，为业务的全球化扩张扫清了障碍
            </p>
          </div>

          {/* 2. 万亿级商业天花板 */}
          <div className="glass-panel rounded-2xl p-8 hover:border-cyber-blue/50 transition-all duration-500 group animate-float-up" style={{ animationDelay: '0.2s' }}>
            <div className="flex items-start gap-4 mb-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyber-blue/20 to-cyber-blue/5 border-2 border-cyber-blue/40 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                <TrendingUp className="w-6 h-6 text-cyber-blue" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-cyber-blue mb-1">万亿级商业天花板</h3>
              </div>
            </div>

            <p className="text-sm text-muted-foreground leading-relaxed">
              摆脱传统商业模式的物理束缚，直面数字经济时代的核心生产力，拥有无限扩展的算力资源，项目具备成为万亿级产业巨头的巨大潜力与想象空间
            </p>
          </div>

          {/* 3. 无障碍生态参与 */}
          <div className="glass-panel rounded-2xl p-8 hover:border-cyber-purple/50 transition-all duration-500 group animate-float-up" style={{ animationDelay: '0.3s' }}>
            <div className="flex items-start gap-4 mb-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyber-purple/20 to-cyber-purple/5 border-2 border-cyber-purple/40 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                <Users className="w-6 h-6 text-cyber-purple" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-cyber-purple mb-1">无障碍生态参与</h3>
              </div>
            </div>

            <p className="text-sm text-muted-foreground leading-relaxed">
              清晰的合规路径与广阔前景，将吸引全球投资圈、企业与用户的广泛参与，所有生态贡献者均可在开放无界的环境中，共建生态繁荣并共享增长价值
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
