import { Terminal } from "lucide-react";
import { COLORS, SERIF } from "@/lib/theme";

interface BrandLogoProps {
  color: string;
  fontSize: string;
  fontWeight?: number;
  className?: string;
}

export default function BrandLogo({
  color,
  fontSize,
  fontWeight = 700,
  className,
}: BrandLogoProps) {
  return (
    <div className="flex items-center gap-2">
      <div
        className="w-8 h-8 rounded-md flex items-center justify-center"
        style={{ backgroundColor: COLORS.primary }}
      >
        <Terminal size={16} color="white" strokeWidth={2.5} />
      </div>
      <span className={className} style={{ fontFamily: SERIF, fontWeight, color, fontSize }}>
        Mahreen Indonesia
      </span>
    </div>
  );
}
