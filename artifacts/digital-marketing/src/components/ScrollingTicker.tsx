import { motion } from "framer-motion";

interface ScrollingTickerProps {
  items: string[];
  rotate?: string;
  className?: string;
}

export default function ScrollingTicker({ items, rotate = "-rotate-2", className = "" }: ScrollingTickerProps) {
  // Duplicate items to ensure smooth infinite scrolling
  const allItems = [...items, ...items, ...items, ...items];

  return (
    <div className={`relative w-full overflow-hidden bg-[#c6f135] py-4 ${rotate} ${className}`}>
      <div className="ticker-content">
        <div className="flex items-center whitespace-nowrap">
          {allItems.map((item, index) => (
            <div key={index} className="flex items-center">
              <span className="text-black font-display font-bold text-2xl uppercase mx-6">
                {item}
              </span>
              {index < allItems.length - 1 && (
                <span className="text-black/30 text-xl mx-2">•</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
