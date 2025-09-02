// Sample data from the provided template
const sampleData = {
  personalInfo: {
    fullName: "Shashank Halanur Veeresh Kumar",
    phone: "(774) 503-5675",
    email: "shashank.halanur@gmail.com",
    linkedin: "GitHub • LinkedIn Profile",
    location: "San Gabriel, CA",
    summary: "Full Stack Developer with proven expertise in architecting and delivering responsive web applications from database design to user interface implementation. Excels in building scalable solutions across entire technology stack, with hands-on experience in modern frontend frameworks, robust backend services, and cloud infrastructure. Successful in optimizing application performance, implementing CI/CD pipelines, and reducing operational costs while maintaining high code quality. Track record of guiding development teams, modernizing legacy systems, and delivering accessible, user-centric applications in fast-paced startup environments."
  },
  education: [
    {
      id: 1,
      degree: "Master's, Computer Science",
      institution: "University of Massachusetts – Dartmouth, MA",
      endDate: "2024-08"
    },
    {
      id: 2,
      degree: "Bachelor's, Electronics Engineering",
      institution: "Siddaganga Institute of Technology – Tumkur, India",
      endDate: "2020-05"
    }
  ],
  experience: [
    {
      id: 1,
      position: "Senior Software Developer",
      company: "One Community Global – San Gabriel, CA",
      startDate: "2024-10",
      current: true,
      description: [
        "Acquire and broaden leadership capabilities by completing Manager-in-Training program focused on team leadership and Agile practices, including conducting stand-ups, code reviews, and facilitating team collaboration.",
        "Architected and delivered a personalized dashboard and notification system using React, TypeScript, and Node.js APIs, increasing user engagement by 15% through intuitive UX and thorough testing.",
        "Reduced deployment issues by 30% by leading the migration from CircleCI to GitHub Actions, streamlining CI/CD workflows and improving overall pipeline reliability.",
        "Optimized image upload and delivery pipeline using Azure Blob Storage and Azure CDN, cutting image load times by 60% and supporting a 3x increase in traffic without performance degradation."
      ]
    },
    {
      id: 2,
      position: "Full Stack Developer/ Teaching Assistant",
      company: "University of Massachusetts – Dartmouth, North Dartmouth, MA",
      startDate: "2023-01",
      endDate: "2024-05",
      current: false,
      description: [
        "Mentored 300+ students across 4 tech-focused university courses by creating instructional projects, leading practical sessions, and reviewing final deliverables for accuracy and technical quality.",
        "Delivered lectures and hands-on sessions to over 70 students on HTML, CSS, JavaScript, and React as part of a Web Development course, reinforcing core concepts through example projects and evaluating final submissions.",
        "Enhanced the performance of a university library application, reducing page load times by 35% and improving search query execution speed by 50%, resulting in significantly faster and smoother user experience for over 5,000 students and staff."
      ]
    },
    {
      id: 3,
      position: "Associate Full Stack Developer",
      company: "Accenture – Remote",
      startDate: "2020-11",
      endDate: "2022-01",
      current: false,
      description: [
        "Built, tested, and configured software applications based on business requirements. Collaborated with cross-functional teams to understand business needs, participated in peer reviews, and took ownership of successful implementation of solutions.",
        "Improved application performance by 20%, reducing page load times and enhancing interaction responsiveness by building and optimizing a scalable e-commerce platform using React, Redux, TypeScript, and GraphQL.",
        "Enhanced deployment speed by 25% and optimized workflow efficiency by implementing Docker and Jenkins for CI/CD pipelines in a Python based microservices architecture, enabling automated testing and zero-downtime releases."
      ]
    },
    {
      id: 4,
      position: "Junior Software Developer",
      company: "OpenTurf Technologies – Remote",
      startDate: "2019-10",
      endDate: "2020-10",
      current: false,
      description: [
        "Shortened development cycles by 20% by adapting to TypeScript and MongoDB in a fast-paced startup, building production-ready chatbots with real-time interaction features for a web service.",
        "Integrated multiple CRM workflows into the chatbot system, streamlining customer interactions and reducing manual follow-ups by 50%."
      ]
    },
    {
      id: 5,
      position: "Intern",
      company: "Apsis Solutions – Bengaluru, IN",
      startDate: "2019-05",
      endDate: "2020-08",
      current: false,
      description: [
        "Developed responsive, user-friendly web interfaces using HTML, CSS, and JavaScript, ensuring cross-browser compatibility."
      ]
    }
  ],
  projects: [
    {
      id: 1,
      name: "Ai-Tutor",
      tagline: "Personal Project",
      startDate: "2025-02",
      current: true,
      description: [
        "Engineered a full-stack AI-powered web tool for learning JavaScript, leveraging Large Language Models (LLMs) to provide instant, context-aware feedback. Utilized prompt engineering to refine AI responses for educational accuracy. Architected the backend with a vector database to manage and retrieve code examples efficiently, enabling over 500 users to receive instant feedback and learn 30% faster."
      ]
    },
    {
      id: 2,
      name: "FairShare (Bill Splitting App)",
      tagline: "Personal Project",
      startDate: "2024-04",
      endDate: "2024-08",
      current: false,
      description: [
        "Built a cross-platform mobile app used by 300+ active users to split over $10,000 in expenses, reducing group payment disputes by 40% according to user surveys."
      ]
    },
    {
      id: 3,
      name: "Recipe-Diary (Recipe Sharing Platform)",
      tagline: "Personal Project",
      startDate: "2023-03",
      endDate: "2023-05",
      current: false,
      description: [
        "Designed and launched a full-stack web application that enabled 2000+ users to browse, contribute, and organize more than 1,000 recipes, increasing meal-planning engagement by 25% in three months."
      ]
    }
  ]
};

