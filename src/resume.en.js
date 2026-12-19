import { businessCard as card } from './resume.js'

export const profile = {
  name: 'Adam Xu',
  secondaryName: '徐善昭',
  location: 'Taichung, Taiwan',
  summary: 'I manage custom equipment and systems integration projects at Avex-SG Technology. My work spans customer interviews, feasibility studies, control system design, component selection and preliminary cost estimates.',
}

export const biography = [
  'I started out building production lines and troubleshooting product issues at DHL in Shanghai. In July 2018, I joined the mechatronics team at Avex-SG Technology in Taichung, where I worked on prototypes and production improvements before taking on custom equipment projects.',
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
      { title: 'AutoCAD Professional', details: 'Autodesk · Jan 2013' },
      { title: 'AutoCAD Associate', details: 'Autodesk · Jan 2013' },
      { title: 'Intermediate CAD', details: 'National CAD Application Training Network Engineering Design Center · Jun 2012' },
      { title: 'Maintenance Electrician (Intermediate, Level 4)', details: 'Nov 2013' },
      { title: 'Special Operations Certificate (Electrical Work)', details: 'Issued Jul 2013 · Valid through Jul 2019' },
    ],
  },
  {
    category: 'Competition award',
    entries: [{
      title: '5th Shanghai Starlight Vocational Skills Competition',
      details: 'Third prize, all-around mechatronics equipment installation and commissioning · School certificate of merit, Oct 2013',
      description: 'Worked in a two-person team to assemble equipment, debug control software and troubleshoot communication between the HMI and PLC.',
    }],
  },
  {
    category: 'Training and other credentials',
    entries: [
      { title: 'Fundamental Project Management', details: 'DarenCademy / Fast Track Project Management Services · Completed Jan 7, 2025 · 7 PDUs' },
      { title: 'Level C Fitness Instructor', details: 'Health & Exercise Association R.O.C. · Completed 16 hours of training and passed written and practical exams · Valid through Jun 30, 2026' },
    ],
  },
]

export const businessCard = {
  ...card,
  title: 'Deputy Section Manager',
  department: 'New Product Development Division',
  headquarters: 'No. 38, Jingke 5th Rd., Nantun District, Taichung City 408018, Taiwan',
}
