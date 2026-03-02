'use client';

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

interface Project {
  title: string;
  date: string;
  subtext: string;
  url: string;
}

const projects: Project[] = [
  {
    title: 'interactive-robot',
    date: 'Aug 2025',
    subtext: 'An interactive robot built using Arduino, featuring a 3D printed body and a custom PCB.',
    url: 'https://github.com/swarnim235/interactive-robot',
  },
  {
    title: 'lokesewa-app',
    date: 'Jul 2025',
    subtext: 'A web application designed to help users prepare for the Lok Sewa Aayog exams in Nepal.',
    url: 'https://github.com/swarnim235/study-lokesewa-app',
  },
  {
    title: 'Portfolio',
    date: 'Apr 2025',
    subtext: 'A modern, responsive portfolio website built with Next.js and TypeScript.',
    url: 'https://github.com/swarnim235/creative-digital-portfolio',
  },
  {
    title: 'my first portfolio',
    date: 'Jun 2022',
    subtext: 'My very first portfolio website built using vanilla HTML, CSS, and JavaScript.',
    url: 'https://github.com/swarnim235/Portfolio-websites',
  },
];

const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%^&*()_+-=[]{}|;:,.<>?';

function MatrixText({ text, isHovered }: { text: string; isHovered: boolean }) {
  const [displayText, setDisplayText] = useState(text);

  useEffect(() => {
    if (!isHovered) {
      setDisplayText(text);
      return;
    }

    let iteration = 0;
    const interval = setInterval(() => {
      setDisplayText(
        text
          .split('')
          .map((char, index) => {
            if (index < iteration) {
              return text[index];
            }
            return chars[Math.floor(Math.random() * chars.length)];
          })
          .join('')
      );

      if (iteration >= text.length) {
        clearInterval(interval);
      }

      iteration += 1 / 3;
    }, 30);

    return () => clearInterval(interval);
  }, [isHovered, text]);

  return <>{displayText}</>;
}

function TerminalCard({ project, index }: { project: Project; index: number }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group cursor-pointer"
    >
      <a href={project.url} target="_blank" rel="noopener noreferrer">
        <div className="relative overflow-hidden rounded-lg bg-[#0a0a0a] border border-[#1a1a1a]">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSIjMDAwIi8+CjxyZWN0IHdpZHRoPSIxIiBoZWlnaHQ9IjEiIGZpbGw9IiMxYTEiLz4KPC9zdmc+')] opacity-20 pointer-events-none" />
          
          <div className="flex items-center gap-2 bg-[#1a1a1a] px-4 py-2">
            <div className="flex gap-1.5">
              <span className="h-3 w-3 rounded-full bg-red-500" />
              <span className="h-3 w-3 rounded-full bg-yellow-500" />
              <span className="h-3 w-3 rounded-full bg-green-500" />
            </div>
            <span className="ml-2 text-xs text-gray-500 font-mono">
              ~/projects/{project.title}
            </span>
          </div>

          <div className="p-4 font-mono">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-green-400">$</span>
              <span className="text-green-400 text-lg font-bold tracking-wider">
                <MatrixText text={project.title} isHovered={isHovered} />
              </span>
              {isHovered && (
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: [0, 1, 0] }}
                  transition={{ repeat: Infinity, duration: 0.8 }}
                  className="text-green-400"
                >
                  █
                </motion.span>
              )}
            </div>

            <p className="text-gray-400 text-sm mb-3 line-clamp-2">
              {project.subtext}
            </p>

            <div className="flex items-center justify-between text-xs text-gray-600">
              <span>Last modified: {project.date}</span>
              <motion.span
                initial={{ x: 0 }}
                whileHover={{ x: 5 }}
                className="text-green-500"
              >
                ./run.sh →
              </motion.span>
            </div>
          </div>

          {isHovered && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute inset-0 pointer-events-none bg-gradient-to-r from-green-500/5 to-transparent"
            />
          )}
        </div>
      </a>
    </motion.article>
  );
}

export default function Projects() {
  return (
    <section className="relative z-20 bg-[#121212] px-6 py-32">
      <div className="mx-auto max-w-7xl">
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16 text-4xl font-bold text-green-400 md:text-5xl font-mono tracking-wider"
        >
          <span className="text-green-400">$</span> selected_work
        </motion.h2>

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project, index) => (
            <TerminalCard key={index} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