// Application state
let resumeData = JSON.parse(JSON.stringify(sampleData)); // Deep clone sample data
let nextId = 1000; // Start IDs high to avoid conflicts

// Date formatting function (matches the template)
function formatDate(dateString) {
  if (!dateString) return '';
  const date = new Date(dateString + '-01');
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short' });
}

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
  initializeNavigation();
  initializeEditor();
  renderPreview();
});

// Navigation Management
function initializeNavigation() {
  const editorTab = document.getElementById('editorTab');
  const previewTab = document.getElementById('previewTab');
  const editorView = document.getElementById('editorView');
  const previewView = document.getElementById('previewView');

  editorTab.addEventListener('click', () => {
    switchTab('editor');
  });

  previewTab.addEventListener('click', () => {
    switchTab('preview');
  });

  function switchTab(view) {
    // Remove active classes from all tabs and views
    editorTab.classList.remove('active');
    previewTab.classList.remove('active');
    editorView.classList.remove('active');
    previewView.classList.remove('active');

    if (view === 'editor') {
      editorTab.classList.add('active');
      editorView.classList.add('active');
    } else {
      previewTab.classList.add('active');
      previewView.classList.add('active');
      renderPreview(); // Update preview when switching to it
    }
  }
}

// Editor Initialization
function initializeEditor() {
  setupPersonalInfoEditor();
  setupEducationEditor();
  setupExperienceEditor();
  setupProjectsEditor();
  setupPDFDownload();
}

// Personal Information Editor
function setupPersonalInfoEditor() {
  const fields = ['fullName', 'phone', 'email', 'linkedin', 'location'];
  
  fields.forEach(field => {
    const element = document.getElementById(field);
    if (element) {
      element.value = resumeData.personalInfo[field] || '';
      
      // Use both input and change events for better responsiveness
      element.addEventListener('input', (e) => {
        resumeData.personalInfo[field] = e.target.value;
        renderPreview();
      });
      
      element.addEventListener('change', (e) => {
        resumeData.personalInfo[field] = e.target.value;
        renderPreview();
      });
    }
  });
}

