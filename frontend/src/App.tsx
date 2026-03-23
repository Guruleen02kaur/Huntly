import React, { useState, useMemo } from 'react';
import './JobSearchResults.css'; // We'll create this CSS file

// --- Type Definitions ---
interface Job {
  id: number;
  title: string;
  company: string;
  city: string;
  locationClass: string;
  posted: string;
  postedClass: string;
  exp: string;
  skills: string[];
  salary: string;
  match: number;
  why: string;
  applyUrl: string;
  source: string;
  companyLinkedIn?: string; // Optional as not all entries used it
}

// --- Mock Data (from original script) ---
const JOBS_DATA: Job[] = [
  {
    id: 1,
    title: "Full Stack Developer",
    company: "InfoBeans Technologies",
    city: "Bengaluru",
    locationClass: "blr",
    posted: "1 week ago",
    postedClass: "fresh",
    exp: "2–5 yrs",
    skills: ["React", "Python", "REST API", "MySQL", "Git"],
    salary: "₹8–14 LPA",
    match: 96,
    why: "CRM dashboards + React + Python automation = exact stack",
    applyUrl: "https://www.linkedin.com/jobs/search/?keywords=Full+Stack+Developer+React+Python&location=Bengaluru",
    source: "LinkedIn",
    companyLinkedIn: "https://www.linkedin.com/company/infobeans"
  },
  {
    id: 2,
    title: "Software Engineer – Full Stack",
    company: "Siemens India",
    city: "Bengaluru",
    locationClass: "blr",
    posted: "2 weeks ago",
    postedClass: "fresh",
    exp: "2–4 yrs",
    skills: ["Python", "React", "Django", "Flask", "Linux", "CI/CD"],
    salary: "₹5–7 LPA",
    match: 88,
    why: "Python-first stack, automation focus matches your profile",
    applyUrl: "https://www.glassdoor.co.in/Job/bengaluru-python-developer-jobs-SRCH_IL.0,9_IC2940587_KO10,26.htm",
    source: "Glassdoor",
    companyLinkedIn: "https://www.linkedin.com/company/siemens"
  },
  {
    id: 3,
    title: "Full Stack Engineer (React + Python)",
    company: "Intech (via Clastech)",
    city: "Bengaluru",
    locationClass: "blr",
    posted: "1 week ago",
    postedClass: "fresh",
    exp: "3–5 yrs",
    skills: ["React", "Python", "FastAPI", "Flask", "NoSQL", "Git"],
    salary: "₹10–18 LPA",
    match: 93,
    why: "Exact React+Python match, 3–5yr bracket perfectly aligns",
    applyUrl: "https://www.glassdoor.co.in/Job/bengaluru-python-developer-full-stack-jobs-SRCH_IL.0,9_IC2940587_KO10,37.htm",
    source: "Glassdoor",
    companyLinkedIn: "https://www.linkedin.com/company/clastech"
  },
  {
    id: 4,
    title: "Python Django Developer",
    company: "Tech4Biz Solutions Pvt. Ltd.",
    city: "Bengaluru",
    locationClass: "blr",
    posted: "2–3 weeks ago",
    postedClass: "recent",
    exp: "2–5 yrs",
    skills: ["Python", "Django", "REST API", "MySQL", "React", "AWS"],
    salary: "₹8–12 LPA",
    match: 91,
    why: "Django backend + React frontend; your exact production experience",
    applyUrl: "https://www.glassdoor.co.in/Job/bangalore-python-django-react-web-developer-jobs-SRCH_IL.0,9_IC2940587_KO10,43.htm",
    source: "Glassdoor",
    companyLinkedIn: "https://www.linkedin.com/company/tech4biz"
  },
  {
    id: 5,
    title: "Full Stack Developer",
    company: "Ishttaa Techcraft Pvt. Ltd.",
    city: "Bengaluru",
    locationClass: "blr",
    posted: "3 weeks ago",
    postedClass: "recent",
    exp: "2–4 yrs",
    skills: ["React", "MongoDB", "Azure", "Git", "REST API"],
    salary: "₹8–12 LPA",
    match: 85,
    why: "React-heavy role; dashboards & CRM work directly relevant",
    applyUrl: "https://www.glassdoor.com/Job/bengaluru-full-stack-developer-jobs-SRCH_IL.0,9_IC2940587_KO10,30.htm",
    source: "Glassdoor",
    companyLinkedIn: "https://www.linkedin.com/search/results/companies/?keywords=Ishttaa+Techcraft"
  },
  {
    id: 6,
    title: "Software Engineer – Fullstack (React + Python AI)",
    company: "AI-Native Startup (CutShort)",
    city: "Bengaluru",
    locationClass: "blr",
    posted: "1 week ago",
    postedClass: "fresh",
    exp: "3–5 yrs",
    skills: ["React", "Python", "AWS", "Microservices", "FastAPI"],
    salary: "₹12–20 LPA",
    match: 87,
    why: "Your FixChat AI chatbot is a perfect story for this role",
    applyUrl: "https://cutshort.io/jobs/fullstack-developer-jobs-in-bangalore-bengaluru",
    source: "CutShort",
    companyLinkedIn: "https://www.linkedin.com/jobs/search/?keywords=fullstack+developer+AI&location=Bengaluru"
  },
  {
    id: 7,
    title: "Full Stack Developer (React.js + Node.js)",
    company: "Multiple Startups via LinkedIn",
    city: "Bengaluru",
    locationClass: "blr",
    posted: "Active",
    postedClass: "fresh",
    exp: "2–4 yrs",
    skills: ["React", "Node.js", "JavaScript", "MySQL", "REST API"],
    salary: "₹9–16 LPA",
    match: 82,
    why: "Strong React frontend + API integration experience fits well",
    applyUrl: "https://in.linkedin.com/jobs/python-react-js-full-stack-developer-jobs-bengaluru",
    source: "LinkedIn",
    companyLinkedIn: "https://in.linkedin.com/jobs/python-react-js-full-stack-developer-jobs-bengaluru"
  },
  {
    id: 8,
    title: "Software Engineer (Full Stack) – SDE-1/SDE-2",
    company: "Product Company – Bengaluru",
    city: "Bengaluru",
    locationClass: "blr",
    posted: "1 week ago",
    postedClass: "fresh",
    exp: "1–3 yrs",
    skills: ["Python", "React", "MySQL", "Git", "REST API"],
    salary: "₹8–12 LPA",
    match: 92,
    why: "Python+React+MySQL is your exact primary stack at FixingDots",
    applyUrl: "https://internshala.com/fresher-jobs/full-stack-development-jobs/",
    source: "Internshala",
    companyLinkedIn: "https://www.linkedin.com/jobs/search/?keywords=software+engineer+fullstack+python+react&location=Bengaluru"
  },
  {
    id: 9,
    title: "Full Stack Engineer (FastAPI + React)",
    company: "GT Ecom BV / D2C Brand",
    city: "Bengaluru",
    locationClass: "blr",
    posted: "2 weeks ago",
    postedClass: "fresh",
    exp: "3–5 yrs",
    skills: ["React", "Python", "FastAPI", "Django", "PostgreSQL", "Docker"],
    salary: "₹12–18 LPA",
    match: 86,
    why: "E-commerce product + Python backend; automation skills valuable",
    applyUrl: "https://cutshort.io/jobs/fullstack-developer-jobs-in-bangalore-bengaluru",
    source: "CutShort",
    companyLinkedIn: "https://www.linkedin.com/search/results/companies/?keywords=GT+Ecom"
  },
  {
    id: 10,
    title: "Laravel + React Full Stack Developer",
    company: "Various IT Firms via Naukri",
    city: "Bengaluru",
    locationClass: "blr",
    posted: "Active listings",
    postedClass: "fresh",
    exp: "2–5 yrs",
    skills: ["Laravel", "React", "MySQL", "REST API", "PHP", "Git"],
    salary: "₹7–12 LPA",
    match: 98,
    why: "PERFECT match — exactly your FixingDots stack (Laravel+React+MySQL)",
    applyUrl: "https://www.naukri.com/react-js-jobs-in-bangalore",
    source: "Naukri",
    companyLinkedIn: "https://www.naukri.com/full-stack-developer-jobs-in-bangalore"
  },
  {
    id: 11,
    title: "Full Stack Developer (React + Python)",
    company: "CompileInfy Technology Solutions",
    city: "Hyderabad",
    locationClass: "hyd",
    posted: "2 weeks ago",
    postedClass: "fresh",
    exp: "2–4 yrs",
    skills: ["React", "Python", "MySQL", "CI/CD", "Bootstrap", "REST API"],
    salary: "₹7–12 LPA",
    match: 90,
    why: "Responsive UI + scalable APIs — exact deliverables you built",
    applyUrl: "https://www.glassdoor.co.in/Job/hyder%C4%81b%C4%81d-full-stack-developer-jobs-SRCH_IL.0,9_IC2865319_KO10,30.htm",
    source: "Glassdoor",
    companyLinkedIn: "https://www.linkedin.com/search/results/companies/?keywords=CompileInfy"
  },
  {
    id: 12,
    title: "Full Stack Developer",
    company: "GenexCorp",
    city: "Hyderabad",
    locationClass: "hyd",
    posted: "Active",
    postedClass: "fresh",
    exp: "2–3 yrs",
    skills: ["React", "API", "Payments", "Messaging", "CI/CD"],
    salary: "₹8–14 LPA",
    match: 83,
    why: "2–3yr SaaS product role; CRM + API integration experience transfers",
    applyUrl: "https://www.glassdoor.co.in/Job/hyder%C4%81b%C4%81d-full-stack-developer-jobs-SRCH_IL.0,9_IC2865319_KO10,30.htm",
    source: "Glassdoor",
    companyLinkedIn: "https://www.linkedin.com/search/results/companies/?keywords=GenexCorp"
  },
  {
    id: 13,
    title: "Python Full Stack Developer",
    company: "Contexta Solutions Pvt. Ltd.",
    city: "Hyderabad",
    locationClass: "hyd",
    posted: "1 month ago",
    postedClass: "recent",
    exp: "1–3 yrs",
    skills: ["React", "Python", "MySQL", "Django", "Flask", "REST API"],
    salary: "₹6–10 LPA",
    match: 93,
    why: "Identical tech stack; end-to-end ownership model matches your work",
    applyUrl: "https://internshala.com/jobs/python-jobs-in-hyderabad/",
    source: "Internshala",
    companyLinkedIn: "https://www.linkedin.com/search/results/companies/?keywords=Contexta+Solutions"
  },
  {
    id: 14,
    title: "Software Developer (Full Stack – React & Django)",
    company: "Nestup Space",
    city: "Hyderabad",
    locationClass: "hyd",
    posted: "1 month ago",
    postedClass: "recent",
    exp: "1–3 yrs",
    skills: ["React", "Python", "Django", "MySQL", "Git", "Cursor/Copilot"],
    salary: "₹6–10 LPA",
    match: 89,
    why: "Uses AI-assisted dev tools; your FixChat AI chatbot is relevant",
    applyUrl: "https://internshala.com/fresher-jobs/full-stack-development-jobs/",
    source: "Internshala",
    companyLinkedIn: "https://www.linkedin.com/search/results/companies/?keywords=Nestup+Space"
  },
  {
    id: 15,
    title: "Full Stack Developer (Python + React)",
    company: "Kavayah Solutions",
    city: "Hyderabad",
    locationClass: "hyd",
    posted: "Active",
    postedClass: "fresh",
    exp: "2–4 yrs",
    skills: ["Python", "Django", "React", "MongoDB", "Microservices", "Git"],
    salary: "₹8–12 LPA",
    match: 87,
    why: "Django + React combo; MongoDB adds variety to your MySQL background",
    applyUrl: "https://www.glassdoor.co.in/Job/hyder%C4%81b%C4%81d-python-developer-jobs-SRCH_IL.0,9_IC2865319_KO10,26.htm",
    source: "Glassdoor",
    companyLinkedIn: "https://www.linkedin.com/search/results/companies/?keywords=Kavayah+Solutions"
  },
  {
    id: 16,
    title: "Full Stack Developer – Startup",
    company: "Hyderabad Startup (Wellfound)",
    city: "Hyderabad",
    locationClass: "hyd",
    posted: "Active",
    postedClass: "fresh",
    exp: "1–3 yrs",
    skills: ["React", "Python", "REST API", "MySQL", "Git"],
    salary: "₹7–12 LPA + ESOP",
    match: 88,
    why: "Startup product role; your end-to-end CRM build is a strong story",
    applyUrl: "https://wellfound.com/role/l/full-stack-developer/hyderabad",
    source: "Wellfound",
    companyLinkedIn: "https://wellfound.com/role/l/full-stack-developer/hyderabad"
  },
  {
    id: 17,
    title: "Full Stack Developer – CRM/SaaS",
    company: "Arrowcoders Software Solutions",
    city: "Hyderabad",
    locationClass: "hyd",
    posted: "Active",
    postedClass: "fresh",
    exp: "3–6 yrs",
    skills: ["React", "CI/CD", "REST API", "Test Automation", "MySQL"],
    salary: "₹10–16 LPA",
    match: 86,
    why: "CRM-specific SaaS role — your entire FixingDots career is proof",
    applyUrl: "https://www.glassdoor.co.in/Job/hyder%C4%81b%C4%81d-full-stack-developer-jobs-SRCH_IL.0,9_IC2865319_KO10,30.htm",
    source: "Glassdoor",
    companyLinkedIn: "https://www.linkedin.com/search/results/companies/?keywords=Arrowcoders"
  },
  {
    id: 18,
    title: "Python Full Stack Developer (Remote-friendly)",
    company: "Turing.com",
    city: "Remote / Bengaluru",
    locationClass: "rpr",
    posted: "Active",
    postedClass: "fresh",
    exp: "3+ yrs",
    skills: ["Python", "Django", "Flask", "React", "REST API", "SQL"],
    salary: "₹15–30 LPA (global rate)",
    match: 84,
    why: "Work for US companies remotely; Python automation is your edge",
    applyUrl: "https://www.turing.com/jobs/python-full-stack-developer-jobs-in-bangalore",
    source: "Turing",
    companyLinkedIn: "https://www.linkedin.com/company/turing-com"
  },
  {
    id: 19,
    title: "Software Developer (Full Stack)",
    company: "Local IT Firms – Raipur",
    city: "Raipur / Remote",
    locationClass: "rpr",
    posted: "Active",
    postedClass: "fresh",
    exp: "2–4 yrs",
    skills: ["React", "Python", "PHP", "Laravel", "MySQL"],
    salary: "₹5–8 LPA",
    match: 95,
    why: "Your hometown + Laravel+PHP+React is rare senior talent there",
    applyUrl: "https://www.naukri.com/full-stack-developer-jobs-in-raipur",
    source: "Naukri",
    companyLinkedIn: "https://www.naukri.com/full-stack-developer-jobs-in-raipur"
  },
  {
    id: 20,
    title: "Full Stack Developer – Startup (Remote)",
    company: "Various Startups via LinkedIn India",
    city: "Remote",
    locationClass: "rpr",
    posted: "Active",
    postedClass: "fresh",
    exp: "2–4 yrs",
    skills: ["React", "Python", "Django", "MySQL", "n8n / Automation"],
    salary: "₹10–18 LPA",
    match: 90,
    why: "n8n automation + chatbot AI story is a rare differentiator",
    applyUrl: "https://in.linkedin.com/jobs/full-stack-developer-startup-jobs-bengaluru",
    source: "LinkedIn",
    companyLinkedIn: "https://in.linkedin.com/jobs/full-stack-developer-startup-jobs-bengaluru"
  }
];

