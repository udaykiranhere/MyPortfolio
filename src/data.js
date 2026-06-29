import { PROFILE_BASE64 } from './profile_base64.js';

export const PERSONAL_INFO = {
  name: 'KOPPULA UDAY KIRAN',
  title: 'B.Tech Student in Artificial Intelligence & Data Science',
  tagline: 'Motivated B.Tech AI & Data Science student with strong interest in programming, problem solving, and emerging technologies. Seeking an internship to apply Python, Data Structures & Algorithms, and AI fundamentals while contributing to innovative technology solutions.',
  specialization: 'AI & Data Science Student',
  email: 'udaykiran10201@gmail.com',
  phone: '+91 9063766914',
  github: 'https://github.com/udaykiranhere',
  linkedin: 'https://www.linkedin.com/in/k-uday-kiran-a76a61334/',
  twitter: 'https://x.com/udaykiranhere_7',
  profileImage: PROFILE_BASE64,
};

export const ACADEMICS = [
  {
    id: 'veltech',
    type: 'college',
    degree: 'B.Tech in Artificial Intelligence & Data Science',
    institution: 'Vel Tech Rangarajan Dr. Sagunthala R&D Institute',
    location: 'Chennai, India',
    period: '2026 — Present',
    icon: 'GraduationCap'
  }
];

export const HONORS = [
  "2nd Year (4th Semester) | CGPA: 8.8 / 10",
  "Strong foundation in Python & Programming Logic",
  "Quick Learner with Teamwork and Debugging skills"
];

