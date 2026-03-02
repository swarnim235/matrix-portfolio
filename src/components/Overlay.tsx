'use client';

import { MotionValue, motion, useScroll, useTransform } from 'framer-motion';

interface TimelineItem {
  year: string;
  title: string;
  subtitle: string;
  position: 'left' | 'right';
}

const timelineItems: TimelineItem[] = [
  { year: '2023', title: 'my journey', subtitle: 'BSCSIT student at Niharika College', position: 'left' },
  { year: '2023', title: 'designing using Figma', subtitle: 'UI/UX', position: 'right' },
  { year: '2023', title: 'vibe coding', subtitle: 'Front-end Developer', position: 'left' },
  { year: '2023', title: 'Started exploring AI', subtitle: 'chatGPT, GEMINI', position: 'right' },
  { year: '2024', title: 'Basics', subtitle: 'HTML, CSS, JavaScript', position: 'left' },
  { year: '2024', title: 'into React', subtitle: 'Building UIs', position: 'right' },
  { year: '2024', title: 'BACKEND BASICS', subtitle: 'MySQL, Node.js', position: 'left' },
  { year: '2024', title: 'what next?', subtitle: 'AI, Full-stack development, and more', position: 'right' },
];

const TOTAL_ITEMS = timelineItems.length;

function TimelineItem({ item, index, scrollYProgress }: { item: TimelineItem; index: number; scrollYProgress: MotionValue<number> }) {
  const itemStart = 0.1 + (index / TOTAL_ITEMS) * 0.8;
  const itemEnd = itemStart + 0.15;

  const opacity = useTransform(
    scrollYProgress,
    [0, itemStart - 0.02, itemStart, itemEnd, itemEnd + 0.02, 1],
    [0, 0, 1, 1, 0, 0]
  );

  return (
    <motion.div
      style={{ opacity }}
      className={`absolute inset-0 flex items-center ${item.position === 'left' ? 'justify-start' : 'justify-end'}`}
    >
      <div className={`pointer-events-auto mx-4 md:mx-12 max-w-xs md:max-w-sm ${item.position === 'right' ? 'text-right' : 'text-left'}`}>
        <span className="text-sm font-mono text-green-400">{item.year}</span>
        <h3 className="text-2xl md:text-4xl font-bold tracking-tight text-white mt-1">
          {item.title}
        </h3>
        <p className="mt-2 text-sm md:text-base text-gray-400">
          {item.subtitle}
        </p>
      </div>
    </motion.div>
  );
}

export default function Overlay() {
  const { scrollYProgress } = useScroll({
    offset: ['start start', 'end end'],
  });

  const heroOpacity = useTransform(scrollYProgress, [0, 0.1], [1, 0]);

  return (
    <div className="pointer-events-none fixed inset-0 z-10">
      <motion.div
        style={{ opacity: heroOpacity }}
        className="absolute inset-0 flex flex-col items-center justify-center"
      >
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white">
          Swarnim Bastola.
        </h1>
        <p className="mt-4 text-xl md:text-2xl text-gray-400">
          UI Designer.
        </p>
      </motion.div>

      {timelineItems.map((item, index) => (
        <TimelineItem 
          key={index} 
          item={item} 
          index={index} 
          scrollYProgress={scrollYProgress} 
        />
      ))}
    </div>
  );
}