// --- Component Imports (assuming CSS file exists) ---
// We'll define styles inline or separate. For this demo, I'll embed styles as a CSS import comment.
// In a real project, you'd have a JobSearchResults.css file.

// --- Sub-components ---

const HeaderStats: React.FC<{ totalJobs: number; cities: number; salaryRange: string }> = ({ totalJobs, cities, salaryRange }) => (
  <div className="header-stats">
    <div className="stat-pill">
      <span className="stat-num">{totalJobs}</span>
      <span className="stat-label">Jobs Found</span>
    </div>
    <div className="stat-pill">
      <span className="stat-num">{cities}</span>
      <span className="stat-label">Cities</span>
    </div>
    <div className="stat-pill">
      <span className="stat-num">{salaryRange}</span>
      <span className="stat-label">Salary Range</span>
    </div>
  </div>
);

const ProfileBanner: React.FC = () => (
  <div className="profile-banner">
    <h2>📊 Resume Deep Analysis</h2>
    <div className="profile-grid">
      <div className="profile-section">
        <h3>Seniority Level</h3>
        <p>Mid-Level Developer (3+ years). Strong enough for SDE-2 or Senior at smaller companies. Suitable for roles requiring 2–5 years.</p>
      </div>
      <div className="profile-section">
        <h3>Core Strengths</h3>
        <ul>
          <li>React.js + REST API (CRM modules)</li>
          <li>Python automation + pandas/NumPy</li>
          <li>Laravel backend + MySQL optimization</li>
          <li>RBAC, Webhooks, n8n Automation</li>
        </ul>
      </div>
      <div className="profile-section">
        <h3>Industries Match</h3>
        <ul>
          <li>CRM / Enterprise SaaS</li>
          <li>Startups (AI, fintech, logistics)</li>
          <li>Product companies</li>
          <li>IT services & consulting</li>
        </ul>
      </div>
      <div className="profile-section">
        <h3>USP on Resume</h3>
        <p>Rare combo: Frontend React + Python automation + Laravel backend + AI chatbot experience. Few 3-yr devs have all four.</p>
      </div>
    </div>
  </div>
);