// Education Editor
function setupEducationEditor() {
  const addButton = document.getElementById('addEducation');
  const container = document.getElementById('educationList');

  addButton.addEventListener('click', () => {
    const newEducation = {
      id: nextId++,
      degree: '',
      institution: '',
      endDate: ''
    };
    resumeData.education.push(newEducation);
    renderEducationList();
    renderPreview();
  });

  renderEducationList();

  function renderEducationList() {
    container.innerHTML = '';
    resumeData.education.forEach((edu, index) => {
      const item = createEducationItem(edu, index);
      container.appendChild(item);
    });
  }

  function createEducationItem(edu, index) {
    const div = document.createElement('div');
    div.className = 'dynamic-item fade-in';
    div.innerHTML = `
      <button class="remove-btn" onclick="removeEducation(${index})">Remove</button>
      <div class="dynamic-item-header">
        <span class="dynamic-item-title">Education ${index + 1}</span>
      </div>
      <div class="form-group">
        <label class="form-label">Degree</label>
        <input type="text" class="form-control" value="${edu.degree}" 
               onchange="updateEducation(${index}, 'degree', this.value)"
               oninput="updateEducation(${index}, 'degree', this.value)">
      </div>
      <div class="form-group">
        <label class="form-label">Institution</label>
        <input type="text" class="form-control" value="${edu.institution}" 
               onchange="updateEducation(${index}, 'institution', this.value)"
               oninput="updateEducation(${index}, 'institution', this.value)">
      </div>
      <div class="form-group">
        <label class="form-label">End Date</label>
        <input type="month" class="form-control" value="${edu.endDate}" 
               onchange="updateEducation(${index}, 'endDate', this.value)">
      </div>
    `;
    return div;
  }

  // Make functions globally accessible
  window.updateEducation = function(index, field, value) {
    if (resumeData.education[index]) {
      resumeData.education[index][field] = value;
      renderPreview();
    }
  };

  window.removeEducation = function(index) {
    resumeData.education.splice(index, 1);
    renderEducationList();
    renderPreview();
  };
}

// Experience Editor
function setupExperienceEditor() {
  const addButton = document.getElementById('addExperience');
  const container = document.getElementById('experienceList');

  addButton.addEventListener('click', () => {
    const newExperience = {
      id: nextId++,
      position: '',
      company: '',
      startDate: '',
      endDate: '',
      current: false,
      description: []
    };
    resumeData.experience.push(newExperience);
    renderExperienceList();
    renderPreview();
  });

  renderExperienceList();

  function renderExperienceList() {
    container.innerHTML = '';
    resumeData.experience.forEach((exp, index) => {
      const item = createExperienceItem(exp, index);
      container.appendChild(item);
    });
  }

  function createExperienceItem(exp, index) {
    const div = document.createElement('div');
    div.className = 'dynamic-item fade-in';
    div.innerHTML = `
      <button class="remove-btn" onclick="removeExperience(${index})">Remove</button>
      <div class="dynamic-item-header">
        <span class="dynamic-item-title">Experience ${index + 1}</span>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label class="form-label">Position</label>
          <input type="text" class="form-control" value="${exp.position}" 
                 onchange="updateExperience(${index}, 'position', this.value)"
                 oninput="updateExperience(${index}, 'position', this.value)">
        </div>
        <div class="form-group">
          <label class="form-label">Company</label>
          <input type="text" class="form-control" value="${exp.company}" 
                 onchange="updateExperience(${index}, 'company', this.value)"
                 oninput="updateExperience(${index}, 'company', this.value)">
        </div>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label class="form-label">Start Date</label>
          <input type="month" class="form-control" value="${exp.startDate}" 
                 onchange="updateExperience(${index}, 'startDate', this.value)">
        </div>
        <div class="form-group">
          <label class="form-label">End Date</label>
          <input type="month" class="form-control" value="${exp.endDate}" 
                 onchange="updateExperience(${index}, 'endDate', this.value)" ${exp.current ? 'disabled' : ''}>
        </div>
      </div>
      <div class="checkbox-wrapper">
        <input type="checkbox" id="current_${index}" ${exp.current ? 'checked' : ''} 
               onchange="updateExperience(${index}, 'current', this.checked)">
        <label for="current_${index}">Current Position</label>
      </div>
      <div class="form-group">
        <label class="form-label">Description (one bullet point per line)</label>
        <textarea class="form-control" rows="4" 
                  onchange="updateExperienceDescription(${index}, this.value)"
                  oninput="updateExperienceDescription(${index}, this.value)">${exp.description.join('\n')}</textarea>
      </div>
    `;
    return div;
  }

  window.updateExperience = function(index, field, value) {
    if (resumeData.experience[index]) {
      resumeData.experience[index][field] = value;
      
      if (field === 'current') {
        const endDateInput = document.querySelector(`#experienceList .dynamic-item:nth-child(${index + 1}) input[type="month"]:last-of-type`);
        if (endDateInput) {
          endDateInput.disabled = value;
          if (value) {
            resumeData.experience[index].endDate = '';
            endDateInput.value = '';
          }
        }
      }
      
      renderPreview();
    }
  };

  window.updateExperienceDescription = function(index, value) {
    if (resumeData.experience[index]) {
      resumeData.experience[index].description = value.split('\n').filter(line => line.trim());
      renderPreview();
    }
  };

  window.removeExperience = function(index) {
    resumeData.experience.splice(index, 1);
    renderExperienceList();
    renderPreview();
  };
}

