export const profile={name:'Abdul Basit Qureshi',short:'Abdul Basit',email:'abdulbasit1920may7@gmail.com',phone:'0308 2867337',github:'https://github.com/abdulbasit710',linkedin:'https://www.linkedin.com/in/abdul-basit-24aa7122a/',cv:'/Abdul_Basit_Qureshi_CV.pdf',hero:'/hero-portrait.png',studio:'/studio-portrait.png'};
export type Project={slug:string;name:string;url:string;platform:'React'|'WordPress';category:string;description:string;accent:string;tags:string[]};
export const projects: Project[] = [
  {
    slug: 'real-estate-beyond-limits',
    name: 'Real Estate Beyond Limits',
    url: 'https://www.realestatebeyondlimits.com/',
    platform: 'React',
    category: 'Author website',
    description: 'A showcase for Christopher DiCristo’s books on real estate, business, and the mindset behind his career.',
    accent: '#c4bcaa',
    tags: ['React', 'Publishing', 'Real estate'],
  },
  {
    slug: 'vaanis-world',
    name: 'Vaani’s World',
    url: 'https://www.vaanisworld.com/',
    platform: 'React',
    category: 'Children’s literature',
    description: 'An illustrated forest introduces young readers to Vaani Halwasiya’s book The Soul of the Forest.',
    accent: '#c9d1af',
    tags: ['React', 'Illustration', 'Storytelling'],
  },
  {
    slug: 'tercel',
    name: 'Tercel',
    url: 'https://tercel-website-plum.vercel.app/',
    platform: 'React',
    category: 'Consultancy',
    description: 'An introduction to Tercel’s human capital consultancy in Dubai, with routes into HR advisory, coaching, and consultations.',
    accent: '#cbbda6',
    tags: ['React', 'Consultancy', 'Vercel'],
  },
  {
    slug: 'leon-parrish',
    name: 'Leon Parrish',
    url: 'https://www.leonparrish.com/',
    platform: 'React',
    category: 'Author website',
    description: 'An author site that brings Leon Parrish’s Yorkshire upbringing into his memoir through photographs, excerpts, and stories.',
    accent: '#d4c6a5',
    tags: ['React', 'Memoir', 'Publishing'],
  },
  {
    slug: 'dr-hani-dalati',
    name: 'Dr Hani Dalati',
    url: 'https://drhanidalati.com/',
    platform: 'WordPress',
    category: 'Dental education',
    description: 'An author website for Dr Hani Dalati’s orthodontic publications, with book details for dental students and professionals.',
    accent: '#c9bda2',
    tags: ['WordPress', 'Education', 'Publishing'],
  },
  {
    slug: 'author-sabeena-sheikh',
    name: 'Author Sabeena Sheikh',
    url: 'https://authorsabeenasheikh.com/',
    platform: 'WordPress',
    category: 'Author website',
    description: 'A home for Sabeena Sheikh’s books and creative writing programmes for young writers.',
    accent: '#dcc6d2',
    tags: ['WordPress', 'Writing', 'Education'],
  },
  {
    slug: 'sbf-world',
    name: 'SBF World',
    url: 'https://sbfworld.com/',
    platform: 'WordPress',
    category: 'Private membership',
    description: 'A private membership website for SBF World, presenting its consulting, partnerships, and curated luxury experiences.',
    accent: '#cbbfae',
    tags: ['WordPress', 'Membership', 'Lifestyle'],
  },
  {
    slug: 'otibi-brown',
    name: 'Otibi Brown',
    url: 'https://otibibrown.net/',
    platform: 'WordPress',
    category: 'Author website',
    description: 'Otibi Brown’s author website introduces Cassava Farm, her debut novel about love, separation, and belonging.',
    accent: '#c8d1bd',
    tags: ['WordPress', 'Fiction', 'Publishing'],
  },
];
export const services=[
{id:'websites',name:'Web design',description:'Thoughtful layouts and clear interfaces shaped around your audience.',tools:'Figma, Photoshop',deliverables:['Page structure and wireframes','Responsive visual design','Reusable design components']},
{id:'redesign',name:'Development',description:'Fast, responsive websites and applications with practical content management.',tools:'React, Node.js, PHP, Django',deliverables:['Responsive frontend','Backend integration','Deployment and testing']},
{id:'brand-motion',name:'UI & motion',description:'Interaction and animation that add energy without getting in the way.',tools:'Figma, GSAP, CSS',deliverables:['Interaction design','Animation implementation','Accessible states']},
{id:'ecommerce',name:'E-commerce',description:'Shopping experiences that make products easy to explore and purchase.',tools:'WordPress, Elementor',deliverables:['Product page design','Storefront development','Mobile shopping experience']},
{id:'care',name:'Care & support',description:'Ongoing updates, troubleshooting, hosting and site maintenance.',tools:'WordPress, hosting, GitHub',deliverables:['Content updates','Technical fixes','Domain and hosting support']}
];
export const faqs=[
['What kind of projects do you take on?','I build responsive websites, React applications, WordPress sites, and e-commerce experiences.'],
['Can you work with an existing design?','Yes. I can implement an existing Figma design or help refine the design before development.'],
['Do you work with WordPress and Elementor?','Yes. I have experience building and maintaining WordPress sites with Elementor and Envato assets.'],
['Can you help after launch?','Yes. I can help with updates, troubleshooting, domains, hosting, and deployments.'],
['How long does a project take?','Timelines depend on the scope and content. I can provide an estimate after learning about the project.'],
['How do we get started?','Use the project enquiry form or email me with a short description of your idea.']
];
<<<<<<< HEAD

