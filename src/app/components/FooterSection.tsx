export function FooterSection() {
  return (
    <footer className="site-footer relative border-t border-cyber-green/20 bg-gradient-to-b from-cyber-black to-cyber-dark">
      {/* Top Glow Line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyber-green to-transparent opacity-50"></div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="text-center">
          <p className="text-xs text-muted-foreground">
            © 2026 算权宝 Suanquanbao. 保留所有权利。
          </p>
        </div>
      </div>

      {/* Bottom Glow Effect */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyber-blue/50 to-transparent"></div>
    </footer>
  );
}