// Projects Editor
function setupProjectsEditor() {
  const addButton = document.getElementById('addProject');
  const container = document.getElementById('projectsList');

  addButton.addEventListener('click', () => {
    const newProject = {
      id: nextId++,
      name: '',
      tagline: '',
      startDate: '',
      endDate: '',
      current: false,
      description: []
    };
    resumeData.projects.push(newProject);
    renderProjectsList();
    renderPreview();
  });

  renderProjectsList();

  function renderProjectsList() {
    container.innerHTML = '';
    resumeData.projects.forEach((proj, index) => {
      const item = createProjectItem(proj, index);
      container.appendChild(item);
    });
  }

  function createProjectItem(proj, index) {
    const div = document.createElement('div');
    div.className = 'dynamic-item fade-in';
    div.innerHTML = `
      <button class="remove-btn" onclick="removeProject(${index})">Remove</button>
      <div class="dynamic-item-header">
        <span class="dynamic-item-title">Project ${index + 1}</span>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label class="form-label">Project Name</label>
          <input type="text" class="form-control" value="${proj.name}" 
                 onchange="updateProject(${index}, 'name', this.value)"
                 oninput="updateProject(${index}, 'name', this.value)">
        </div>
        <div class="form-group">
          <label class="form-label">Tagline</label>
          <input type="text" class="form-control" value="${proj.tagline}" 
                 onchange="updateProject(${index}, 'tagline', this.value)"
                 oninput="updateProject(${index}, 'tagline', this.value)">
        </div>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label class="form-label">Start Date</label>
          <input type="month" class="form-control" value="${proj.startDate}" 
                 onchange="updateProject(${index}, 'startDate', this.value)">
        </div>
        <div class="form-group">
          <label class="form-label">End Date</label>
          <input type="month" class="form-control" value="${proj.endDate}" 
                 onchange="updateProject(${index}, 'endDate', this.value)" ${proj.current ? 'disabled' : ''}>
        </div>
      </div>
      <div class="checkbox-wrapper">
        <input type="checkbox" id="current_proj_${index}" ${proj.current ? 'checked' : ''} 
               onchange="updateProject(${index}, 'current', this.checked)">
        <label for="current_proj_${index}">Current Project</label>
      </div>
      <div class="form-group">
        <label class="form-label">Description (one bullet point per line)</label>
        <textarea class="form-control" rows="3" 
                  onchange="updateProjectDescription(${index}, this.value)"
                  oninput="updateProjectDescription(${index}, this.value)">${proj.description.join('\n')}</textarea>
      </div>
    `;
    return div;
  }

  window.updateProject = function(index, field, value) {
    if (resumeData.projects[index]) {
      resumeData.projects[index][field] = value;
      
      if (field === 'current') {
        const endDateInput = document.querySelector(`#projectsList .dynamic-item:nth-child(${index + 1}) input[type="month"]:last-of-type`);
        if (endDateInput) {
          endDateInput.disabled = value;
          if (value) {
            resumeData.projects[index].endDate = '';
            endDateInput.value = '';
          }
        }
      }
      
      renderPreview();
    }
  };

  window.updateProjectDescription = function(index, value) {
    if (resumeData.projects[index]) {
      resumeData.projects[index].description = value.split('\n').filter(line => line.trim());
      renderPreview();
    }
  };

  window.removeProject = function(index) {
    resumeData.projects.splice(index, 1);
    renderProjectsList();
    renderPreview();
  };
}

