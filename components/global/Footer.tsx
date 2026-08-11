import { GitBranch, Mail } from "lucide-react";
import BrandLogo from "@/components/ui/BrandLogo";
import { ALPHA, COLORS } from "@/lib/theme";

export default function Footer() {
  return (
    <footer
      className="py-12"
      style={{ backgroundColor: COLORS.secondary, color: "rgba(255,255,255,0.45)" }}
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-8">
          <BrandLogo color="white" fontSize="1.1rem" />

          {/* Social links */}
          <div className="flex items-center gap-5">
            <a href="#" className="hover:text-white transition-colors" aria-label="GitHub">
              <GitBranch size={20} />
            </a>
            <a href="#" className="hover:text-white transition-colors" aria-label="Email">
              <Mail size={20} />
            </a>
          </div>
        </div>

        <div
          className="border-t pt-6 flex flex-col md:flex-row items-center justify-between gap-3 text-sm"
          style={{ borderColor: ALPHA.white10 }}
        >
          <div>© 2026 Mahreen Indonesia. Semua hak dilindungi undang-undang.</div>
          <div style={{ color: "rgba(255,255,255,0.3)" }}>
            Built with{" "}
            <span style={{ color: COLORS.primary }}>♥</span>
            {" "}by developers, for Indonesia 🇮🇩
          </div>
        </div>
      </div>
    </footer>
  );
}
