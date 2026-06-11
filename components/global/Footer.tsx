import { Terminal, GitBranch, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer
      className="py-12"
      style={{ backgroundColor: "#0c1b44", color: "rgba(255,255,255,0.45)" }}
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-8">
          {/* Brand */}
          <div className="flex items-center gap-2">
            <div
              className="w-8 h-8 rounded-md flex items-center justify-center"
              style={{ backgroundColor: "#cc0001" }}
            >
              <Terminal size={16} color="white" strokeWidth={2.5} />
            </div>
            <span
              style={{
                fontFamily: "'Fraunces', serif",
                fontWeight: 700,
                color: "white",
                fontSize: "1.1rem",
              }}
            >
              Mahreen Indonesia
            </span>
          </div>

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
          style={{ borderColor: "rgba(255,255,255,0.1)" }}
        >
          <div>© 2026 Mahreen Indonesia. Semua hak dilindungi undang-undang.</div>
          <div style={{ color: "rgba(255,255,255,0.3)" }}>
            Built with{" "}
            <span style={{ color: "#cc0001" }}>♥</span>
            {" "}by developers, for Indonesia 🇮🇩
          </div>
        </div>
      </div>
    </footer>
  );
}