// Preview Rendering
function renderPreview() {
  renderPersonalInfo();
  renderEducationPreview();
  renderExperiencePreview();
  renderProjectsPreview();
}

function renderPersonalInfo() {
  const nameEl = document.getElementById('previewName');
  const contactEl = document.getElementById('previewContact');
  const linkedinEl = document.getElementById('previewLinkedIn');

  if (nameEl) nameEl.textContent = resumeData.personalInfo.fullName || 'Full Name';
  if (contactEl) contactEl.textContent = `${resumeData.personalInfo.email || 'email@example.com'} • ${resumeData.personalInfo.phone || '(555) 123-4567'}`;
  if (linkedinEl) linkedinEl.textContent = resumeData.personalInfo.linkedin || 'GitHub • LinkedIn Profile';
}

function renderExperiencePreview() {
  const page1Container = document.getElementById('previewExperiencePage1');
  const page2Container = document.getElementById('previewExperiencePage2');

  if (!page1Container || !page2Container) return;

  // Natural overflow approach: put ALL experience on page 1, let CSS handle page breaks
  const allExperience = resumeData.experience.map(createExperiencePreview).join('');
  page1Container.innerHTML = allExperience;
  page2Container.innerHTML = ''; // Page 2 will be filled by natural overflow
}





function createExperiencePreview(exp) {
  const endDate = exp.current ? 'Present' : formatDate(exp.endDate);
  const bullets = exp.description.map(desc => 
    `<li><span class="bullet">•</span><span class="text">${desc}</span></li>`
  ).join('');

  return `
    <div class="resume-item">
      <div class="resume-item-header">
        <div class="resume-item-title">
          <span class="title">${exp.position}</span> at ${exp.company}
        </div>
        <div class="resume-item-date">
          ${formatDate(exp.startDate)} to ${endDate}
        </div>
      </div>
      <ul class="resume-item-description">
        ${bullets}
      </ul>
    </div>
  `;
}

function renderProjectsPreview() {
  const container = document.getElementById('previewProjects');
  if (!container) return;
  
  container.innerHTML = resumeData.projects.map(createProjectPreview).join('');
}

function createProjectPreview(proj) {
  const endDate = proj.current ? 'Present' : formatDate(proj.endDate);
  const bullets = proj.description.map(desc => 
    `<li><span class="bullet">•</span><span class="text">${desc}</span></li>`
  ).join('');

  return `
    <div class="resume-item">
      <div class="resume-item-header">
        <div class="resume-item-title">
          <span class="title">${proj.name}</span> | ${proj.tagline}
        </div>
        <div class="resume-item-date">
          ${formatDate(proj.startDate)} to ${endDate}
        </div>
      </div>
      <ul class="resume-item-description">
        ${bullets}
      </ul>
    </div>
  `;
}

function renderEducationPreview() {
  const page1Container = document.getElementById('previewEducationPage1');
  if (!page1Container) return;
  
  page1Container.innerHTML = resumeData.education.map(createEducationPreview).join('');
}