interface FilterButtonProps {
  city: string;
  label: string;
  active: boolean;
  onClick: (city: string) => void;
}

const FilterButton: React.FC<FilterButtonProps> = ({ city, label, active, onClick }) => (
  <button
    className={`filter-btn ${active ? 'active' : ''}`}
    onClick={() => onClick(city)}
  >
    {label}
  </button>
);

interface JobRowProps {
  job: Job;
  index: number;
}

const JobRow: React.FC<JobRowProps> = ({ job, index }) => (
  <tr className="job-row">
    <td style={{ color: 'var(--muted)', fontFamily: "'DM Mono', monospace", fontSize: '12px' }}>
      {String(index + 1).padStart(2, '0')}
    </td>
    <td>
      <div className="job-title">{job.title}</div>
      <div className="company-name">{job.company}</div>
    </td>
    <td>
      <span className={`location-badge ${job.locationClass}`}>{job.city}</span>
    </td>
    <td>
      <span className={`date-text ${job.postedClass}`}>{job.posted}</span>
    </td>
    <td>
      <span className="exp-badge">{job.exp}</span>
    </td>
    <td>
      <div className="skills-list">
        {job.skills.map((skill, idx) => (
          <span key={idx} className={`skill-tag ${idx < 3 ? 'match' : ''}`}>
            {skill}
          </span>
        ))}
      </div>
    </td>
    <td>
      <span className="salary-text">{job.salary}</span>
    </td>
    <td>
      <div className="match-score">
        <div className="match-bar">
          <div className="match-fill" style={{ width: `${job.match}%` }}></div>
        </div>
        <span className="match-pct">{job.match}%</span>
      </div>
    </td>
    <td>
      <div className="why-match">{job.why}</div>
    </td>
    <td>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', alignItems: 'flex-start' }}>
        <span className="source-badge">{job.source}</span>
        <a href={job.applyUrl} target="_blank" rel="noopener noreferrer" className="apply-btn">
          Apply →
        </a>
      </div>
    </td>
  </tr>
);

