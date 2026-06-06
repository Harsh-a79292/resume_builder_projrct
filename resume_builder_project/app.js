/* ==========================================================================
   ResuBuild Pro - JavaScript Logic
   ========================================================================== */

// --- Application State ---
let resumeData = {
  activeTemplate: 'modern',
  fullname: '',
  jobtitle: '',
  email: '',
  phone: '',
  location: '',
  website: '',
  linkedin: '',
  github: '',
  summary: '',
  experiences: [],
  education: [],
  projects: [],
  skills: '',
  certifications: '',
  languages: ''
};

let zoomScale = 1.0;

// --- Sample Data Block ---
const SAMPLE_DATA = {
  activeTemplate: 'modern',
  fullname: 'Darsh Jain',
  jobtitle: 'Lead Software Architect',
  email: 'darsh.jain@example.com',
  phone: '+91 98765 43210',
  location: 'Mumbai, India',
  website: 'darshjain.dev',
  linkedin: 'linkedin.com/in/darshjain',
  github: 'github.com/darshjain',
  summary: 'Visionary Software Architect with over 7 years of experience specializing in distributed microservices, cloud native architectures (AWS/GCP), and full-stack JavaScript systems. Proven track record of leading high-performance engineering teams to deliver scalable enterprise web applications, resulting in a 40% improvement in system latency and 25% cost reduction in cloud infrastructure.',
  experiences: [
    {
      id: 'exp-1',
      title: 'Senior Software Engineer & Lead Architect',
      company: 'TechNova Solutions, Mumbai',
      dates: 'Jan 2023 - Present',
      description: '• Architected and developed a real-time analytics dashboard processing 50M+ requests daily, improving speed by 35% using Node.js, Redis, and WebSockets.\n• Spearheaded the migration of a legacy monolithic platform into AWS Docker/Kubernetes containerized microservices, reducing deployments from hours to minutes.\n• Mentored 8 junior developers and established code quality standards, decreasing code review iterations by 30%.'
    },
    {
      id: 'exp-2',
      title: 'Full Stack Developer',
      company: 'AppVantage Systems, Pune',
      dates: 'Jun 2020 - Dec 2022',
      description: '• Built responsive, server-side rendered web applications using React, Next.js, and Express, enhancing SEO and page loads by 45%.\n• Integrated third-party APIs and complex payment gateways (Stripe, Razorpay) with robust failover logic.\n• Developed and optimized MongoDB database schemas, reducing query execution times by 20%.'
    }
  ],
  education: [
    {
      id: 'edu-1',
      degree: 'Master of Science in Computer Science',
      school: 'Indian Institute of Technology (IIT), Bombay',
      dates: '2018 - 2020',
      description: 'Specialization in Software Engineering and Distributed Systems. Grade: 9.2/10 CGPA'
    },
    {
      id: 'edu-2',
      degree: 'Bachelor of Technology in Information Technology',
      school: 'Mumbai University',
      dates: '2014 - 2018',
      description: 'Graduated with Distinction. Co-founded the university Computer Society.'
    }
  ],
  projects: [
    {
      id: 'proj-1',
      name: 'ResuBuild Pro Builder',
      tech: 'HTML5, CSS3, JavaScript ES6',
      link: 'github.com/darshjain/resubuild-pro',
      description: 'An interactive single-page resume builder allowing users to create, preview, and download custom resume templates in real-time. Features autosave and vector PDF rendering.'
    },
    {
      id: 'proj-2',
      name: 'Sentinel - Cloud Monitoring System',
      tech: 'Go, React, Docker, InfluxDB',
      link: 'github.com/darshjain/sentinel-monitor',
      description: 'A lightweight distributed resource monitoring tool providing sub-second server load, memory, and network statistics with automated Slack alerting channels.'
    }
  ],
  skills: 'JavaScript (ES6+), TypeScript, React, Node.js, Next.js, AWS, Docker, Kubernetes, MongoDB, SQL, GraphQL, Git',
  certifications: 'AWS Certified Solutions Architect (Associate), Certified Scrum Master (CSM)',
  languages: 'English (Fluent), Hindi (Native), German (Conversational)'
};