function createEducationPreview(edu) {
  return `
    <div class="resume-item education-item">
      <div class="resume-item-header">
        <div class="resume-item-title">
          <span>${edu.degree}</span>${edu.institution ? ` | ${edu.institution}` : ''}
        </div>
        <div class="resume-item-date">
          ${formatDate(edu.endDate)}
        </div>
      </div>
    </div>
  `;
}

// PDF Download
function setupPDFDownload() {
  const downloadButton = document.getElementById('downloadPDF');
  const printButton = document.getElementById('printResume');
  const testButton = document.getElementById('testLibraries');
  
  if (downloadButton) {
    downloadButton.addEventListener('click', generatePDF);
  }
  
  if (printButton) {
    printButton.addEventListener('click', () => {
      window.print();
    });
  }
  
  if (testButton) {
    testButton.addEventListener('click', testPDFLibraries);
  }
  
  // Debug: Check if libraries are loaded
  setTimeout(() => {
    if (!window.html2canvas) {
      console.error('html2canvas library not loaded');
    }
    if (!window.jspdf) {
      console.error('jsPDF library not loaded');
    }
    if (window.html2canvas && window.jspdf) {
      console.log('PDF libraries loaded successfully');
    }
  }, 1000);
}

// Helper function to check if canvas is blank
function isCanvasBlank(canvas) {
  const context = canvas.getContext('2d');
  const pixelBuffer = new Uint32Array(
    context.getImageData(0, 0, canvas.width, canvas.height).data.buffer
  );
  return !pixelBuffer.some(color => color !== 0);
}

function testPDFLibraries() {
  let status = 'PDF Library Status:\n\n';
  
  // Test html2canvas
  if (window.html2canvas) {
    status += '✅ html2canvas: Loaded\n';
    status += `   Version: ${window.html2canvas.version || 'Unknown'}\n`;
  } else {
    status += '❌ html2canvas: Not loaded\n';
  }
  
  // Test jsPDF
  if (window.jspdf) {
    status += '✅ jsPDF: Loaded\n';
    try {
      const { jsPDF } = window.jspdf;
      const testPdf = new jsPDF();
      status += '   Test PDF creation: Success\n';
    } catch (e) {
      status += `   Test PDF creation: Failed (${e.message})\n`;
    }
  } else {
    status += '❌ jsPDF: Not loaded\n';
  }
  
  // Test resume pages and content distribution
  const pages = document.querySelectorAll('.resume-page');
  status += `\n📄 Resume pages found: ${pages.length}\n`;
  
  // Show content distribution info (natural overflow approach)
  status += `\n📊 Natural Content Distribution:\n`;
  status += `   Education items: ${resumeData.education.length}\n`;
  status += `   Total experience: ${resumeData.experience.length}\n`;
  status += `   All content flows naturally like Word!\n`;
  status += `   PDF will break pages organically based on content length\n`;
  
  alert(status);
}

async function generatePDF() {
  const button = document.getElementById('downloadPDF');
  const originalText = button.textContent;
  
  try {
    // Show loading state
    button.textContent = '⏳ Generating PDF...';
    button.disabled = true;
    
    // Check if libraries are loaded with more detailed error reporting
    console.log('Checking PDF libraries...');
    console.log('html2canvas:', typeof window.html2canvas);
    console.log('jspdf:', typeof window.jspdf);
    
    if (!window.html2canvas) {
      throw new Error('html2canvas library not loaded. Please check your internet connection and refresh the page.');
    }
    
    if (!window.jspdf) {
      throw new Error('jsPDF library not loaded. Please check your internet connection and refresh the page.');
    }
    
    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF('p', 'mm', 'a4');
    
    // Get all resume pages
    const pages = document.querySelectorAll('.resume-page');
    
    if (pages.length === 0) {
      throw new Error('No resume content found to generate PDF.');
    }
    
    // Try alternative method: create a clean version of the resume for PDF
    await generatePDFWithCleanHTML(pdf, pages, button);
    
    // Download the PDF
    const fileName = `${(resumeData.personalInfo.fullName || 'Resume').replace(/[^a-z0-9]/gi, '_')}_Resume.pdf`;
    pdf.save(fileName);
    
    // Show success message briefly
    button.textContent = '✅ PDF Generated!';
    setTimeout(() => {
      button.textContent = originalText;
    }, 2000);
    
  } catch (error) {
    console.error('Error generating PDF:', error);
    
    // Fallback to print dialog
    const fallbackToPrint = confirm(`PDF generation failed: ${error.message}\n\nWould you like to use the print dialog instead? You can save as PDF from there.`);
    
    if (fallbackToPrint) {
      window.print();
    }
    
    button.textContent = originalText;
  } finally {
    // Reset button state
    button.disabled = false;
  }
}

