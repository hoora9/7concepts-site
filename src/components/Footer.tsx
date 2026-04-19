export default function Footer() {
  return (
    <footer className="relative py-16 px-6 bg-[var(--c-darker)] border-t border-white/[0.04]">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-1">
            <a href="/" className="flex items-center gap-2.5 font-semibold text-lg tracking-tight text-white mb-4">
              <span className="w-7 h-7 bg-[var(--c-accent)] rounded-md flex items-center justify-center text-[var(--c-dark)] font-bold text-sm">7C</span>
              7Concepts
            </a>
            <p className="text-sm text-[#6B7280] leading-relaxed">Engineered display solutions for global brands. From concept to production.</p>
          </div>
          <div>
            <h4 className="text-xs font-mono tracking-[0.2em] uppercase text-[#6B7280] mb-5">Solutions</h4>
            <ul className="space-y-3 list-none">
              {["POS Displays", "Travel Retail", "Visual Merchandising", "Branded Environments"].map((item) => (
                <li key={item}><a href="#solutions" className="text-sm text-[#9CA3AF] hover:text-white transition-colors duration-300">{item}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-mono tracking-[0.2em] uppercase text-[#6B7280] mb-5">Company</h4>
            <ul className="space-y-3 list-none">
              {["About", "Process", "Industries", "Careers"].map((item) => (
                <li key={item}><a href={`#${item.toLowerCase()}`} className="text-sm text-[#9CA3AF] hover:text-white transition-colors duration-300">{item}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-mono tracking-[0.2em] uppercase text-[#6B7280] mb-5">Contact</h4>
            <ul className="space-y-3 list-none">
              <li className="text-sm text-[#9CA3AF]">info@7concepts.com</li>
              <li className="text-sm text-[#9CA3AF]">Dubai, UAE</li>
              <li className="text-sm text-[#9CA3AF]">+971 4 XXX XXXX</li>
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t border-white/[0.04] flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-[#6B7280]">&copy; {new Date().getFullYear()} 7Concepts. All rights reserved.</p>
          <div className="flex gap-6">
            {["Privacy", "Terms", "Cookies"].map((item) => (
              <a key={item} href="#" className="text-xs text-[#6B7280] hover:text-[#9CA3AF] transition-colors duration-300">{item}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
