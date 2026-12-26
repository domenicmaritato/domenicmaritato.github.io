'use strict';
const USER = 'domenicmaritato';
const root = `https://github.com/${USER}/`;
// Edit this array to change titles, descriptions, project order or technology tags.
// The videos/ folder contains your original recordings and thumbnail frames.
const featured = [
  {
    repo: 'ai-macro',
    title: 'AI Macro',
    category: 'AI & Desktop Automation',
    description: 'A Python desktop application that turns plain English instructions into keyboard and mouse macros using local AI models. Supports image matching, color detection, OCR, AI vision and reusable macros.',
    tags: ['Python', 'Ollama', 'Tkinter', 'PyAutoGUI'],
    video: 'https://github.com/user-attachments/assets/0e0d2f43-84f1-4185-9e0b-f88cedd3dd18',
    demoPage: root + 'ai-macro#demo'
 
  },
  {
    repo: '8bitcpu',
    title: '8-Bit CPU',
    category: 'Computer architecture',
    description: 'Designed a simulated 8-bit processor in Logisim, including an arithmetic logic unit, registers, program counter, instruction decoder and memory. The processor executes instructions and handles branching using a clock-driven circuit.',
    tags: ['Logisim', 'Digital logic', 'Computer architecture'],
    video: 'https://github.com/user-attachments/assets/a0d0dfbf-7c9f-4a32-90b6-ae279b0d49c4',
    localVideo: 'videos/8-bit-cpu.mp4',
    poster: 'videos/8-bit-cpu.jpg',
    demoPage: root + '8bitcpu#demo',
    release: root + '8bitcpu/releases/tag/v1.0'
 
  },
  {
    repo: 'mipsballgame',
    title: 'MIPS Ball Game',
    category: 'Low-level programming',
    description: 'A block-breaking arcade game written in MIPS assembly. It implements paddle input, ball motion, collision handling, level data and graphics through memory-mapped I/O.',
    tags: ['MIPS Assembly', 'MARS', 'Framebuffer graphics'],
    video: 'https://github.com/user-attachments/assets/d21b8807-9207-46cc-9f46-f6ebba76fc6f',
    localVideo: 'videos/mips-ball-game.mp4',
    poster: 'videos/mips-ball-game.jpg',
    demoPage: root + 'mipsballgame#gameplay-demo'
  }
  
];
const projects = [
  {
    repo: 'LZWTool',
    title: 'LZW Compression Tool',
    category: 'Compression algorithms',
    description: 'A Java command-line tool for LZW compression and decompression, using a ternary search trie, variable-width codewords, binary stream I/O and configurable dictionary freeze or reset policies.',
    tags: ['Java', 'LZW', 'Ternary search tries', 'Bit manipulation']
 
  },
  {
    repo: 'PittGuard',
    title: 'PittGuard',
    category: 'Graph algorithms',
    description: 'A Java network-analysis tool that models networks as graphs. Uses breadth-first search to analyze vulnerability paths and Dijkstra’s algorithm to evaluate patch distribution across weighted connections.',
    tags: ['Java', 'BFS', 'Dijkstra', 'Graph theory']
 
  },
  {
    repo: 'Hotspots',
    title: 'Hotspots',
    category: 'Data structures',
    description: 'A Java substring-analysis project using a custom De La Briandais trie to index recurring patterns and measure their frequency and position within a dataset.',
    tags: ['Java', 'DLB tries', 'Maven', 'JUnit']
 
  },
  {
    repo: 'BoggleGame',
    title: 'Boggle Game',
    category: 'Search algorithms',
    description: 'A command-line word game that generates letter boards and discovers valid words through recursive backtracking, dictionary prefix pruning and tile-path validation.',
    tags: ['Java', 'Backtracking', 'DFS']
 
  },
  {
  repo: 'MiniShell',
  title: 'Unix-Style Shell',
  category: 'Systems programming',
  description: 'A Unix-style command-line shell written in C that supports command pipelines, I/O redirection, built-in commands, and child-process management using POSIX system calls.',
  tags: ['C', 'POSIX', 'Process management', 'IPC']
},
  {
    repo: 'sushiapp',
    title: 'SushiApp',
    category: 'Web development',
    description: 'A simple restaurant ordering website with a menu, order submission and a kitchen view. Built to practice connecting frontend pages with Flask routes and storing orders in a database.',
    tags: ['Python', 'Flask', 'SQLite', 'HTML/CSS', 'JavaScript']
  }
];
const earlier = [
  {
    repo: 'Group26',
    title: 'Dog-Friendly Neighborhood Analysis',
    description: 'A team data-analysis project comparing Pittsburgh neighborhoods using dog licensing, parks and water-feature datasets. My notebook focuses on water features.',
    tags: ['Python', 'Jupyter Notebook', 'Team project']
 
  },
];
// These are profile/configuration, a classroom test fork, and this portfolio itself, not standalone projects.
// c-for-noobs has its own spotlight section in index.html, so it is skipped here to avoid a duplicate card.
const excluded = new Set([`${USER}.github.io`, 'testrepo', 'dommomma', 'github-assignment', 'c-for-noobs', USER]);