export const technologyCategories = ['All', 'Websites', 'E-commerce', 'Custom apps', 'Design & motion'];
export const technologies = [
  { name: 'React', platform: 'React', description: 'Responsive websites and interactive interfaces built around your content and business.', categories: ['Websites', 'E-commerce', 'Custom apps'], practice: 'Frontend development' },
  { name: 'WordPress', platform: 'WordPress', description: 'Business and author websites with a familiar editor for everyday updates.', categories: ['Websites', 'E-commerce'], practice: 'Website development' },
  { name: 'Elementor & Envato', description: 'Visual page building and carefully adapted templates for a polished WordPress site.', categories: ['Websites', 'E-commerce'], practice: 'Visual website building' },
  { name: 'Node.js', description: 'Server-side logic and APIs for custom web applications and connected experiences.', categories: ['Custom apps'], practice: 'Backend development' },
  { name: 'PHP & Django', description: 'Backend functionality and data-driven features for websites and web applications.', categories: ['Websites', 'Custom apps'], practice: 'Backend development' },
  { name: 'GSAP', description: 'Scroll animations, image trails and responsive motion that bring an interface to life.', categories: ['Websites', 'Design & motion'], practice: 'Animation & interaction' },
  { name: 'Figma', description: 'Wireframes, interface layouts and prototypes to shape the experience before development.', categories: ['Websites', 'E-commerce', 'Custom apps', 'Design & motion'], practice: 'UI design & prototyping' },
  { name: 'Photoshop', description: 'Image editing and visual assets prepared for a consistent digital presentation.', categories: ['Websites', 'E-commerce', 'Design & motion'], practice: 'Visual design' },
  { name: 'SQL & Firebase', description: 'Structured data and connected application features, from storage to authentication.', categories: ['Custom apps'], practice: 'Database integration' },
];
=======

export const technologyCategories = ['All', 'Websites', 'E-commerce', 'Custom apps', 'Design & motion'];
export const technologies = [
  { name: 'React', platform: 'React', description: 'Responsive websites and interactive interfaces built around your content and business.', categories: ['Websites', 'E-commerce', 'Custom apps'], practice: 'Frontend development' },
  { name: 'WordPress', platform: 'WordPress', description: 'Business and author websites with a familiar editor for everyday updates.', categories: ['Websites', 'E-commerce'], practice: 'Website development' },
  { name: 'Elementor & Envato', description: 'Visual page building and carefully adapted templates for a polished WordPress site.', categories: ['Websites', 'E-commerce'], practice: 'Visual website building' },
  { name: 'Node.js', description: 'Server-side logic and APIs for custom web applications and connected experiences.', categories: ['Custom apps'], practice: 'Backend development' },
  { name: 'PHP & Django', description: 'Backend functionality and data-driven features for websites and web applications.', categories: ['Websites', 'Custom apps'], practice: 'Backend development' },
  { name: 'GSAP', description: 'Scroll animations, image trails and responsive motion that bring an interface to life.', categories: ['Websites', 'Design & motion'], practice: 'Animation & interaction' },
  { name: 'Figma', description: 'Wireframes, interface layouts and prototypes to shape the experience before development.', categories: ['Websites', 'E-commerce', 'Custom apps', 'Design & motion'], practice: 'UI design & prototyping' },
  { name: 'Photoshop', description: 'Image editing and visual assets prepared for a consistent digital presentation.', categories: ['Websites', 'E-commerce', 'Design & motion'], practice: 'Visual design' },
  { name: 'SQL & Firebase', description: 'Structured data and connected application features, from storage to authentication.', categories: ['Custom apps'], practice: 'Database integration' },
];
>>>>>>> 86b2e8a0763ad6aa6269394b55289e284406664c
