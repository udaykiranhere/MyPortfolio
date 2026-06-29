import { PERSONAL_INFO } from '../data.js';

/**
 * Triggers an offline-first download of the curriculum vitae (CV).
 * Generates a fully self-contained HTML file containing all of Koppula Uday Kiran's academic records,
 * internship experience, and technical skills. 
 * The file has a pre-styled modern layout with native print styles integrated, allowing the user
 * to print or save directly as a clean PDF by simply clicking "Print to PDF" or using Ctrl+P / Cmd+P.
 */
export function triggerCVDownload() {
  const btn = document.getElementById('cv-download-btn-header');
  const originalHtml = btn ? btn.innerHTML : '';
  
  // Transition button to loading status for smooth UX feedback
  if (btn) {
    btn.disabled = true;
    btn.innerHTML = `
      <svg class="animate-spin -ml-1 mr-2 h-4 w-4 text-white inline-block" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
      </svg>
      Downloading HTML...
    `;
  }

  // Set timeout to make transition smooth and professional
  setTimeout(() => {
    // Self-contained single-file HTML bundle template
    const htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Koppula Uday Kiran - CV</title>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@500;700&display=swap" rel="stylesheet">
  <style>
    :root {
      --primary: #005bbf;
      --slate-900: #0f172a;
      --slate-700: #334155;
      --slate-500: #64748b;
      --slate-100: #f1f5f9;
      --slate-200: #e2e8f0;
    }
    
    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    body {
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      color: var(--slate-900);
      line-height: 1.5;
      background-color: #f8fafc;
      padding: 40px 20px;
    }

    .cv-card {
      max-width: 800px;
      margin: 0 auto;
      background: #ffffff;
      padding: 40px;
      border-radius: 16px;
      box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1);
      border: 1px solid var(--slate-200);
    }

    .text-center {
      text-align: center;
    }

    .header {
      border-bottom: 2px solid var(--slate-200);
      padding-bottom: 20px;
      margin-bottom: 24px;
    }

    h1 {
      font-size: 28px;
      font-weight: 800;
      letter-spacing: -0.025em;
      text-transform: uppercase;
      color: var(--slate-900);
      margin-bottom: 10px;
    }

    .contact-grid {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 12px;
      font-size: 13px;
      font-weight: 500;
      color: var(--slate-700);
    }

    .contact-link {
      color: var(--slate-700);
      text-decoration: none;
      transition: color 0.2s;
    }

    .contact-link:hover {
      color: var(--primary);
    }

    .divider {
      color: var(--slate-500);
    }

    .section {
      margin-bottom: 24px;
    }

    .section-title {
      font-size: 14px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: var(--primary);
      border-bottom: 2px solid var(--primary);
      padding-bottom: 4px;
      margin-bottom: 12px;
    }

    .objective-text {
      font-size: 13.5px;
      color: var(--slate-700);
      text-align: justify;
      line-height: 1.6;
    }

    .grid-2col {
      display: grid;
      grid-template-columns: 1fr;
      gap: 20px;
    }

    @media (min-width: 640px) {
      .grid-2col {
        grid-template-columns: 1fr 1fr;
      }
    }

    .edu-item h3 {
      font-size: 14px;
      font-weight: 700;
      color: var(--slate-900);
      margin-bottom: 4px;
    }

    .edu-item p {
      font-size: 13px;
      color: var(--slate-700);
      font-weight: 500;
    }

    .cgpa-badge {
      font-family: 'JetBrains Mono', monospace;
      font-size: 11px;
      color: var(--primary);
      background: #eff6ff;
      border: 1px dashed #bfdbfe;
      padding: 3px 6px;
      border-radius: 4px;
      display: inline-block;
      margin-top: 6px;
      font-weight: 700;
    }

    .skills-list p {
      font-size: 13px;
      color: var(--slate-700);
      margin-bottom: 6px;
    }

    .skill-type {
      font-weight: 700;
      color: var(--primary);
    }

    .project-item {
      margin-bottom: 12px;
      font-size: 13.5px;
      line-height: 1.5;
    }

    .project-name {
      font-weight: 700;
      color: var(--slate-900);
    }

    .project-desc {
      color: var(--slate-700);
    }

    .strengths-text {
      font-size: 13px;
      color: var(--slate-700);
      line-height: 1.5;
    }

    .personal-details p {
      font-size: 13px;
      color: var(--slate-700);
      margin-bottom: 4px;
    }

    .personal-label {
      font-weight: 600;
      color: var(--primary);
    }

    .declaration {
      text-align: center;
      font-size: 11px;
      color: var(--slate-500);
      font-style: italic;
      margin-top: 36px;
      padding-top: 16px;
      border-top: 1px solid var(--slate-200);
      font-weight: 500;
    }

    .print-banner {
      max-width: 800px;
      margin: 0 auto 20px auto;
      background: #eff6ff;
      border: 1px solid #bfdbfe;
      padding: 12px 16px;
      border-radius: 8px;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .print-banner p {
      font-size: 13px;
      color: #1e40af;
      font-weight: 500;
    }

    .print-btn {
      background: var(--primary);
      color: white;
      border: none;
      padding: 6px 12px;
      border-radius: 6px;
      font-size: 12px;
      font-weight: 600;
      cursor: pointer;
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }

    @media print {
      body {
        background: #ffffff;
        padding: 0;
      }
      .cv-card {
        box-shadow: none;
        border: none;
        padding: 0;
      }
      .print-banner {
        display: none !important;
      }
    }
  </style>
</head>
<body>

  <div class="print-banner">
    <p>💡 Tip: You can easily print or save this CV as a PDF by pressing Ctrl+P (Cmd+P on Mac).</p>
    <button class="print-btn" onclick="window.print()">Print to PDF</button>
  </div>

  <div class="cv-card">
    <!-- HEADER -->
    <div class="header text-center">
      <h1>${PERSONAL_INFO.name}</h1>
      <div class="contact-grid">
        <span>📍 Chennai, India</span>
        <span class="divider">•</span>
        <span class="contact-link" style="cursor: pointer;" onclick="window.location.href = 'mailto:${PERSONAL_INFO.email}';">✉ ${PERSONAL_INFO.email}</span>
        <span class="divider">•</span>
        <a href="tel:${PERSONAL_INFO.phone}" class="contact-link">📞 ${PERSONAL_INFO.phone}</a>
        <span class="divider">•</span>
        <a href="${PERSONAL_INFO.github}" class="contact-link" target="_blank">💻 Github: udaykiranhere</a>
      </div>
    </div>

    <!-- OBJECTIVE -->
    <div class="section">
      <div class="section-title">Career Objective</div>
      <p class="objective-text">
        Motivated B.Tech AI & Data Science student with strong interest in programming, problem solving, and emerging technologies. Seeking to apply Python, Data Structures & Algorithms, and AI fundamentals while contributing to innovative technology solutions.
      </p>
    </div>

    <!-- INTERNSHIPS -->
    <div class="section">
      <div class="section-title">Professional Experience & Internships</div>
      <div class="project-item" style="margin-bottom: 6px;">
        <span class="project-name">Web Development & Gen AI Intern</span>
        <span class="divider">—</span>
        <span class="project-desc"><strong>Pavishree Design</strong>, Vizag, Andhra Pradesh (June 2025 – Present / Ongoing)</span>
      </div>
      <p style="font-size: 13px; color: var(--slate-700); margin: 4px 0 8px 0; line-height: 1.6;">
        Working on web development projects integrated with Generative AI, contributing to real-world client solutions at a design-focused agency.
      </p>
      <ul style="font-size: 13px; color: var(--slate-600); margin-left: 20px; margin-bottom: 12px; line-height: 1.6; list-style-type: disc;">
        <li>Building and maintaining web pages using HTML, CSS, and JavaScript.</li>
        <li>Integrating Generative AI tools and APIs into web workflows.</li>
        <li>Collaborating with designers on UI implementation and custom user journeys.</li>
        <li>Exploring prompt engineering and custom LLM solutions in real project contexts.</li>
      </ul>
    </div>

    <!-- EDUCATION & TECHNICAL SKILLS -->
    <div class="grid-2col section">
      <!-- EDUCATION -->
      <div>
        <div class="section-title">Education</div>
        <div class="edu-item">
          <h3>B.Tech - Artificial Intelligence & Data Science</h3>
          <p>Vel Tech Rangarajan Dr. Sagunthala R&D Institute, Chennai</p>
          <span class="cgpa-badge">2nd Year (4th Semester) | CGPA: 8.8 / 10</span>
        </div>
      </div>

      <!-- SKILLS -->
      <div>
        <div class="section-title">Technical Skills</div>
        <div class="skills-list">
          <p><span class="skill-type">Programming:</span> Python, JavaScript</p>
          <p><span class="skill-type">Learning:</span> Data Structures & Algorithms, Prompt Engineering, Frontend Developer</p>
          <p><span class="skill-type">Core Skills:</span> Problem Solving, Logical Thinking, Debugging, Teamwork</p>
        </div>
      </div>
    </div>

    <!-- PROJECTS -->
    <div class="section">
      <div class="section-title">Projects & Portfolio</div>
      
      <div class="project-item">
        <span class="project-name">Password Generator (Python)</span>
        <span class="divider">—</span>
        <span class="project-desc">Generates secure random passwords based on user-defined criteria using Python's random module and list manipulation.</span>
      </div>

      <div class="project-item">
        <span class="project-name">Caesar Cipher Utility (Python)</span>
        <span class="divider">—</span>
        <span class="project-desc">Encodes and decodes messages using the Caesar Cipher cryptography algorithm.</span>
      </div>

      <div class="project-item">
        <span class="project-name">Interactive Hangman Game (Python)</span>
        <span class="divider">—</span>
        <span class="project-desc">A fully playable command-line Hangman game with random word selection, lives tracking, and ASCII art.</span>
      </div>

      <div class="project-item">
        <span class="project-name">Rock Paper Scissors (Python)</span>
        <span class="divider">—</span>
        <span class="project-desc">Classic game simulation against computerized random choice opponents with multi-condition evaluation.</span>
      </div>

      <div class="project-item">
        <span class="project-name">Tip Calculator (Python)</span>
        <span class="divider">—</span>
        <span class="project-desc">Splits restaurant bills and calculates tips per person using exact float parsing and formatting.</span>
      </div>
    </div>

    <!-- STRENGTHS & DETAILS -->
    <div class="grid-2col section">
      <!-- ACADEMIC STRENGTHS -->
      <div>
        <div class="section-title">Academic Strengths</div>
        <p class="strengths-text">
          Strong interest in AI & Data Science, solid Python foundation, actively learning DSA and prompt engineering, quick learner with teamwork skills.
        </p>
      </div>

      <!-- PERSONAL DETAILS -->
      <div>
        <div class="section-title">Personal Details</div>
        <div class="personal-details">
          <p><span class="personal-label">DOB:</span> 07 October 2006</p>
          <p><span class="personal-label">Age:</span> 19 | <span class="personal-label">Profession:</span> Student</p>
          <p><span class="personal-label">LinkedIn:</span> <a href="${PERSONAL_INFO.linkedin}" class="contact-link" target="_blank">K Koppula Uday Kiran</a></p>
        </div>
      </div>
    </div>

    <!-- DECLARATION -->
    <div class="declaration">
      "I hereby declare that the above information is true and correct to the best of my knowledge."
    </div>
  </div>

</body>
</html>`;

    // 1. Convert the HTML string template to a real browser-readable binary blob
    const blob = new Blob([htmlContent], { type: 'text/html' });
    
    // 2. Generate a temporary localized Object URL pointing directly to the Blob
    const url = URL.createObjectURL(blob);
    
    // 3. Programmatically generate an anchor link elements in the DOM
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Koppula_Uday_Kiran_CV.html';
    
    // 4. Trigger download by simulating a client-side click event
    document.body.appendChild(link);
    link.click();
    
    // 5. Cleanup the DOM and memory allocation by revoking the Object URL
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    // 6. Reset CV download button state to active
    if (btn) {
      btn.disabled = false;
      btn.innerHTML = originalHtml;
    }
  }, 400);
}