export const PROJECTS = [
  {
    id: 'password-generator',
    title: 'Password Generator',
    category: 'all',
    timeline: 'PYTHON UTILITY',
    institution: 'Independent Project',
    description: "Generates secure random passwords based on user-defined criteria using Python's random module and list manipulation.",
    image: 'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?fit=crop&w=800&h=450&q=80',
    techStack: ['Python', 'Lists', 'Loops', 'Random Module'],
    githubLink: 'https://github.com/udaykiranhere/Password-generator',
    learned: "This project taught me how to handle edge cases in user input and use Python's random module effectively.",
    caseStudy: {
      overview: 'Password Generator is a real-world utility command-line program that creates strong, randomized passwords based on specific user requirements such as length, inclusion of symbols, digits, and letters. It is built to ensure security best practices are followed.',
      role: 'Solo Developer',
      contributions: [
        'Designed modular algorithms to assemble password characters from distinct pools based on user inputs.',
        'Leveraged Python\'s random module for robust secure randomization of characters.',
        'Sanitized user criteria inputs to prevent empty states or logic errors.'
      ],
      results: 'Generates cryptographically random passwords within seconds.',
      impact: 'Learned the importance of cryptographic entropy and secure data manipulation in Python.'
    }
  },
  {
    id: 'caesar-cipher',
    title: 'Caesar Cipher',
    category: 'all',
    timeline: 'CRYPTOGRAPHY',
    institution: 'Independent Project',
    description: "Encodes and decodes messages using the Caesar Cipher algorithm — a classic intro to cryptography.",
    image: 'https://images.unsplash.com/photo-1563206767-5b18f218e8de?fit=crop&w=800&h=450&q=80',
    techStack: ['Python', 'Functions', 'Loops', 'Conditionals'],
    githubLink: 'https://github.com/udaykiranhere/Caesar-Cipher',
    learned: "This project taught me how to work with ASCII values, character shift logic, and design reusable functions in Python.",
    caseStudy: {
      overview: 'An interactive command-line utility implementing the classic Caesar Cipher algorithm. Users can input messages, specify a dynamic shift offset, and choose to either encrypt or decrypt messages in real-time.',
      role: 'Solo Developer',
      contributions: [
        'Implemented modular logic to shift letters while preserving capitalization, spacing, and punctuation.',
        'Engineered index wrap-around algorithms using modulo arithmetic to handle deep shift offsets.'
      ],
      results: 'Flawlessly encrypts and decrypts text streams containing alphabetical and special characters.',
      impact: 'Solidified functional programming principles and mathematical index transformations.'
    }
  },
  {
    id: 'hangman-game',
    title: 'Hangman Game',
    category: 'all',
    timeline: 'INTERACTIVE GAME',
    institution: 'Independent Project',
    description: "A fully playable command-line Hangman game with random word selection, lives tracking, and ASCII art.",
    image: 'https://images.unsplash.com/photo-1612287230202-1bf1d85d1bdf?fit=crop&w=800&h=450&q=80',
    techStack: ['Python', 'While Loop', 'Random Module', 'Conditionals'],
    githubLink: 'https://github.com/udaykiranhere/Hangman-game',
    learned: "This project taught me how to structure an interactive game loop and track state changes dynamically in memory.",
    caseStudy: {
      overview: 'A robust and entertaining CLI Hangman game with randomized dictionary selection, lives-tracking system, correct/incorrect guess logs, and dynamically updating ASCII art stages.',
      role: 'Solo Developer',
      contributions: [
        'Built full command-line game loops with interactive guess evaluation and duplicate input warnings.',
        'Integrated a stateful drawing list that renders matching ASCII art representing current life count.'
      ],
      results: 'Provides an engaging, bug-free CLI game session with seamless state updates.',
      impact: 'Pioneered complex boolean states management and user-experience design in text environments.'
    }
  },
  {
    id: 'rock-paper-scissors',
    title: 'Rock Paper Scissors',
    category: 'all',
    timeline: 'GAME THEORY',
    institution: 'Independent Project',
    description: "Classic RPC game against the computer with randomized CPU choice and win/loss logic.",
    image: 'https://images.unsplash.com/photo-1605899435973-ca2d1a8861cf?fit=crop&w=800&h=450&q=80',
    techStack: ['Python', 'Random Module', 'Lists', 'Conditionals'],
    githubLink: 'https://github.com/udaykiranhere/Rock-Paper-scissor',
    learned: "This project taught me how to evaluate multi-condition boolean logic and simulate basic computerized opponents using randomized choice systems.",
    caseStudy: {
      overview: 'An implementation of Rock Paper Scissors against a randomized artificial player. Tracks game score across multiple rounds and validates proper game state transitions.',
      role: 'Solo Developer',
      contributions: [
        'Coded clean multi-branch conditional statements evaluating game winning combinations.',
        'Leveraged array-based choices mapped against computer random outputs for fast decisions.'
      ],
      results: 'Maintains accurate score history during active game iterations with clear user notifications.',
      impact: 'Enhanced capability to write concise, non-redundant comparison operators and control flows.'
    }
  },
  {
    id: 'tip-calculator',
    title: 'Tip Calculator',
    category: 'all',
    timeline: 'MATH UTILITY',
    institution: 'Independent Project',
    description: "Splits restaurant bills and calculates tips per person based on user input.",
    image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?fit=crop&w=800&h=450&q=80',
    techStack: ['Python', 'User Input', 'Math Operations'],
    githubLink: 'https://github.com/udaykiranhere/Tip-Calculator',
    learned: "This project taught me how to parse string inputs into floating-point numbers and format numeric outcomes with exact decimal precision in Python.",
    caseStudy: {
      overview: 'A simple financial calculator that splits a master dinner bill and tips proportionally among a customized group of dining participants, formatting outputs securely.',
      role: 'Solo Developer',
      contributions: [
        'Setup responsive input collection handling bill amount, tip percentage, and count of paying individuals.',
        'Implemented exact division logic and floating formatting parameters preserving dollar/cent formats.'
      ],
      results: 'Calculates correct bill shares accurately, eliminating roundoff calculation discrepancies.',
      impact: 'Acquired hands-on experience in mathematical formula mapping and robust float sanitization.'
    }
  }
];

export const PROFICIENCIES = [
  {
    category: 'Programming Languages',
    skills: ['Python', 'JavaScript']
  },
  {
    category: 'Learning & Specialization',
    skills: ['Data Structures & Algorithms', 'Prompt Engineering', 'Frontend Developer']
  },
  {
    category: 'Core Skills',
    skills: ['Problem Solving', 'Logical Thinking', 'Debugging', 'Teamwork']
  }
];

export const CERTIFICATIONS = [
  {
    id: 'aws-genai',
    title: 'AWS Academy Graduate - Generative AI Foundations',
    issuer: 'AWS Academy',
    date: 'Issued Sep 10, 2025',
    credentialId: '90a52e63-bda1-4a0f-b442-15ad83be7fc5',
    image: 'https://images.unsplash.com/photo-1677442136019-21780efad99a?fit=crop&w=400&h=300&q=80',
    colorTheme: 'amazon'
  },
  {
    id: 'infosys-python',
    title: 'Python Concurrent Programming: Introduction to Concurrent Programming',
    issuer: 'Infosys Springboard',
    date: 'Issued Oct 18, 2025',
    credentialId: 'Completed Oct 18, 2025',
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?fit=crop&w=400&h=300&q=80',
    colorTheme: 'infosys'
  }
];