// Alternative PDF generation with natural overflow (like Word)
async function generatePDFWithCleanHTML(pdf, pages, button) {
  button.textContent = `⏳ Building complete resume content...`;
  
  // Create a single continuous container for all content (natural overflow approach)
  const pdfContainer = document.createElement('div');
  pdfContainer.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 794px;
    background: white;
    z-index: 9999;
    font-family: system-ui, -apple-system, sans-serif;
    font-size: 11pt;
    line-height: 1.4;
    color: black;
    padding: 40px;
    box-sizing: border-box;
  `;
  
  // Build complete resume content in natural order (like the preview)
  const completeContent = buildCompleteResumeContent();
  pdfContainer.appendChild(completeContent);
  
  // Add to DOM temporarily to measure
  document.body.appendChild(pdfContainer);
  await new Promise(resolve => setTimeout(resolve, 500));
  
  // Get the total height of all content
  const totalHeight = pdfContainer.scrollHeight;
  const pageHeight = 1123; // A4 height
  const numberOfPages = Math.ceil(totalHeight / pageHeight);
  
  console.log(`Total content height: ${totalHeight}px, Pages needed: ${numberOfPages}`);
  
  // Remove the measurement container but keep the content reference
  document.body.removeChild(pdfContainer);
  
  // Generate PDF pages by capturing different portions of the content
  for (let pageNum = 0; pageNum < numberOfPages; pageNum++) {
    button.textContent = `⏳ Generating page ${pageNum + 1}/${numberOfPages}...`;
    
    // Create a wrapper container for each page to handle the viewport correctly
    const pageWrapper = document.createElement('div');
    pageWrapper.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 794px;
      height: ${pageHeight}px;
      background: white;
      z-index: 9999;
      overflow: hidden;
      font-family: system-ui, -apple-system, sans-serif;
      font-size: 11pt;
      line-height: 1.4;
      color: black;
      padding: 40px;
      box-sizing: border-box;
    `;
    
    // Clone the complete content for this page
    const contentClone = completeContent.cloneNode(true);
    
    // Position the content to show the right portion for this page
    // For page 2+, we need to account for the padding that was "lost" in the offset
    const yOffset = pageNum * pageHeight;
    const adjustedOffset = pageNum === 0 ? 0 : yOffset - 40; // Subtract top padding for subsequent pages
    
    contentClone.style.cssText = `
      transform: translateY(-${adjustedOffset}px);
      width: 100%;
      padding-top: 40px;
      padding-bottom: 40px;
    `;
    
    pageWrapper.appendChild(contentClone);
    document.body.appendChild(pageWrapper);
    
    await new Promise(resolve => setTimeout(resolve, 300));
    
    try {
      // Generate canvas for this page portion
      const canvas = await html2canvas(pageWrapper, {
        scale: 2,
        useCORS: true,
        logging: false,
        width: 794,
        height: pageHeight,
        backgroundColor: '#ffffff',
        foreignObjectRendering: false,
        allowTaint: true
      });
      
      console.log(`Page ${pageNum + 1} canvas size:`, canvas.width, 'x', canvas.height);
      console.log(`Page ${pageNum + 1} content offset: -${adjustedOffset}px (original: -${yOffset}px)`);
      
      // Add page to PDF (except for first page)
      if (pageNum > 0) {
        pdf.addPage();
      }
      
      // Add image to PDF
      const imgData = canvas.toDataURL('image/png', 0.95);
      const imgWidth = 210; // A4 width in mm
      const imgHeight = 297; // A4 height in mm
      
      pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight);
      
    } catch (canvasError) {
      console.error(`Page ${pageNum + 1} canvas generation failed:`, canvasError);
      throw new Error(`Failed to generate page ${pageNum + 1}: ${canvasError.message}`);
    } finally {
      // Clean up the page wrapper
      document.body.removeChild(pageWrapper);
    }
  }
}