// --- Initialization ---
function init() {
  setupEventListeners();
  loadData();
  applyZoom();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

// --- Setup All DOM Event Listeners ---
function setupEventListeners() {
  // Simple Input Sync
  const textInputs = [
    { id: 'input-fullname', prop: 'fullname' },
    { id: 'input-jobtitle', prop: 'jobtitle' },
    { id: 'input-email', prop: 'email' },
    { id: 'input-phone', prop: 'phone' },
    { id: 'input-location', prop: 'location' },
    { id: 'input-website', prop: 'website' },
    { id: 'input-linkedin', prop: 'linkedin' },
    { id: 'input-github', prop: 'github' },
    { id: 'input-summary', prop: 'summary' },
    { id: 'input-skills', prop: 'skills' },
    { id: 'input-certifications', prop: 'certifications' },
    { id: 'input-languages', prop: 'languages' }
  ];

  textInputs.forEach(item => {
    const element = document.getElementById(item.id);
    if (element) {
      element.addEventListener('input', (e) => {
        resumeData[item.prop] = e.target.value;
        renderResume();
        saveData();
      });
    }
  });

  // Dynamic Array Add Buttons
  document.getElementById('btn-add-experience').addEventListener('click', () => {
    addExperienceItem();
  });
  document.getElementById('btn-add-education').addEventListener('click', () => {
    addEducationItem();
  });
  document.getElementById('btn-add-project').addEventListener('click', () => {
    addProjectItem();
  });

  // Top Action Buttons
  document.getElementById('btn-load-sample').addEventListener('click', loadSampleData);
  document.getElementById('btn-clear-form').addEventListener('click', clearForm);
  document.getElementById('btn-download').addEventListener('click', downloadPDF);

  // Template Toggles
  document.querySelectorAll('.template-option').forEach(option => {
    option.addEventListener('click', (e) => {
      document.querySelectorAll('.template-option').forEach(el => el.classList.remove('active'));
      const card = e.currentTarget;
      card.classList.add('active');
      resumeData.activeTemplate = card.dataset.template;
      renderResume();
      saveData();
    });
  });

  // Zoom Controls
  document.getElementById('btn-zoom-in').addEventListener('click', () => {
    if (zoomScale < 1.5) {
      zoomScale += 0.1;
      applyZoom();
    }
  });
  document.getElementById('btn-zoom-out').addEventListener('click', () => {
    if (zoomScale > 0.5) {
      zoomScale -= 0.1;
      applyZoom();
    }
  });
}

// --- Zoom Logic ---
function applyZoom() {
  const preview = document.getElementById('resume-preview-container');
  if (preview) {
    preview.style.transform = `scale(${zoomScale})`;
    // Calculate negative margin to pull back empty space created by CSS scale
    const marginAdjustment = (zoomScale - 1) * 297; // 297mm height
    preview.style.marginBottom = `calc(${marginAdjustment}mm + 1rem)`;
    
    document.getElementById('zoom-indicator').innerText = `${Math.round(zoomScale * 100)}%`;
  }
}

// --- Card Collapse Utility ---
function toggleCardCollapse(header) {
  const card = header.closest('.card');
  card.classList.toggle('collapsed');
}

// --- Render Resume Preview ---
function renderResume() {
  const container = document.getElementById('resume-preview-container');
  if (!container) return;

  // Clear previous template class
  container.className = 'resume-preview';
  container.classList.add(`template-${resumeData.activeTemplate}`);

  switch (resumeData.activeTemplate) {
    case 'plain':
      container.innerHTML = generatePlainTemplate();
      break;
    case 'executive':
      container.innerHTML = generateExecutiveTemplate();
      break;
    case 'slate-banner':
      container.innerHTML = generateSlateBannerTemplate();
      break;
    case 'developer':
      container.innerHTML = generateDeveloperTemplate();
      break;
    case 'timeline':
      container.innerHTML = generateTimelineTemplate();
      break;
    case 'teal-border':
      container.innerHTML = generateTealBorderTemplate();
      break;
    case 'academic':
      container.innerHTML = generateAcademicTemplate();
      break;
    case 'grid-cards':
      container.innerHTML = generateGridCardsTemplate();
      break;
    case 'compact':
      container.innerHTML = generateCompactTemplate();
      break;
    case 'modern':
    default:
      container.className = 'resume-preview template-modern'; // Reset case
      container.innerHTML = generateModernTemplate();
      break;
  }
}

// --- Template 3: Executive Margins (Left Margins Labels) ---
function generateExecutiveTemplate() {
  let contacts = [];
  if (resumeData.email) contacts.push(`<div>${resumeData.email}</div>`);
  if (resumeData.phone) contacts.push(`<div>${resumeData.phone}</div>`);
  if (resumeData.location) contacts.push(`<div>${resumeData.location}</div>`);
  if (resumeData.website) contacts.push(`<div>${resumeData.website}</div>`);
  if (resumeData.linkedin) contacts.push(`<div>${resumeData.linkedin}</div>`);
  if (resumeData.github) contacts.push(`<div>${resumeData.github}</div>`);

  let html = `
    <div class="resume-header">
      <div class="header-left">
        <div class="name">${resumeData.fullname || 'Your Name'}</div>
        <div class="title">${resumeData.jobtitle || 'Professional Title'}</div>
      </div>
      <div class="header-right">
        ${contacts.join('')}
      </div>
    </div>
  `;

  // Summary
  if (resumeData.summary) {
    html += `
      <div class="resume-row">
        <div class="row-label">Profile</div>
        <div class="row-content">
          <p>${resumeData.summary}</p>
        </div>
      </div>
    `;
  }

  // Work Experience
  if (resumeData.experiences.length > 0) {
    let expItems = '';
    resumeData.experiences.forEach(exp => {
      if (!exp.title && !exp.company && !exp.dates && !exp.description) return;
      expItems += `
        <div>
          <div class="item-header">
            <span class="item-title">${exp.title || 'Role'}</span>
            <span class="item-date">${exp.dates || 'Dates'}</span>
          </div>
          <div class="item-subtitle">${exp.company || 'Company'}</div>
          ${exp.description ? `<div class="item-desc">${exp.description}</div>` : ''}
        </div>
      `;
    });
    html += `
      <div class="resume-row">
        <div class="row-label">Experience</div>
        <div class="row-content">${expItems}</div>
      </div>
    `;
  }

  // Education
  if (resumeData.education.length > 0) {
    let eduItems = '';
    resumeData.education.forEach(edu => {
      if (!edu.degree && !edu.school && !edu.dates && !edu.description) return;
      eduItems += `
        <div>
          <div class="item-header">
            <span class="item-title">${edu.degree || 'Degree'}</span>
            <span class="item-date">${edu.dates || 'Dates'}</span>
          </div>
          <div class="item-subtitle">${edu.school || 'Institution'}</div>
          ${edu.description ? `<div class="item-desc">${edu.description}</div>` : ''}
        </div>
      `;
    });
    html += `
      <div class="resume-row">
        <div class="row-label">Education</div>
        <div class="row-content">${eduItems}</div>
      </div>
    `;
  }

  // Projects
  if (resumeData.projects.length > 0) {
    let projItems = '';
    resumeData.projects.forEach(proj => {
      if (!proj.name && !proj.tech && !proj.link && !proj.description) return;
      projItems += `
        <div>
          <div class="item-header">
            <span class="item-title">${proj.name || 'Project Name'}</span>
            <span class="item-date">${proj.tech || ''}</span>
          </div>
          <div class="item-subtitle">${proj.link || ''}</div>
          ${proj.description ? `<div class="item-desc">${proj.description}</div>` : ''}
        </div>
      `;
    });
    html += `
      <div class="resume-row">
        <div class="row-label">Projects</div>
        <div class="row-content">${projItems}</div>
      </div>
    `;
  }

  // Skills
  if (resumeData.skills) {
    html += `
      <div class="resume-row">
        <div class="row-label">Skills</div>
        <div class="row-content">
          <div class="skills-list"><strong>Skills:</strong> ${resumeData.skills}</div>
        </div>
      </div>
    `;
  }

  // Certifications & Languages
  if (resumeData.certifications || resumeData.languages) {
    let addItems = '';
    if (resumeData.certifications) {
      addItems += `<div class="certifications-list"><strong>Certifications:</strong> ${resumeData.certifications}</div>`;
    }
    if (resumeData.languages) {
      addItems += `<div class="languages-list" style="margin-top: 0.25rem;"><strong>Languages:</strong> ${resumeData.languages}</div>`;
    }
    html += `
      <div class="resume-row">
        <div class="row-label">Additional</div>
        <div class="row-content">${addItems}</div>
      </div>
    `;
  }

  return html;
}

// --- Template 4: Slate Banner (Horizontal Accent Band) ---
function generateSlateBannerTemplate() {
  let contacts = [];
  if (resumeData.email) contacts.push(`<span><i class="fa-regular fa-envelope"></i> ${resumeData.email}</span>`);
  if (resumeData.phone) contacts.push(`<span><i class="fa-solid fa-phone"></i> ${resumeData.phone}</span>`);
  if (resumeData.location) contacts.push(`<span><i class="fa-solid fa-location-dot"></i> ${resumeData.location}</span>`);
  if (resumeData.website) contacts.push(`<span><i class="fa-solid fa-globe"></i> ${resumeData.website}</span>`);
  if (resumeData.linkedin) contacts.push(`<span><i class="fa-brands fa-linkedin"></i> ${resumeData.linkedin}</span>`);
  if (resumeData.github) contacts.push(`<span><i class="fa-brands fa-github"></i> ${resumeData.github}</span>`);

  let headerHtml = `
    <div class="header-banner">
      <div>
        <div class="banner-name">${resumeData.fullname || 'Your Name'}</div>
        <div class="banner-title">${resumeData.jobtitle || 'Professional Title'}</div>
      </div>
      <div class="banner-contact">
        ${contacts.map(c => `<div>${c}</div>`).join('')}
      </div>
    </div>
  `;

  // Left Content Column
  let leftColumnHtml = `<div class="main-column">`;

  // Summary
  if (resumeData.summary) {
    leftColumnHtml += `
      <div>
        <div class="section-title">Profile</div>
        <div class="item-desc">${resumeData.summary}</div>
      </div>
    `;
  }

  // Work Experience
  if (resumeData.experiences.length > 0) {
    leftColumnHtml += `<div><div class="section-title">Work Experience</div>`;
    resumeData.experiences.forEach(exp => {
      if (!exp.title && !exp.company && !exp.dates && !exp.description) return;
      leftColumnHtml += `
        <div class="experience-item">
          <div class="item-header">
            <span>${exp.title || 'Role'}</span>
          </div>
          <div class="item-subtitle">
            <span>${exp.company || 'Company'}</span>
            <span>${exp.dates || 'Dates'}</span>
          </div>
          ${exp.description ? `<div class="item-desc">${exp.description}</div>` : ''}
        </div>
      `;
    });
    leftColumnHtml += `</div>`;
  }

  // Education
  if (resumeData.education.length > 0) {
    leftColumnHtml += `<div><div class="section-title">Education</div>`;
    resumeData.education.forEach(edu => {
      if (!edu.degree && !edu.school && !edu.dates && !edu.description) return;
      leftColumnHtml += `
        <div class="education-item">
          <div class="item-header">
            <span>${edu.degree || 'Degree'}</span>
          </div>
          <div class="item-subtitle">
            <span>${edu.school || 'Institution'}</span>
            <span>${edu.dates || 'Dates'}</span>
          </div>
          ${edu.description ? `<div class="item-desc">${edu.description}</div>` : ''}
        </div>
      `;
    });
    leftColumnHtml += `</div>`;
  }

  // Projects
  if (resumeData.projects.length > 0) {
    leftColumnHtml += `<div><div class="section-title">Projects</div>`;
    resumeData.projects.forEach(proj => {
      if (!proj.name && !proj.tech && !proj.link && !proj.description) return;
      leftColumnHtml += `
        <div class="project-item">
          <div class="item-header">
            <span>${proj.name || 'Project Name'}</span>
            <span style="font-weight: normal; font-size: 8pt; color: var(--primary);">${proj.tech || ''}</span>
          </div>
          <div class="item-subtitle">
            <span>${proj.link || ''}</span>
          </div>
          ${proj.description ? `<div class="item-desc">${proj.description}</div>` : ''}
        </div>
      `;
    });
    leftColumnHtml += `</div>`;
  }

  leftColumnHtml += `</div>`; // Close main-column

  // Right Sidebar Column
  let rightColumnHtml = `<div class="sidebar-column">`;

  // Skills
  if (resumeData.skills) {
    const skillArr = resumeData.skills.split(',').map(s => s.trim()).filter(s => s.length > 0);
    rightColumnHtml += `
      <div>
        <div class="sidebar-section-title">Key Skills</div>
        <div class="skills-tags">
          ${skillArr.map(s => `<span class="skill-tag">${s}</span>`).join('')}
        </div>
      </div>
    `;
  }

  // Certifications
  if (resumeData.certifications) {
    const certArr = resumeData.certifications.split(',').map(c => c.trim()).filter(c => c.length > 0);
    rightColumnHtml += `
      <div>
        <div class="sidebar-section-title">Certifications</div>
        <div class="sidebar-list">
          ${certArr.map(c => `<div>• ${c}</div>`).join('')}
        </div>
      </div>
    `;
  }

  // Languages
  if (resumeData.languages) {
    const langArr = resumeData.languages.split(',').map(l => l.trim()).filter(l => l.length > 0);
    rightColumnHtml += `
      <div>
        <div class="sidebar-section-title">Languages</div>
        <div class="sidebar-list">
          ${langArr.map(l => `<div>• ${l}</div>`).join('')}
        </div>
      </div>
    `;
  }

  rightColumnHtml += `</div>`; // Close sidebar-column

  return `
    ${headerHtml}
    <div class="body-container">
      ${leftColumnHtml}
      ${rightColumnHtml}
    </div>
  `;
}

// --- Template 5: Developer Code (Terminal Monospace) ---
function generateDeveloperTemplate() {
  let contacts = [];
  if (resumeData.email) contacts.push(`<div>[email]: ${resumeData.email}</div>`);
  if (resumeData.phone) contacts.push(`<div>[phone]: ${resumeData.phone}</div>`);
  if (resumeData.location) contacts.push(`<div>[locat]: ${resumeData.location}</div>`);
  if (resumeData.website) contacts.push(`<div>[web]: ${resumeData.website}</div>`);
  if (resumeData.linkedin) contacts.push(`<div>[linkd]: ${resumeData.linkedin}</div>`);
  if (resumeData.github) contacts.push(`<div>[githb]: ${resumeData.github}</div>`);

  let html = `
    <div class="resume-header">
      <div class="resume-name">> ${resumeData.fullname || 'Your Name'}</div>
      <div class="resume-title">// ${resumeData.jobtitle || 'Professional Title'}</div>
      <div class="resume-contact">
        ${contacts.join('')}
      </div>
    </div>
  `;

  // Summary
  if (resumeData.summary) {
    html += `
      <div class="resume-section">
        <div class="section-heading">summary</div>
        <div class="resume-summary">${resumeData.summary}</div>
      </div>
    `;
  }

  // Work Experience
  if (resumeData.experiences.length > 0) {
    html += `<div class="resume-section"><div class="section-heading">experience</div>`;
    resumeData.experiences.forEach(exp => {
      if (!exp.title && !exp.company && !exp.dates && !exp.description) return;
      html += `
        <div class="experience-item">
          <div class="item-header">
            <span>* ${exp.title || 'Role'}</span>
            <span>${exp.dates || 'Dates'}</span>
          </div>
          <div class="item-subtitle">@ ${exp.company || 'Company'}</div>
          ${exp.description ? `<div class="item-desc">${exp.description}</div>` : ''}
        </div>
      `;
    });
    html += `</div>`;
  }

  // Education
  if (resumeData.education.length > 0) {
    html += `<div class="resume-section"><div class="section-heading">education</div>`;
    resumeData.education.forEach(edu => {
      if (!edu.degree && !edu.school && !edu.dates && !edu.description) return;
      html += `
        <div class="education-item">
          <div class="item-header">
            <span>* ${edu.degree || 'Degree'}</span>
            <span>${edu.dates || 'Dates'}</span>
          </div>
          <div class="item-subtitle">@ ${edu.school || 'Institution'}</div>
          ${edu.description ? `<div class="item-desc">${edu.description}</div>` : ''}
        </div>
      `;
    });
    html += `</div>`;
  }

  // Projects
  if (resumeData.projects.length > 0) {
    html += `<div class="resume-section"><div class="section-heading">projects</div>`;
    resumeData.projects.forEach(proj => {
      if (!proj.name && !proj.tech && !proj.link && !proj.description) return;
      html += `
        <div class="project-item">
          <div class="item-header">
            <span>* ${proj.name || 'Project Name'}</span>
            <span>[ ${proj.tech || ''} ]</span>
          </div>
          <div class="item-subtitle">URL: ${proj.link || ''}</div>
          ${proj.description ? `<div class="item-desc">${proj.description}</div>` : ''}
        </div>
      `;
    });
    html += `</div>`;
  }

  // Skills
  if (resumeData.skills) {
    const skillArr = resumeData.skills.split(',').map(s => s.trim()).filter(s => s.length > 0);
    html += `
      <div class="resume-section">
        <div class="section-heading">skills_array</div>
        <div class="skills-container">
          ${skillArr.map(s => `<div class="skill-box">${s}</div>`).join('')}
        </div>
      </div>
    `;
  }

  // Certifications & Languages
  if (resumeData.certifications || resumeData.languages) {
    html += `<div class="resume-section"><div class="section-heading">extras</div>`;
    if (resumeData.certifications) {
      html += `<div>[certs]: ${resumeData.certifications}</div>`;
    }
    if (resumeData.languages) {
      html += `<div style="margin-top: 0.25rem;">[langs]: ${resumeData.languages}</div>`;
    }
    html += `</div>`;
  }

  return html;
}

// --- Template 6: Timeline Visualizer (Infographic Vertical Thread) ---
function generateTimelineTemplate() {
  let contacts = [];
  if (resumeData.email) contacts.push(`<span><i class="fa-regular fa-envelope"></i> ${resumeData.email}</span>`);
  if (resumeData.phone) contacts.push(`<span><i class="fa-solid fa-phone"></i> ${resumeData.phone}</span>`);
  if (resumeData.location) contacts.push(`<span><i class="fa-solid fa-location-dot"></i> ${resumeData.location}</span>`);
  if (resumeData.website) contacts.push(`<span><i class="fa-solid fa-globe"></i> ${resumeData.website}</span>`);
  if (resumeData.linkedin) contacts.push(`<span><i class="fa-brands fa-linkedin"></i> ${resumeData.linkedin}</span>`);
  if (resumeData.github) contacts.push(`<span><i class="fa-brands fa-github"></i> ${resumeData.github}</span>`);

  let html = `
    <div class="resume-header">
      <div class="resume-name">${resumeData.fullname || 'Your Name'}</div>
      <div class="resume-title">${resumeData.jobtitle || 'Professional Title'}</div>
      <div class="resume-contact">
        ${contacts.join('')}
      </div>
    </div>
  `;

  // Profile Summary
  if (resumeData.summary) {
    html += `
      <div class="section-container">
        <div class="section-heading">Profile</div>
        <div class="timeline-content" style="padding-left: 0;">
          <div class="item-desc">${resumeData.summary}</div>
        </div>
      </div>
    `;
  }

  // Work Experience Timeline
  if (resumeData.experiences.length > 0) {
    let expItems = '';
    resumeData.experiences.forEach(exp => {
      if (!exp.title && !exp.company && !exp.dates && !exp.description) return;
      expItems += `
        <div style="position: relative;">
          <div class="timeline-node"></div>
          <div class="item-date">${exp.dates || 'Dates'}</div>
          <div class="item-header">${exp.title || 'Role'}</div>
          <div class="item-subtitle">${exp.company || 'Company'}</div>
          ${exp.description ? `<div class="item-desc">${exp.description}</div>` : ''}
        </div>
      `;
    });
    html += `
      <div class="section-container">
        <div class="timeline-line"></div>
        <div class="section-heading">Experience</div>
        <div class="timeline-content">${expItems}</div>
      </div>
    `;
  }

  // Education Timeline
  if (resumeData.education.length > 0) {
    let eduItems = '';
    resumeData.education.forEach(edu => {
      if (!edu.degree && !edu.school && !edu.dates && !edu.description) return;
      eduItems += `
        <div style="position: relative;">
          <div class="timeline-node"></div>
          <div class="item-date">${edu.dates || 'Dates'}</div>
          <div class="item-header">${edu.degree || 'Degree'}</div>
          <div class="item-subtitle">${edu.school || 'Institution'}</div>
          ${edu.description ? `<div class="item-desc">${edu.description}</div>` : ''}
        </div>
      `;
    });
    html += `
      <div class="section-container">
        <div class="timeline-line"></div>
        <div class="section-heading">Education</div>
        <div class="timeline-content">${eduItems}</div>
      </div>
    `;
  }

  // Projects
  if (resumeData.projects.length > 0) {
    let projItems = '';
    resumeData.projects.forEach(proj => {
      if (!proj.name && !proj.tech && !proj.link && !proj.description) return;
      projItems += `
        <div style="position: relative;">
          <div class="timeline-node"></div>
          <div class="item-header">
            <span>${proj.name || 'Project Name'}</span>
            <span style="font-weight: normal; font-size: 8pt; color: var(--primary); margin-left: 10px;">${proj.tech || ''}</span>
          </div>
          <div class="item-subtitle">${proj.link || ''}</div>
          ${proj.description ? `<div class="item-desc">${proj.description}</div>` : ''}
        </div>
      `;
    });
    html += `
      <div class="section-container">
        <div class="timeline-line"></div>
        <div class="section-heading">Projects</div>
        <div class="timeline-content">${projItems}</div>
      </div>
    `;
  }

  // Skills
  if (resumeData.skills) {
    html += `
      <div class="section-container">
        <div class="section-heading">Skills</div>
        <div class="timeline-content" style="padding-left: 0;">
          <div class="item-desc"><strong>Core Competencies:</strong> ${resumeData.skills}</div>
        </div>
      </div>
    `;
  }

  // Certifications & Languages
  if (resumeData.certifications || resumeData.languages) {
    let addItems = '';
    if (resumeData.certifications) {
      addItems += `<div><strong>Certifications:</strong> ${resumeData.certifications}</div>`;
    }
    if (resumeData.languages) {
      addItems += `<div style="margin-top: 0.25rem;"><strong>Languages:</strong> ${resumeData.languages}</div>`;
    }
    html += `
      <div class="section-container">
        <div class="section-heading">Additional</div>
        <div class="timeline-content" style="padding-left: 0;">
          <div class="item-desc">${addItems}</div>
        </div>
      </div>
    `;
  }

  return html;
}

// --- Template 7: Teal Accent (Left Teal Accent Border) ---
function generateTealBorderTemplate() {
  let contacts = [];
  if (resumeData.email) contacts.push(`<span><i class="fa-regular fa-envelope"></i> ${resumeData.email}</span>`);
  if (resumeData.phone) contacts.push(`<span><i class="fa-solid fa-phone"></i> ${resumeData.phone}</span>`);
  if (resumeData.location) contacts.push(`<span><i class="fa-solid fa-location-dot"></i> ${resumeData.location}</span>`);
  if (resumeData.website) contacts.push(`<span><i class="fa-solid fa-globe"></i> ${resumeData.website}</span>`);
  if (resumeData.linkedin) contacts.push(`<span><i class="fa-brands fa-linkedin"></i> ${resumeData.linkedin}</span>`);
  if (resumeData.github) contacts.push(`<span><i class="fa-brands fa-github"></i> ${resumeData.github}</span>`);

  let html = `
    <div class="resume-header">
      <div class="resume-name">${resumeData.fullname || 'Your Name'}</div>
      <div class="resume-title">${resumeData.jobtitle || 'Professional Title'}</div>
      <div class="resume-contact">
        ${contacts.join(' | ')}
      </div>
    </div>
  `;

  // Summary
  if (resumeData.summary) {
    html += `
      <div class="resume-section">
        <div class="section-heading">Professional Profile</div>
        <div class="item-desc">${resumeData.summary}</div>
      </div>
    `;
  }

  // Work Experience
  if (resumeData.experiences.length > 0) {
    html += `<div class="resume-section"><div class="section-heading">Professional History</div>`;
    resumeData.experiences.forEach(exp => {
      if (!exp.title && !exp.company && !exp.dates && !exp.description) return;
      html += `
        <div class="experience-item">
          <div class="item-header">
            <span>${exp.title || 'Role'}</span>
            <span>${exp.dates || 'Dates'}</span>
          </div>
          <div class="item-subtitle">
            <span>${exp.company || 'Company'}</span>
          </div>
          ${exp.description ? `<div class="item-desc">${exp.description}</div>` : ''}
        </div>
      `;
    });
    html += `</div>`;
  }

  // Education
  if (resumeData.education.length > 0) {
    html += `<div class="resume-section"><div class="section-heading">Education</div>`;
    resumeData.education.forEach(edu => {
      if (!edu.degree && !edu.school && !edu.dates && !edu.description) return;
      html += `
        <div class="education-item">
          <div class="item-header">
            <span>${edu.degree || 'Degree'}</span>
            <span>${edu.dates || 'Dates'}</span>
          </div>
          <div class="item-subtitle">
            <span>${edu.school || 'Institution'}</span>
          </div>
          ${edu.description ? `<div class="item-desc">${edu.description}</div>` : ''}
        </div>
      `;
    });
    html += `</div>`;
  }

  // Projects
  if (resumeData.projects.length > 0) {
    html += `<div class="resume-section"><div class="section-heading">Projects Portfolio</div>`;
    resumeData.projects.forEach(proj => {
      if (!proj.name && !proj.tech && !proj.link && !proj.description) return;
      html += `
        <div class="project-item">
          <div class="item-header">
            <span>${proj.name || 'Project Name'}</span>
            <span>${proj.tech || ''}</span>
          </div>
          <div class="item-subtitle">
            <span>${proj.link || ''}</span>
          </div>
          ${proj.description ? `<div class="item-desc">${proj.description}</div>` : ''}
        </div>
      `;
    });
    html += `</div>`;
  }

  // Skills
  if (resumeData.skills) {
    const skillArr = resumeData.skills.split(',').map(s => s.trim()).filter(s => s.length > 0);
    html += `
      <div class="resume-section">
        <div class="section-heading">Key Skills</div>
        <div class="skills-tags">
          ${skillArr.map(s => `<span class="skill-tag">${s}</span>`).join('')}
        </div>
      </div>
    `;
  }

  // Certifications & Languages
  if (resumeData.certifications || resumeData.languages) {
    html += `<div class="resume-section"><div class="section-heading">Languages &amp; Certifications</div>`;
    if (resumeData.certifications) {
      html += `<div style="margin-bottom: 0.25rem;"><strong>Certifications:</strong> ${resumeData.certifications}</div>`;
    }
    if (resumeData.languages) {
      html += `<div><strong>Languages:</strong> ${resumeData.languages}</div>`;
    }
    html += `</div>`;
  }

  return html;
}

// --- Template 8: Academic CV (Centered Serif Formal) ---
function generateAcademicTemplate() {
  let contacts = [];
  if (resumeData.email) contacts.push(`<span>${resumeData.email}</span>`);
  if (resumeData.phone) contacts.push(`<span>${resumeData.phone}</span>`);
  if (resumeData.location) contacts.push(`<span>${resumeData.location}</span>`);
  if (resumeData.website) contacts.push(`<span>${resumeData.website}</span>`);
  if (resumeData.linkedin) contacts.push(`<span>${resumeData.linkedin}</span>`);
  if (resumeData.github) contacts.push(`<span>${resumeData.github}</span>`);

  let html = `
    <div class="resume-header">
      <div class="resume-name">${resumeData.fullname || 'Your Name'}</div>
      <div class="resume-title">${resumeData.jobtitle || 'Professional Title'}</div>
      <div class="double-rule"></div>
      <div class="resume-contact">
        ${contacts.join(' &bull; ')}
      </div>
    </div>
  `;

  // Summary
  if (resumeData.summary) {
    html += `
      <div class="resume-section">
        <div class="section-heading">Research Interests &amp; Summary</div>
        <div class="item-desc">${resumeData.summary}</div>
      </div>
    `;
  }

  // Work Experience
  if (resumeData.experiences.length > 0) {
    html += `<div class="resume-section"><div class="section-heading">Academic &amp; Professional Appointments</div>`;
    resumeData.experiences.forEach(exp => {
      if (!exp.title && !exp.company && !exp.dates && !exp.description) return;
      html += `
        <div class="experience-item">
          <div class="item-header">
            <span>${exp.title || 'Role'}</span>
            <span>${exp.dates || 'Dates'}</span>
          </div>
          <div class="item-subtitle">
            <span>${exp.company || 'Company'}</span>
          </div>
          ${exp.description ? `<div class="item-desc">${exp.description}</div>` : ''}
        </div>
      `;
    });
    html += `</div>`;
  }

  // Education
  if (resumeData.education.length > 0) {
    html += `<div class="resume-section"><div class="section-heading">Education</div>`;
    resumeData.education.forEach(edu => {
      if (!edu.degree && !edu.school && !edu.dates && !edu.description) return;
      html += `
        <div class="education-item">
          <div class="item-header">
            <span>${edu.degree || 'Degree'}</span>
            <span>${edu.dates || 'Dates'}</span>
          </div>
          <div class="item-subtitle">
            <span>${edu.school || 'Institution'}</span>
          </div>
          ${edu.description ? `<div class="item-desc">${edu.description}</div>` : ''}
        </div>
      `;
    });
    html += `</div>`;
  }

  // Projects
  if (resumeData.projects.length > 0) {
    html += `<div class="resume-section"><div class="section-heading">Research Projects &amp; Publications</div>`;
    resumeData.projects.forEach(proj => {
      if (!proj.name && !proj.tech && !proj.link && !proj.description) return;
      html += `
        <div class="project-item">
          <div class="item-header">
            <span>${proj.name || 'Project Name'}</span>
            <span>${proj.tech || ''}</span>
          </div>
          <div class="item-subtitle">
            <span>${proj.link || ''}</span>
          </div>
          ${proj.description ? `<div class="item-desc">${proj.description}</div>` : ''}
        </div>
      `;
    });
    html += `</div>`;
  }

  // Skills
  if (resumeData.skills) {
    html += `
      <div class="resume-section">
        <div class="section-heading">Technical Skills &amp; Competencies</div>
        <div class="item-desc">${resumeData.skills}</div>
      </div>
    `;
  }

  // Certifications & Languages
  if (resumeData.certifications || resumeData.languages) {
    html += `<div class="resume-section"><div class="section-heading">Languages &amp; Certifications</div>`;
    if (resumeData.certifications) {
      html += `<div style="margin-bottom: 0.25rem;"><strong>Certifications:</strong> ${resumeData.certifications}</div>`;
    }
    if (resumeData.languages) {
      html += `<div><strong>Languages:</strong> ${resumeData.languages}</div>`;
    }
    html += `</div>`;
  }

  return html;
}

// --- Template 9: Grid Cards (Portfolio modern visual boxes) ---
function generateGridCardsTemplate() {
  let contacts = [];
  if (resumeData.email) contacts.push(`<span><i class="fa-regular fa-envelope"></i> ${resumeData.email}</span>`);
  if (resumeData.phone) contacts.push(`<span><i class="fa-solid fa-phone"></i> ${resumeData.phone}</span>`);
  if (resumeData.location) contacts.push(`<span><i class="fa-solid fa-location-dot"></i> ${resumeData.location}</span>`);
  if (resumeData.website) contacts.push(`<span><i class="fa-solid fa-globe"></i> ${resumeData.website}</span>`);
  if (resumeData.linkedin) contacts.push(`<span><i class="fa-brands fa-linkedin"></i> ${resumeData.linkedin}</span>`);
  if (resumeData.github) contacts.push(`<span><i class="fa-brands fa-github"></i> ${resumeData.github}</span>`);

  let html = `
    <div class="resume-header">
      <div class="resume-name">${resumeData.fullname || 'Your Name'}</div>
      <div class="resume-title">${resumeData.jobtitle || 'Professional Title'}</div>
      <div class="resume-contact">
        ${contacts.join('')}
      </div>
    </div>
  `;

  // Summary
  if (resumeData.summary) {
    html += `
      <div class="resume-section">
        <div class="section-heading"><i class="fa-solid fa-circle-user"></i> Professional Summary</div>
        <div class="item-card">
          <div class="item-desc" style="font-size: 9pt;">${resumeData.summary}</div>
        </div>
      </div>
    `;
  }

  // Work Experience
  if (resumeData.experiences.length > 0) {
    let expItems = '';
    resumeData.experiences.forEach(exp => {
      if (!exp.title && !exp.company && !exp.dates && !exp.description) return;
      expItems += `
        <div class="item-card">
          <div class="item-header">
            <span>${exp.title || 'Role'}</span>
            <span style="font-size: 8.5pt; font-weight: normal; color: var(--primary);">${exp.dates || 'Dates'}</span>
          </div>
          <div class="item-subtitle">${exp.company || 'Company'}</div>
          ${exp.description ? `<div class="item-desc">${exp.description}</div>` : ''}
        </div>
      `;
    });
    html += `
      <div class="resume-section">
        <div class="section-heading"><i class="fa-solid fa-briefcase"></i> Work History</div>
        <div class="cards-container">${expItems}</div>
      </div>
    `;
  }

  // Education
  if (resumeData.education.length > 0) {
    let eduItems = '';
    resumeData.education.forEach(edu => {
      if (!edu.degree && !edu.school && !edu.dates && !edu.description) return;
      eduItems += `
        <div class="item-card">
          <div class="item-header">
            <span>${edu.degree || 'Degree'}</span>
            <span style="font-size: 8.5pt; font-weight: normal; color: var(--primary);">${edu.dates || 'Dates'}</span>
          </div>
          <div class="item-subtitle">${edu.school || 'Institution'}</div>
          ${edu.description ? `<div class="item-desc">${edu.description}</div>` : ''}
        </div>
      `;
    });
    html += `
      <div class="resume-section">
        <div class="section-heading"><i class="fa-solid fa-graduation-cap"></i> Education</div>
        <div class="cards-container">${eduItems}</div>
      </div>
    `;
  }

  // Projects
  if (resumeData.projects.length > 0) {
    let projItems = '';
    resumeData.projects.forEach(proj => {
      if (!proj.name && !proj.tech && !proj.link && !proj.description) return;
      projItems += `
        <div class="item-card">
          <div class="item-header">
            <span>${proj.name || 'Project Name'}</span>
            <span style="font-size: 8pt; color: var(--primary); background: #eff6ff; padding: 2px 6px; border-radius: 4px;">${proj.tech || ''}</span>
          </div>
          <div class="item-subtitle" style="font-size: 8pt; margin-bottom: 4px;">${proj.link || ''}</div>
          ${proj.description ? `<div class="item-desc">${proj.description}</div>` : ''}
        </div>
      `;
    });
    html += `
      <div class="resume-section">
        <div class="section-heading"><i class="fa-solid fa-folder-open"></i> Projects</div>
        <div class="cards-container">${projItems}</div>
      </div>
    `;
  }

  // Skills
  if (resumeData.skills) {
    const skillArr = resumeData.skills.split(',').map(s => s.trim()).filter(s => s.length > 0);
    html += `
      <div class="resume-section">
        <div class="section-heading"><i class="fa-solid fa-gears"></i> Core Skills</div>
        <div class="item-card">
          <div class="skills-tags">
            ${skillArr.map(s => `<span class="skill-tag">${s}</span>`).join('')}
          </div>
        </div>
      </div>
    `;
  }

  // Certifications & Languages
  if (resumeData.certifications || resumeData.languages) {
    let addHtml = '';
    if (resumeData.certifications) {
      addHtml += `<div style="margin-bottom: 0.25rem;"><strong>Certifications:</strong> ${resumeData.certifications}</div>`;
    }
    if (resumeData.languages) {
      addHtml += `<div><strong>Languages:</strong> ${resumeData.languages}</div>`;
    }
    html += `
      <div class="resume-section">
        <div class="section-heading"><i class="fa-solid fa-medal"></i> Additional Information</div>
        <div class="item-card">
          <div class="item-desc">${addHtml}</div>
        </div>
      </div>
    `;
  }

  return html;
}

// --- Template 10: Compact Corporate (Dense Corporate spacing) ---
function generateCompactTemplate() {
  let contacts = [];
  if (resumeData.email) contacts.push(`<div>${resumeData.email}</div>`);
  if (resumeData.phone) contacts.push(`<div>${resumeData.phone}</div>`);
  if (resumeData.location) contacts.push(`<div>${resumeData.location}</div>`);
  if (resumeData.website) contacts.push(`<div>${resumeData.website}</div>`);
  if (resumeData.linkedin) contacts.push(`<div>${resumeData.linkedin}</div>`);
  if (resumeData.github) contacts.push(`<div>${resumeData.github}</div>`);

  let html = `
    <div class="resume-header">
      <div>
        <div class="resume-name">${resumeData.fullname || 'Your Name'}</div>
        <div class="resume-title">${resumeData.jobtitle || 'Professional Title'}</div>
      </div>
      <div class="resume-contact">
        ${contacts.join('')}
      </div>
    </div>
  `;

  // Summary
  if (resumeData.summary) {
    html += `
      <div class="resume-section">
        <div class="section-heading">Executive Summary</div>
        <div class="item-desc" style="font-size: 8pt; line-height: 1.3;">${resumeData.summary}</div>
      </div>
    `;
  }

  // Work Experience
  if (resumeData.experiences.length > 0) {
    html += `<div class="resume-section"><div class="section-heading">Professional Experience</div>`;
    resumeData.experiences.forEach(exp => {
      if (!exp.title && !exp.company && !exp.dates && !exp.description) return;
      html += `
        <div class="experience-item">
          <div class="item-header">
            <span>${exp.title || 'Role'}</span>
            <span>${exp.dates || 'Dates'}</span>
          </div>
          <div class="item-subtitle">
            <span>${exp.company || 'Company'}</span>
          </div>
          ${exp.description ? `<div class="item-desc">${exp.description}</div>` : ''}
        </div>
      `;
    });
    html += `</div>`;
  }

  // Education
  if (resumeData.education.length > 0) {
    html += `<div class="resume-section"><div class="section-heading">Education</div>`;
    resumeData.education.forEach(edu => {
      if (!edu.degree && !edu.school && !edu.dates && !edu.description) return;
      html += `
        <div class="education-item">
          <div class="item-header">
            <span>${edu.degree || 'Degree'}</span>
            <span>${edu.dates || 'Dates'}</span>
          </div>
          <div class="item-subtitle">
            <span>${edu.school || 'Institution'}</span>
          </div>
          ${edu.description ? `<div class="item-desc">${edu.description}</div>` : ''}
        </div>
      `;
    });
    html += `</div>`;
  }

  // Projects
  if (resumeData.projects.length > 0) {
    html += `<div class="resume-section"><div class="section-heading">Projects Portfolio</div>`;
    resumeData.projects.forEach(proj => {
      if (!proj.name && !proj.tech && !proj.link && !proj.description) return;
      html += `
        <div class="project-item">
          <div class="item-header">
            <span>${proj.name || 'Project Name'}</span>
            <span>${proj.tech || ''}</span>
          </div>
          <div class="item-subtitle">
            <span>${proj.link || ''}</span>
          </div>
          ${proj.description ? `<div class="item-desc">${proj.description}</div>` : ''}
        </div>
      `;
    });
    html += `</div>`;
  }

  // Skills
  if (resumeData.skills) {
    html += `
      <div class="resume-section">
        <div class="section-heading">Technical Skills</div>
        <div class="horizontal-list">
          <strong>Key Competencies:</strong> ${resumeData.skills}
        </div>
      </div>
    `;
  }

  // Certifications & Languages
  if (resumeData.certifications || resumeData.languages) {
    html += `<div class="resume-section"><div class="section-heading">Additional Information</div>`;
    if (resumeData.certifications) {
      html += `<div class="horizontal-list"><strong>Certifications:</strong> ${resumeData.certifications}</div>`;
    }
    if (resumeData.languages) {
      html += `<div class="horizontal-list" style="margin-top: 1px;"><strong>Languages:</strong> ${resumeData.languages}</div>`;
    }
    html += `</div>`;
  }

  return html;
}

// --- Template 1 Generator: Plain (B&W Serif) ---
function generatePlainTemplate() {
  // Format Contacts
  const contacts = [];
  if (resumeData.email) contacts.push(`<span><i class="fa-regular fa-envelope"></i> ${resumeData.email}</span>`);
  if (resumeData.phone) contacts.push(`<span><i class="fa-solid fa-phone"></i> ${resumeData.phone}</span>`);
  if (resumeData.location) contacts.push(`<span><i class="fa-solid fa-location-dot"></i> ${resumeData.location}</span>`);
  if (resumeData.website) contacts.push(`<span><i class="fa-solid fa-globe"></i> ${resumeData.website}</span>`);
  if (resumeData.linkedin) contacts.push(`<span><i class="fa-brands fa-linkedin"></i> ${resumeData.linkedin}</span>`);
  if (resumeData.github) contacts.push(`<span><i class="fa-brands fa-github"></i> ${resumeData.github}</span>`);

  // Build Sections
  let html = `
    <div class="resume-header">
      <div class="resume-name">${resumeData.fullname || 'Your Name'}</div>
      <div class="resume-title">${resumeData.jobtitle || 'Professional Title'}</div>
      <div class="resume-contact">
        ${contacts.join(' &bull; ')}
      </div>
    </div>
  `;

  // Summary
  if (resumeData.summary) {
    html += `
      <div class="resume-section">
        <div class="section-heading">Professional Summary</div>
        <div class="resume-summary">${resumeData.summary}</div>
      </div>
    `;
  }

  // Work Experience
  if (resumeData.experiences.length > 0) {
    html += `<div class="resume-section"><div class="section-heading">Work Experience</div>`;
    resumeData.experiences.forEach(exp => {
      if (!exp.title && !exp.company && !exp.dates && !exp.description) return;
      html += `
        <div class="experience-item">
          <div class="item-header">
            <span>${exp.title || 'Role'}</span>
            <span>${exp.dates || 'Dates'}</span>
          </div>
          <div class="item-meta">
            <span>${exp.company || 'Company'}</span>
          </div>
          ${exp.description ? `<div class="item-desc">${exp.description}</div>` : ''}
        </div>
      `;
    });
    html += `</div>`;
  }

  // Education
  if (resumeData.education.length > 0) {
    html += `<div class="resume-section"><div class="section-heading">Education</div>`;
    resumeData.education.forEach(edu => {
      if (!edu.degree && !edu.school && !edu.dates && !edu.description) return;
      html += `
        <div class="education-item">
          <div class="item-header">
            <span>${edu.degree || 'Degree'}</span>
            <span>${edu.dates || 'Dates'}</span>
          </div>
          <div class="item-meta">
            <span>${edu.school || 'Institution'}</span>
          </div>
          ${edu.description ? `<div class="item-desc">${edu.description}</div>` : ''}
        </div>
      `;
    });
    html += `</div>`;
  }

  // Projects
  if (resumeData.projects.length > 0) {
    html += `<div class="resume-section"><div class="section-heading">Projects</div>`;
    resumeData.projects.forEach(proj => {
      if (!proj.name && !proj.tech && !proj.link && !proj.description) return;
      html += `
        <div class="project-item">
          <div class="item-header">
            <span>${proj.name || 'Project Name'}</span>
            <span>${proj.tech || ''}</span>
          </div>
          <div class="item-meta">
            <span>${proj.link || ''}</span>
          </div>
          ${proj.description ? `<div class="item-desc">${proj.description}</div>` : ''}
        </div>
      `;
    });
    html += `</div>`;
  }

  // Skills
  if (resumeData.skills) {
    html += `
      <div class="resume-section">
        <div class="section-heading">Skills</div>
        <div class="skills-list">
          <strong>Key Skills:</strong> ${resumeData.skills}
        </div>
      </div>
    `;
  }

  // Certifications & Languages
  if (resumeData.certifications || resumeData.languages) {
    html += `<div class="resume-section"><div class="section-heading">Certifications &amp; Languages</div>`;
    if (resumeData.certifications) {
      html += `<div class="certifications-list"><strong>Certifications:</strong> ${resumeData.certifications}</div>`;
    }
    if (resumeData.languages) {
      html += `<div class="languages-list" style="margin-top: 0.25rem;"><strong>Languages:</strong> ${resumeData.languages}</div>`;
    }
    html += `</div>`;
  }

  return html;
}

// --- Template 2 Generator: Modern Azure (Colored Grid) ---
function generateModernTemplate() {
  // Sidebar Contents
  let sidebarHtml = `
    <div class="sidebar">
      <div class="sidebar-header">
        <div class="sidebar-name">${resumeData.fullname || 'Your Name'}</div>
        <div class="sidebar-title">${resumeData.jobtitle || 'Professional Title'}</div>
      </div>
  `;

  // Contact Info
  sidebarHtml += `
    <div class="sidebar-section">
      <div class="sidebar-section-title">Contact</div>
      <ul class="contact-list">
  `;
  if (resumeData.email) sidebarHtml += `<li><i class="fa-regular fa-envelope"></i> ${resumeData.email}</li>`;
  if (resumeData.phone) sidebarHtml += `<li><i class="fa-solid fa-phone"></i> ${resumeData.phone}</li>`;
  if (resumeData.location) sidebarHtml += `<li><i class="fa-solid fa-location-dot"></i> ${resumeData.location}</li>`;
  if (resumeData.website) sidebarHtml += `<li><i class="fa-solid fa-globe"></i> ${resumeData.website}</li>`;
  if (resumeData.linkedin) sidebarHtml += `<li><i class="fa-brands fa-linkedin"></i> ${resumeData.linkedin}</li>`;
  if (resumeData.github) sidebarHtml += `<li><i class="fa-brands fa-github"></i> ${resumeData.github}</li>`;
  sidebarHtml += `</ul></div>`;

  // Skills Tags
  if (resumeData.skills) {
    const skillArr = resumeData.skills.split(',').map(s => s.trim()).filter(s => s.length > 0);
    sidebarHtml += `
      <div class="sidebar-section">
        <div class="sidebar-section-title">Skills</div>
        <div class="skills-tags">
          ${skillArr.map(s => `<span class="skill-tag">${s}</span>`).join('')}
        </div>
      </div>
    `;
  }

  // Languages
  if (resumeData.languages) {
    const langArr = resumeData.languages.split(',').map(l => l.trim()).filter(l => l.length > 0);
    sidebarHtml += `
      <div class="sidebar-section">
        <div class="sidebar-section-title">Languages</div>
        <div class="sidebar-list">
          ${langArr.map(l => `<div>• ${l}</div>`).join('')}
        </div>
      </div>
    `;
  }

  sidebarHtml += `</div>`; // Close sidebar

  // Main Column Contents
  let mainHtml = `
    <div class="main-content">
  `;

  // Summary
  if (resumeData.summary) {
    mainHtml += `
      <div class="main-section">
        <div class="main-section-title"><i class="fa-solid fa-circle-user"></i> Profile</div>
        <div class="resume-summary">${resumeData.summary}</div>
      </div>
    `;
  }

  // Experience Timeline
  if (resumeData.experiences.length > 0) {
    mainHtml += `
      <div class="main-section">
        <div class="main-section-title"><i class="fa-solid fa-briefcase"></i> Experience</div>
        <div class="timeline">
    `;
    resumeData.experiences.forEach(exp => {
      if (!exp.title && !exp.company && !exp.dates && !exp.description) return;
      mainHtml += `
        <div class="timeline-item">
          <div class="timeline-date">${exp.dates || 'Dates'}</div>
          <div class="timeline-details">
            <div class="timeline-role">${exp.title || 'Role'}</div>
            <div class="timeline-company">${exp.company || 'Company'}</div>
            ${exp.description ? `<div class="timeline-desc">${exp.description}</div>` : ''}
          </div>
        </div>
      `;
    });
    mainHtml += `</div></div>`;
  }

  // Education Timeline
  if (resumeData.education.length > 0) {
    mainHtml += `
      <div class="main-section">
        <div class="main-section-title"><i class="fa-solid fa-graduation-cap"></i> Education</div>
        <div class="timeline">
    `;
    resumeData.education.forEach(edu => {
      if (!edu.degree && !edu.school && !edu.dates && !edu.description) return;
      mainHtml += `
        <div class="timeline-item">
          <div class="timeline-date">${edu.dates || 'Dates'}</div>
          <div class="timeline-details">
            <div class="timeline-role">${edu.degree || 'Degree'}</div>
            <div class="timeline-company">${edu.school || 'Institution'}</div>
            ${edu.description ? `<div class="timeline-desc">${edu.description}</div>` : ''}
          </div>
        </div>
      `;
    });
    mainHtml += `</div></div>`;
  }

  // Projects
  if (resumeData.projects.length > 0) {
    mainHtml += `
      <div class="main-section">
        <div class="main-section-title"><i class="fa-solid fa-folder-open"></i> Projects</div>
        <div class="projects-grid">
    `;
    resumeData.projects.forEach(proj => {
      if (!proj.name && !proj.tech && !proj.link && !proj.description) return;
      mainHtml += `
        <div class="project-item">
          <div class="project-title-row">
            <span class="project-name">${proj.name || 'Project Name'}</span>
            ${proj.tech ? `<span class="project-tech">${proj.tech}</span>` : ''}
          </div>
          ${proj.link ? `<a href="https://${proj.link}" target="_blank" class="project-link"><i class="fa-solid fa-link"></i> ${proj.link}</a>` : ''}
          ${proj.description ? `<div class="project-desc">${proj.description}</div>` : ''}
        </div>
      `;
    });
    mainHtml += `</div></div>`;
  }

  // Certifications (If present)
  if (resumeData.certifications) {
    const certArr = resumeData.certifications.split(',').map(c => c.trim()).filter(c => c.length > 0);
    mainHtml += `
      <div class="main-section">
        <div class="main-section-title"><i class="fa-solid fa-medal"></i> Certifications</div>
        <div class="sidebar-list" style="color: #334155; font-size: 8.5pt;">
          ${certArr.map(c => `<div><i class="fa-solid fa-circle-check" style="color: #2563eb; margin-right: 6px;"></i> ${c}</div>`).join('')}
        </div>
      </div>
    `;
  }

  mainHtml += `</div>`; // Close main content

  return `<div class="template-modern-inner">${sidebarHtml}${mainHtml}</div>`;
}

// --- Dynamic Input Builders: Experience ---
function addExperienceItem(data = { id: '', title: '', company: '', dates: '', description: '' }) {
  const list = document.getElementById('experience-list');
  const id = data.id || `exp-${Date.now()}`;
  
  // Create object in state if it's new
  if (!data.id) {
    const newExp = { id, title: '', company: '', dates: '', description: '' };
    resumeData.experiences.push(newExp);
    saveData();
  }

  const container = document.createElement('div');
  container.className = 'dynamic-item';
  container.id = `item-${id}`;
  container.innerHTML = `
    <div class="dynamic-item-header">
      <span class="dynamic-item-title">Experience Block</span>
      <div class="dynamic-item-actions">
        <button type="button" class="btn-action-small danger" onclick="removeExperience('${id}')" title="Delete"><i class="fa-solid fa-trash-can"></i></button>
      </div>
    </div>
    <div class="form-grid">
      <div class="form-group">
        <label>Job Title</label>
        <input type="text" value="${data.title}" placeholder="e.g. Lead Engineer" oninput="updateExperience('${id}', 'title', this.value)">
      </div>
      <div class="form-group">
        <label>Dates</label>
        <input type="text" value="${data.dates}" placeholder="e.g. Jan 2023 - Present" oninput="updateExperience('${id}', 'dates', this.value)">
      </div>
      <div class="form-group col-span-2">
        <label>Company / Location</label>
        <input type="text" value="${data.company}" placeholder="e.g. Google LLC, Mountain View" oninput="updateExperience('${id}', 'company', this.value)">
      </div>
      <div class="form-group col-span-2">
        <label>Description</label>
        <textarea rows="3" placeholder="Bullet points detailing achievements..." oninput="updateExperience('${id}', 'description', this.value)">${data.description}</textarea>
      </div>
    </div>
  `;
  list.appendChild(container);
  renderResume();
}

function updateExperience(id, field, value) {
  const index = resumeData.experiences.findIndex(item => item.id === id);
  if (index !== -1) {
    resumeData.experiences[index][field] = value;
    renderResume();
    saveData();
  }
}

window.removeExperience = function(id) {
  const element = document.getElementById(`item-${id}`);
  if (element) element.remove();
  resumeData.experiences = resumeData.experiences.filter(item => item.id !== id);
  renderResume();
  saveData();
};

// --- Dynamic Input Builders: Education ---
function addEducationItem(data = { id: '', degree: '', school: '', dates: '', description: '' }) {
  const list = document.getElementById('education-list');
  const id = data.id || `edu-${Date.now()}`;
  
  if (!data.id) {
    const newEdu = { id, degree: '', school: '', dates: '', description: '' };
    resumeData.education.push(newEdu);
    saveData();
  }

  const container = document.createElement('div');
  container.className = 'dynamic-item';
  container.id = `item-${id}`;
  container.innerHTML = `
    <div class="dynamic-item-header">
      <span class="dynamic-item-title">Education Block</span>
      <div class="dynamic-item-actions">
        <button type="button" class="btn-action-small danger" onclick="removeEducation('${id}')" title="Delete"><i class="fa-solid fa-trash-can"></i></button>
      </div>
    </div>
    <div class="form-grid">
      <div class="form-group">
        <label>Degree / Field of Study</label>
        <input type="text" value="${data.degree}" placeholder="e.g. B.S. in Computer Science" oninput="updateEducation('${id}', 'degree', this.value)">
      </div>
      <div class="form-group">
        <label>Dates</label>
        <input type="text" value="${data.dates}" placeholder="e.g. 2018 - 2022" oninput="updateEducation('${id}', 'dates', this.value)">
      </div>
      <div class="form-group col-span-2">
        <label>School / University</label>
        <input type="text" value="${data.school}" placeholder="e.g. Stanford University" oninput="updateEducation('${id}', 'school', this.value)">
      </div>
      <div class="form-group col-span-2">
        <label>Description / GPA</label>
        <textarea rows="2" placeholder="Relevant coursework, honors, GPA..." oninput="updateEducation('${id}', 'description', this.value)">${data.description}</textarea>
      </div>
    </div>
  `;
  list.appendChild(container);
  renderResume();
}

function updateEducation(id, field, value) {
  const index = resumeData.education.findIndex(item => item.id === id);
  if (index !== -1) {
    resumeData.education[index][field] = value;
    renderResume();
    saveData();
  }
}

window.removeEducation = function(id) {
  const element = document.getElementById(`item-${id}`);
  if (element) element.remove();
  resumeData.education = resumeData.education.filter(item => item.id !== id);
  renderResume();
  saveData();
};

// --- Dynamic Input Builders: Projects ---
function addProjectItem(data = { id: '', name: '', tech: '', link: '', description: '' }) {
  const list = document.getElementById('project-list');
  const id = data.id || `proj-${Date.now()}`;
  
  if (!data.id) {
    const newProj = { id, name: '', tech: '', link: '', description: '' };
    resumeData.projects.push(newProj);
    saveData();
  }

  const container = document.createElement('div');
  container.className = 'dynamic-item';
  container.id = `item-${id}`;
  container.innerHTML = `
    <div class="dynamic-item-header">
      <span class="dynamic-item-title">Project Block</span>
      <div class="dynamic-item-actions">
        <button type="button" class="btn-action-small danger" onclick="removeProject('${id}')" title="Delete"><i class="fa-solid fa-trash-can"></i></button>
      </div>
    </div>
    <div class="form-grid">
      <div class="form-group">
        <label>Project Name</label>
        <input type="text" value="${data.name}" placeholder="e.g. E-Commerce Platform" oninput="updateProject('${id}', 'name', this.value)">
      </div>
      <div class="form-group">
        <label>Technologies Used</label>
        <input type="text" value="${data.tech}" placeholder="e.g. Next.js, Redux, Stripe" oninput="updateProject('${id}', 'tech', this.value)">
      </div>
      <div class="form-group col-span-2">
        <label>Project URL</label>
        <input type="text" value="${data.link}" placeholder="e.g. github.com/user/project" oninput="updateProject('${id}', 'link', this.value)">
      </div>
      <div class="form-group col-span-2">
        <label>Description</label>
        <textarea rows="3" placeholder="Brief outline of project goals and achievements..." oninput="updateProject('${id}', 'description', this.value)">${data.description}</textarea>
      </div>
    </div>
  `;
  list.appendChild(container);
  renderResume();
}

function updateProject(id, field, value) {
  const index = resumeData.projects.findIndex(item => item.id === id);
  if (index !== -1) {
    resumeData.projects[index][field] = value;
    renderResume();
    saveData();
  }
}

window.removeProject = function(id) {
  const element = document.getElementById(`item-${id}`);
  if (element) element.remove();
  resumeData.projects = resumeData.projects.filter(item => item.id !== id);
  renderResume();
  saveData();
};

// --- Storage Controls ---
function saveData() {
  try {
    localStorage.setItem('resubuild_pro_data', JSON.stringify(resumeData));
  } catch (e) {
    console.warn("localStorage is not accessible (e.g. sandbox or security limits). Custom data will not persist.", e);
  }
}

function loadData() {
  console.log("ResuBuild Pro: Loading state from localStorage...");
  let raw = null;
  try {
    raw = localStorage.getItem('resubuild_pro_data');
  } catch (e) {
    console.warn("localStorage is not accessible (e.g. sandbox or security limits).", e);
  }
  
  if (raw) {
    try {
      const parsed = JSON.parse(raw);
      resumeData = { ...resumeData, ...parsed };
      
      // Strict array validation
      resumeData.experiences = Array.isArray(resumeData.experiences) ? resumeData.experiences : [];
      resumeData.education = Array.isArray(resumeData.education) ? resumeData.education : [];
      resumeData.projects = Array.isArray(resumeData.projects) ? resumeData.projects : [];
      
      // Populate standard fields
      document.getElementById('input-fullname').value = resumeData.fullname || '';
      document.getElementById('input-jobtitle').value = resumeData.jobtitle || '';
      document.getElementById('input-email').value = resumeData.email || '';
      document.getElementById('input-phone').value = resumeData.phone || '';
      document.getElementById('input-location').value = resumeData.location || '';
      document.getElementById('input-website').value = resumeData.website || '';
      document.getElementById('input-linkedin').value = resumeData.linkedin || '';
      document.getElementById('input-github').value = resumeData.github || '';
      document.getElementById('input-summary').value = resumeData.summary || '';
      document.getElementById('input-skills').value = resumeData.skills || '';
      document.getElementById('input-certifications').value = resumeData.certifications || '';
      document.getElementById('input-languages').value = resumeData.languages || '';
      
      // Clear dynamic lists first
      document.getElementById('experience-list').innerHTML = '';
      document.getElementById('education-list').innerHTML = '';
      document.getElementById('project-list').innerHTML = '';

      // Populate dynamic lists
      resumeData.experiences.forEach(e => addExperienceItem(e));
      resumeData.education.forEach(e => addEducationItem(e));
      resumeData.projects.forEach(e => addProjectItem(e));

      // Active template picker class
      document.querySelectorAll('.template-option').forEach(el => {
        el.classList.toggle('active', el.dataset.template === resumeData.activeTemplate);
      });

      renderResume();
    } catch (e) {
      console.error("Error loading localStorage data, using defaults.", e);
      loadSampleData();
    }
  } else {
    // If first load, display sample data as a nice default
    loadSampleData();
  }
}

// --- Sample Data Loader ---
function loadSampleData() {
  console.log("ResuBuild Pro: Populating sample data...");
  resumeData = JSON.parse(JSON.stringify(SAMPLE_DATA));
  
  // Set Inputs
  document.getElementById('input-fullname').value = resumeData.fullname;
  document.getElementById('input-jobtitle').value = resumeData.jobtitle;
  document.getElementById('input-email').value = resumeData.email;
  document.getElementById('input-phone').value = resumeData.phone;
  document.getElementById('input-location').value = resumeData.location;
  document.getElementById('input-website').value = resumeData.website;
  document.getElementById('input-linkedin').value = resumeData.linkedin;
  document.getElementById('input-github').value = resumeData.github;
  document.getElementById('input-summary').value = resumeData.summary;
  document.getElementById('input-skills').value = resumeData.skills;
  document.getElementById('input-certifications').value = resumeData.certifications;
  document.getElementById('input-languages').value = resumeData.languages;

  // Clear & Rebuild Dynamic Lists
  document.getElementById('experience-list').innerHTML = '';
  document.getElementById('education-list').innerHTML = '';
  document.getElementById('project-list').innerHTML = '';

  resumeData.experiences.forEach(exp => addExperienceItem(exp));
  resumeData.education.forEach(edu => addEducationItem(edu));
  resumeData.projects.forEach(proj => addProjectItem(proj));

  // Toggle template active selector state
  document.querySelectorAll('.template-option').forEach(el => {
    el.classList.toggle('active', el.dataset.template === resumeData.activeTemplate);
  });

  renderResume();
  saveData();
}

// --- Clear Form Logic ---
function clearForm() {
  if (confirm("Are you sure you want to clear all your resume entries? This cannot be undone.")) {
    resumeData = {
      activeTemplate: resumeData.activeTemplate, // keep template
      fullname: '',
      jobtitle: '',
      email: '',
      phone: '',
      location: '',
      website: '',
      linkedin: '',
      github: '',
      summary: '',
      experiences: [],
      education: [],
      projects: [],
      skills: '',
      certifications: '',
      languages: ''
    };

    // Reset standard fields
    document.querySelectorAll('.control-panel input, .control-panel textarea').forEach(el => {
      el.value = '';
    });

    // Clear dynamic lists
    document.getElementById('experience-list').innerHTML = '';
    document.getElementById('education-list').innerHTML = '';
    document.getElementById('project-list').innerHTML = '';

    renderResume();
    saveData();
  }
}

// --- PDF Downloading Logic (html2pdf.js) ---
function downloadPDF() {
  const element = document.getElementById('resume-preview-container');
  if (!element) return;

  // Save current zoom state
  const prevScale = zoomScale;
  
  // Set zoom to exactly 1.0 so html2pdf captures at natural pixels, preventing rendering artifacts
  zoomScale = 1.0;
  applyZoom();

  // Create loading indicator state on button
  const downloadBtn = document.getElementById('btn-download');
  const originalText = downloadBtn.innerHTML;
  downloadBtn.disabled = true;
  downloadBtn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Generating PDF...`;

  // Filename formatting
  const formattedName = (resumeData.fullname || 'Resume')
    .trim()
    .replace(/\s+/g, '_');
  const filename = `${formattedName}_Resume.pdf`;

  // html2pdf parameters
  const opt = {
    margin: 0,
    filename: filename,
    image: { type: 'jpeg', quality: 0.98 },
    html2canvas: { 
      scale: 2, 
      useCORS: true,
      letterRendering: true,
      scrollX: 0,
      scrollY: 0
    },
    jsPDF: { 
      unit: 'mm', 
      format: 'a4', 
      orientation: 'portrait' 
    }
  };

  // Perform Generation
  html2pdf().from(element).set(opt).save().then(() => {
    // Restore state
    zoomScale = prevScale;
    applyZoom();
    downloadBtn.disabled = false;
    downloadBtn.innerHTML = originalText;
  }).catch(err => {
    console.error("PDF generation failed:", err);
    alert("An error occurred during PDF generation. Please try again.");
    
    // Restore state
    zoomScale = prevScale;
    applyZoom();
    downloadBtn.disabled = false;
    downloadBtn.innerHTML = originalText;
  });
}
