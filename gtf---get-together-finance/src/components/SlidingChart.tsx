import { motion } from 'framer-motion';

export default function SlidingChart() {
  const items = [
    { symbol: 'NIFTY 50', price: '22,453.20', change: '+1.2%', up: true },
    { symbol: 'BANK NIFTY', price: '47,820.15', change: '+0.8%', up: true },
    { symbol: 'RELIANCE', price: '2,984.50', change: '-0.4%', up: false },
    { symbol: 'HDFC BANK', price: '1,452.30', change: '+1.5%', up: true },
    { symbol: 'TCS', price: '4,120.00', change: '+0.2%', up: true },
    { symbol: 'INFY', price: '1,620.45', change: '-1.1%', up: false },
    { symbol: 'ICICI BANK', price: '1,085.20', change: '+2.1%', up: true },
    { symbol: 'SBIN', price: '760.15', change: '+0.5%', up: true },
  ];

  return (
    <div className="relative w-full h-12 bg-[#001B44] overflow-hidden flex items-center border-b border-white/5">
      <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#001B44] to-transparent z-10" />
      <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#001B44] to-transparent z-10" />
      
      <motion.div 
        className="flex gap-16 px-4 whitespace-nowrap"
        animate={{ x: [0, -1200] }}
        transition={{ 
          duration: 35, 
          repeat: Infinity, 
          ease: "linear" 
        }}
      >
        {[...items, ...items, ...items].map((item, i) => (
          <div key={i} className="flex items-center gap-4">
            <span className="text-zinc-400 font-black text-[10px] tracking-[0.2em]">{item.symbol}</span>
            <span className="text-white font-mono text-xs font-bold">{item.price}</span>
            <div className={`flex items-center gap-1 text-[10px] font-black ${
              item.up ? 'text-emerald-400' : 'text-rose-400'
            }`}>
              {item.up ? '▲' : '▼'} {item.change}
            </div>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