// Build complete resume content in natural flow order
function buildCompleteResumeContent() {
  const contentDiv = document.createElement('div');
  
  // Header
  const header = document.createElement('header');
  header.style.cssText = `
    text-align: center;
    margin-bottom: 20px;
    padding-bottom: 14px;
    border-bottom: 1px solid #000;
  `;
  header.innerHTML = `
    <h1 style="font-size: 14pt; font-weight: bold; line-height: 1.15; margin-bottom: 8px; color: black;">
      ${resumeData.personalInfo.fullName || 'Full Name'}
    </h1>
    <div style="font-size: 12pt; line-height: normal;">
      <div style="margin-bottom: 2px;">${resumeData.personalInfo.email || 'email@example.com'} • ${resumeData.personalInfo.phone || '(555) 123-4567'}</div>
      <div>${resumeData.personalInfo.linkedin || 'GitHub • LinkedIn Profile'}</div>
    </div>
  `;
  contentDiv.appendChild(header);
  
  // Education Section
  if (resumeData.education && resumeData.education.length > 0) {
    const educationSection = document.createElement('section');
    educationSection.style.cssText = 'margin-bottom: 14px;';
    educationSection.innerHTML = `
      <h2 style="font-size: 11pt; font-weight: bold; margin-bottom: 6px; color: black;">EDUCATION</h2>
      <div style="display: flex; flex-direction: column; gap: 4px;">
        ${resumeData.education.map(createEducationPreview).join('')}
      </div>
    `;
    contentDiv.appendChild(educationSection);
  }
  
  // Experience Section (ALL experiences in natural flow)
  if (resumeData.experience && resumeData.experience.length > 0) {
    const experienceSection = document.createElement('section');
    experienceSection.style.cssText = 'margin-bottom: 14px;';
    experienceSection.innerHTML = `
      <h2 style="font-size: 11pt; font-weight: bold; margin-bottom: 6px; color: black;">PROFESSIONAL EXPERIENCE</h2>
      <div style="display: flex; flex-direction: column; gap: 12px;">
        ${resumeData.experience.map(createExperiencePreview).join('')}
      </div>
    `;
    contentDiv.appendChild(experienceSection);
  }
  
  // Projects Section
  if (resumeData.projects && resumeData.projects.length > 0) {
    const projectsSection = document.createElement('section');
    projectsSection.style.cssText = 'margin-bottom: 14px;';
    projectsSection.innerHTML = `
      <h2 style="font-size: 11pt; font-weight: bold; margin-bottom: 6px; color: black;">KEY PROJECTS</h2>
      <div style="display: flex; flex-direction: column; gap: 12px;">
        ${resumeData.projects.map(createProjectPreview).join('')}
      </div>
    `;
    contentDiv.appendChild(projectsSection);
  }
  
  return contentDiv;
}

// Alternative simple PDF generation using print
function generateSimplePDF() {
  // Hide navigation and action buttons
  const nav = document.querySelector('.nav');
  const actions = document.querySelector('.preview-actions');
  
  if (nav) nav.style.display = 'none';
  if (actions) actions.style.display = 'none';
  
  // Trigger print dialog
  window.print();
  
  // Restore UI after print
  setTimeout(() => {
    if (nav) nav.style.display = '';
    if (actions) actions.style.display = '';
  }, 1000);
}