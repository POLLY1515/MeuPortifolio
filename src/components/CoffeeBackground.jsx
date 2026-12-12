function Cup() {
  return (
    <svg viewBox="0 0 260 210" className="h-full w-full text-amber-800 dark:text-amber-200">
      {/* pires */}
      <ellipse cx="130" cy="188" rx="100" ry="12" fill="currentColor" opacity="0.5" />
      {/* alça */}
      <path d="M200 75 C250 70 250 140 178 142" fill="none" stroke="currentColor" strokeWidth="10" strokeLinecap="round" />
      {/* corpo */}
      <path d="M60 50 L200 50 L175 180 L85 180 Z" fill="currentColor" />
      {/* borda e café */}
      <ellipse cx="130" cy="50" rx="70" ry="14" fill="currentColor" />
      <ellipse cx="130" cy="52" rx="60" ry="10" fill="#4b2e1e" />
      {/* texto */}
      <text x="130" y="125" textAnchor="middle" fontSize="34" fontWeight="800"
            fontFamily="system-ui, sans-serif" fill="#fff">JAVA</text>
    </svg>
  );
}

export default function CoffeeBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 flex items-center justify-center overflow-hidden opacity-20 dark:opacity-25"
    >
      <div className="flex flex-col items-center">
        <div className="coffee-stream" />
        <div className="cup-scene">
          <div className="cup-spin">
            <div className="cup-face"><Cup /></div>
            <div className="cup-face back"><Cup /></div>
          </div>
        </div>
      </div>
    </div>
  );
}