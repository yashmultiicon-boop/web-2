interface ScrollingTickerProps {
  items: string[];
  rotate?: string;
  direction?: "left" | "right";
  className?: string;
}

export default function ScrollingTicker({
  items,
  rotate = "-rotate-2",
  direction = "left",
  className = "",
}: ScrollingTickerProps) {
  const allItems = [...items, ...items, ...items, ...items];
  const animClass = direction === "left" ? "ticker-left" : "ticker-right";

  return (
    <div className={`relative w-full overflow-hidden bg-[#c6f135] py-4 ${rotate} ${className}`}>
      <div className={`flex items-center whitespace-nowrap ${animClass}`}>
        {allItems.map((item, index) => (
          <div key={index} className="flex items-center flex-shrink-0">
            <span className="text-black font-display font-black text-xl md:text-2xl uppercase mx-6 tracking-tight">
              {item}
            </span>
            <span className="text-black/30 text-lg mx-2">•</span>
          </div>
        ))}
      </div>
    </div>
  );
}