const SkillsGap: React.FC = () => (
  <div className="skills-gap">
    <h2>🎯 Resume Optimization for These Roles</h2>
    <p className="subtitle">Based on 20 job listings analyzed — keywords and skills to add or highlight</p>
    <div className="gap-grid">
      <div className="gap-card">
        <h4 className="add">🔴 Must Add to Resume</h4>
        <ul>
          <li><strong>FastAPI</strong> — appeared in 60%+ listings; similar to Flask, easy to claim</li>
          <li><strong>TypeScript</strong> — widely requested with React roles</li>
          <li><strong>Docker / CI-CD</strong> — mention even basic usage from FixingDots</li>
          <li><strong>PostgreSQL</strong> — add alongside MySQL (you likely used it)</li>
          <li><strong>Agile / Scrum</strong> — every JD mentions it; add to experience bullets</li>
        </ul>
      </div>
      <div className="gap-card">
        <h4 className="nice">🟡 Nice-to-Have (Boost Profile)</h4>
        <ul>
          <li><strong>AWS basics</strong> — you listed it; elaborate with specific services (S3, EC2, Lambda)</li>
          <li><strong>Redis / Celery</strong> — backend caching/task queue commonly expected</li>
          <li><strong>GraphQL</strong> — coming up in modern stack roles</li>
          <li><strong>LLM / AI integration</strong> — your FixChat chatbot is a perfect story</li>
          <li><strong>Unit Testing (pytest)</strong> — any testing experience? Add it</li>
        </ul>
      </div>
      <div className="gap-card">
        <h4 className="strong">🟢 Already Strong (Highlight More)</h4>
        <ul>
          <li><strong>React + REST API</strong> — lead with CRM dashboard impact metrics</li>
          <li><strong>Python automation</strong> — quantify: "processed X records, reduced time by Y%"</li>
          <li><strong>WhatsApp/Webhook integration</strong> — rare skill, make it stand out</li>
          <li><strong>RBAC implementation</strong> — security is a differentiator</li>
          <li><strong>MySQL optimization</strong> — mention specific query tuning wins</li>
        </ul>
      </div>
      <div className="gap-card">
        <h4 style={{ color: '#818cf8' }}>💡 Resume Framing Tips</h4>
        <ul>
          <li>Add a "Tech Stack" line at top of each job bullet</li>
          <li>Quantify achievements: users, records, APIs, response time improvement</li>
          <li>Rename "FixChat" project to "AI Chatbot Automation System" for ATS</li>
          <li>Use "Software Engineer" and "Full Stack Engineer" as job titles on resume</li>
          <li>Add keywords: Microservices, Scalable APIs, Agile, CI/CD, SaaS</li>
        </ul>
      </div>
    </div>
  </div>
);

