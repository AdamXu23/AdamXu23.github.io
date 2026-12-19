import { businessCard as card } from './resume.js'

export const profile = {
  name: 'Adam Xu',
  secondaryName: '徐善昭',
  location: 'Taichung, Taiwan',
  headline: 'R&D Engineer | Industrial Automation & Semiconductor Equipment | Software Architecture | C#/.NET | PLC | SECS/GEM | Industrial IoT',
}

export const about = {
  introduction: 'I am an R&D engineer with experience in industrial automation, semiconductor equipment, software development, and system integration.',
  focus: 'My expertise bridges industrial control systems and modern software engineering, with a focus on developing reliable, scalable, and maintainable equipment control solutions.',
  heading: 'Core areas of expertise:',
  expertise: [
    'Industrial Automation & Control Systems',
    'Semiconductor Equipment Integration',
    'PLC Programming (IEC 61131-3)',
    'PC-Based Control Systems',
    'C# / .NET Software Development',
    'Software Architecture & System Design',
    'SECS/GEM & SEMI Standards',
    'Motion Control & EtherCAT',
    'Industrial Communication Protocols',
    'ASP.NET Core, REST APIs & SignalR',
    'Industrial IoT & Data Acquisition',
    'Engineering Team Leadership',
  ],
  approach: 'I work across hardware, control systems, and software to transform complex engineering requirements into practical industrial solutions.',
  learning: 'I am continuously exploring emerging technologies, software engineering practices, system architecture, and engineering leadership to improve the reliability, efficiency, and scalability of industrial systems.',
}

export const projects = [
  'When an existing customer ran into a technical problem with a new machine, our team worked with them to define a solution. I independently developed all the PLC software in three months, including sensor communication, automated control sequences and the interface to the host computer. The machine was subsequently delivered to a semiconductor plant in Japan.',
  'I also helped the same customer upgrade a product already in volume production. As requirements changed during testing, I proposed and implemented revisions quickly. The changes improved system stability and strengthened the customer’s trust in our team. Production volumes grew steadily.',
]

export const experience = [
  {
    company: 'Avex-SG Technology Inc.',
    department: 'New Product Development Division',
    title: 'Project Manager & Deputy Section Manager, Systems Integration',
    period: 'Around 2024 – Present',
    employment: 'Full-time',
    location: 'Taichung, Taiwan',
    description: 'Manage custom equipment development and systems integration. Work with customers to define requirements, assess technical feasibility, outline system architecture, select components and prepare preliminary quotations.',
    tools: 'C#, AutoCAD',
  },
  {
    company: 'Avex-SG Technology Inc.',
    department: 'Mechatronics Department',
    title: 'Prototyping Engineer',
    period: 'Jul 2018 – Around 2024',
    employment: 'Full-time',
    location: 'Taichung, Taiwan',
    description: 'Identified production issues during prototype trials, improved workflows and product designs, and later took on custom equipment development.',
  },
  {
    company: 'DHL-Sinotrans',
    title: 'Production Line & Product Support Engineer',
    period: 'Jul 2014 – Jul 2016',
    employment: 'Full-time',
    location: 'Shanghai, China · On-site',
    description: 'Set up factory production lines, resolved technical issues with products and contributed to custom equipment development.',
  },
]

export const skills = [
  { name: 'System architecture', details: 'Design initial system architectures and assess feasibility against customer requirements and site conditions.' },
  { name: 'Requirements analysis', details: 'Discuss operating scenarios and production issues with customers to define the scope of custom equipment projects.' },
  { name: 'Component selection and costing', details: 'Select components and specifications based on the proposed architecture, estimate costs and prepare preliminary quotations.' },
  { name: 'Prototyping and production', details: 'Use trials and observations on the production floor to improve workflows, operating procedures and product designs.' },
  { name: 'PLC programming and integration', details: 'Develop control sequences, integrate sensors and connect PLCs to host computers.' },
]

export const credentials = [
  {
    category: 'Engineering qualifications',
    entries: [
      { title: 'Class B Technician in Industrial Wiring', scope: 'Taiwan · National certificate', details: 'Effective July 19, 2018' },
      { title: 'Class B Technician in Digital Electronics', scope: 'Taiwan · National certificate', details: 'Effective June 9, 2018' },
      { title: 'AutoCAD Professional', scope: 'International · Autodesk', details: 'Autodesk · Jan 2013' },
      { title: 'AutoCAD Associate', scope: 'International · Autodesk', details: 'Autodesk · Jan 2013' },
      { title: 'Intermediate CAD', scope: 'Mainland China · Training', details: 'National CAD Application Training Network Engineering Design Center · Jun 2012' },
      { title: 'Maintenance Electrician (Intermediate, Level 4)', scope: 'Mainland China · Vocational qualification', details: 'Nov 2013' },
      { title: 'Special Operations Certificate (Electrical Work)', scope: 'Mainland China · Work permit', details: 'Issued Jul 2013 · Valid through Jul 2019' },
    ],
  },
  {
    category: 'Competition award',
    entries: [{
      title: '5th Shanghai Starlight Vocational Skills Competition', scope: 'Mainland China · Shanghai',
      details: 'Third prize, all-around mechatronics equipment installation and commissioning · School certificate of merit, Oct 2013',
      description: 'Worked in a two-person team to assemble equipment, debug control software and troubleshoot communication between the HMI and PLC.',
    }],
  },
  {
    category: 'Training and other credentials',
    entries: [
      { title: 'Fundamental Project Management', scope: 'Taiwan · Course completion', details: 'DarenCademy / Fast Track Project Management Services · Completed Jan 7, 2025 · 7 PDUs' },
      { title: 'Sysmac NJ Fundamentals – IEC 61131-3 Programming', scope: 'Taiwan · Course completion', details: 'OMRON Taiwan · Issued Dec 19, 2018 · Fundamentals of machine control design' },
      { title: 'Level C Fitness Instructor', scope: 'Taiwan · Association credential', details: 'Health & Exercise Association R.O.C. · Completed 16 hours of training and passed written and practical exams · Valid through Jun 30, 2026' },
    ],
  },
]

export const businessCard = {
  ...card,
  title: 'Deputy Section Manager',
  department: 'New Product Development Division',
  headquarters: 'No. 38, Jingke 5th Rd., Nantun District, Taichung City 408018, Taiwan',
}
