interface EyebrowProps {
  backgroundColor: string;
  color: string;
  children: React.ReactNode;
}

/** Small uppercase pill that labels a section. */
export default function Eyebrow({ backgroundColor, color, children }: EyebrowProps) {
  return (
    <span
      className="inline-block text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-4"
      style={{ backgroundColor, color }}
    >
      {children}
    </span>
  );
}