// --- Main Component ---
const JobSearchResults: React.FC = () => {
  const [filterCity, setFilterCity] = useState<string>('all');

  const filteredJobs = useMemo(() => {
    if (filterCity === 'all') return JOBS_DATA;
    return JOBS_DATA.filter(job => job.city.includes(filterCity));
  }, [filterCity]);

  const handleFilter = (city: string) => {
    setFilterCity(city);
  };

  // Derived stats
  const uniqueCities = useMemo(() => {
    const citiesSet = new Set(JOBS_DATA.map(j => j.city.split('/')[0].trim()));
    return citiesSet.size;
  }, []);

  const salaryRange = "₹8–18L"; // Static based on original, could compute dynamically

  return (
    <div className="container">
      <header>
        <div className="header-inner">
          <div>
            <div className="header-title">
              Job Search Results
              <span>Gurleen Kaur</span>
            </div>
            <div className="header-meta">Full Stack Developer · 3+ yrs · React · Python · Laravel · March 2026</div>
          </div>
          <HeaderStats totalJobs={JOBS_DATA.length} cities={uniqueCities} salaryRange={salaryRange} />
        </div>
      </header>

      <ProfileBanner />

      <div className="filters">
        <span className="filter-label">Filter by city:</span>
        <FilterButton city="all" label="All Cities" active={filterCity === 'all'} onClick={handleFilter} />
        <FilterButton city="Bengaluru" label="🔵 Bengaluru" active={filterCity === 'Bengaluru'} onClick={handleFilter} />
        <FilterButton city="Hyderabad" label="🔴 Hyderabad" active={filterCity === 'Hyderabad'} onClick={handleFilter} />
        <FilterButton city="Raipur" label="🟢 Raipur / Remote" active={filterCity === 'Raipur'} onClick={handleFilter} />
      </div>

      <div className="section-title">
        Live Job Opportunities <span className="count" id="job-count">{filteredJobs.length}</span>
      </div>

      <div className="table-wrap">
        <table id="job-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Job Title & Company</th>
              <th>Location</th>
              <th>Posted</th>
              <th>Exp Required</th>
              <th>Key Skills</th>
              <th>Salary (LPA)</th>
              <th>Match</th>
              <th>Why It Fits</th>
              <th>Source / Apply</th>
            </tr>
          </thead>
          <tbody id="job-tbody">
            {filteredJobs.map((job, idx) => (
              <JobRow key={job.id} job={job} index={idx} />
            ))}
          </tbody>
        </table>
      </div>

      <SkillsGap />

      <footer>
        <div className="container">
          Generated: March 2026 · Data sourced from LinkedIn, Naukri, Glassdoor, Wellfound, CutShort, Internshala · All links open job boards for live listings
        </div>
      </footer>
    </div>
  );
};

export default JobSearchResults;