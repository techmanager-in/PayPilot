export interface NavSubItem {
  label: string;
  href: string;
  description: string;
}

export interface CoreServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  iconName:
    | 'user-check'
    | 'crown'
    | 'layers'
    | 'glasses'
    | 'trending-up'
    | 'target';
}

export interface IndustryDetail {
  slug: string;
  title: string;
  shortTitle: string;
  tagline: string;
  badge: string;
  summary: string;
  overview: string;
  whoWeHireFor: string[];
  roleCategories: {
    category: string;
    roles: string[];
  }[];
  highlights: string[];
}

export interface CareerInsightArticle {
  id: string;
  category: 'For Employers' | 'For Candidates' | 'Industry Insights';
  title: string;
  readTime: string;
  excerpt: string;
  keyTakeaways: string[];
}

export const LEADERSHIP_TEAM = [
  {
    name: 'Srashti Singh Gaur',
    role: 'Director – Marketing & Communications',
    photo: '/images/srashti-singh-gaur.jpg',
    bio: [
      'With 15+ years of experience in marketing, brand strategy and business communications, Srashti brings strong industry insight and leadership experience to People Pilot. Having worked with leading organisations such as EssilorLuxottica and VisualEyes Optiks, she has built expertise in brand development, market growth, stakeholder engagement and strategic communication.',
      'With a deep understanding of the optical and eyewear industry, she is passionate about connecting businesses with the right talent and creating meaningful opportunities for professional growth.',
    ],
    expertise: [
      'Marketing & Brand Strategy',
      'Business Communications',
      'Optical & Eyewear Industry',
      'Stakeholder Engagement',
    ],
  },
] as const;

export const CORE_SERVICES: CoreServiceItem[] = [
  {
    id: 'permanent-recruitment',
    title: 'Permanent Recruitment',
    shortDesc:
      'Finding the right professionals for long-term organisational growth.',
    fullDesc:
      'We help organisations identify, screen, and hire dependable full-time professionals across functional, retail, technical, and leadership categories.',
    iconName: 'user-check',
  },
  {
    id: 'executive-search',
    title: 'Executive Search & Leadership Hiring',
    shortDesc:
      'Identifying experienced professionals and leadership talent for critical business positions.',
    fullDesc:
      'Targeted headhunting and confidential shortlisting for senior management, regional leadership, retail heads, and business-critical roles.',
    iconName: 'crown',
  },
  {
    id: 'bulk-volume-recruitment',
    title: 'Bulk & Volume Recruitment',
    shortDesc:
      'Managing multiple hiring requirements through structured recruitment processes.',
    fullDesc:
      'End-to-end sourcing, initial screening, and coordinated multi-location interview scheduling when you are scaling stores, plants, or regional teams.',
    iconName: 'layers',
  },
  {
    id: 'specialised-industry-recruitment',
    title: 'Specialised Industry Recruitment',
    shortDesc:
      'Connecting businesses with professionals who possess relevant industry knowledge and technical expertise.',
    fullDesc:
      'Domain-deep hiring verticals—led by our flagship Optical & Eyewear division—where terminology, clinical credentials, and product knowledge matter.',
    iconName: 'glasses',
  },
  {
    id: 'sales-retail-recruitment',
    title: 'Sales & Retail Recruitment',
    shortDesc:
      'Hiring sales executives, store managers, business development professionals and retail specialists.',
    fullDesc:
      'From store-level customer-facing specialists to area, zonal, and national sales leaders who understand revenue targets and customer experience.',
    iconName: 'trending-up',
  },
  {
    id: 'talent-mapping-shortlisting',
    title: 'Talent Mapping & Shortlisting',
    shortDesc:
      'Identifying suitable talent pools, evaluating candidates and presenting relevant profiles to employers.',
    fullDesc:
      'Structured evaluation of candidate capabilities, compensation alignment, and cultural fit before any profile reaches your hiring desk.',
    iconName: 'target',
  },
];

export const RECRUITMENT_PROCESS_STEPS = [
  {
    step: '01',
    title: 'Requirement Understanding',
    detail:
      'We align closely with your business goals, role expectations, location preferences, experience range, and compensation budget.',
  },
  {
    step: '02',
    title: 'Talent Sourcing',
    detail:
      'Our specialists tap targeted industry networks, verified candidate pools, and domain-specific outreach channels.',
  },
  {
    step: '03',
    title: 'Screening',
    detail:
      'Every candidate is evaluated for technical/clinical competence, relevant industry experience, and communication fit.',
  },
  {
    step: '04',
    title: 'Shortlisting',
    detail:
      'We curate a focused shortlist of qualified professionals aligned with your exact mandate—not unfiltered CV dumps.',
  },
  {
    step: '05',
    title: 'Interviews',
    detail:
      'We coordinate interview schedules, candidate preparation, and structured feedback loops across locations.',
  },
  {
    step: '06',
    title: 'Selection',
    detail:
      'We assist both employers and candidates with final evaluation, mutual expectations, and transparent communication.',
  },
  {
    step: '07',
    title: 'Offer Coordination',
    detail:
      'Smooth offer rollout, notice-period tracking, and onboarding follow-through for a strong start.',
  },
];

export const INDUSTRIES_DATA: IndustryDetail[] = [
  {
    slug: 'optical-eyewear',
    title: 'Optical & Eyewear Recruitment',
    shortTitle: 'Optical & Eyewear',
    tagline: 'The Right Vision Talent. The Right Business Connection.',
    badge: 'Flagship Specialisation',
    summary:
      'Dedicated recruitment for optical retailers, eyewear brands, optical manufacturers, lens companies, distributors, and eye-care organisations.',
    overview:
      'The optical and eye-care industry requires professionals with a unique combination of technical knowledge, product understanding, retail experience, and customer engagement skills. At People Pilot, our specialised optical recruitment division connects independent optical stores, retail chains, lens manufacturers, and eye-care clinics with qualified professionals who understand the craft.',
    whoWeHireFor: [
      'Independent optical stores',
      'Large optical retail chains',
      'Eyewear and spectacle frame brands',
      'Ophthalmic lens manufacturers',
      'Optical laboratories',
      'Lens distributors and wholesalers',
      'Eye hospitals and clinics',
      'Optical technology companies',
    ],
    roleCategories: [
      {
        category: 'Optometry & Clinical Professionals',
        roles: [
          'Optometrists',
          'Senior Optometrists',
          'Clinical Optometrists',
          'Optical Consultants',
          'Contact Lens Specialists',
          'Refraction Professionals',
        ],
      },
      {
        category: 'Optical Retail & Store Management',
        roles: [
          'Optical Store Managers',
          'Assistant Store Managers',
          'Retail Sales Executives',
          'Optical Sales Consultants',
          'Showroom Managers',
          'Cluster Managers',
        ],
      },
      {
        category: 'Lens & Product Specialists',
        roles: [
          'Ophthalmic Lens Specialists',
          'Lens Consultants',
          'Technical Sales Executives',
          'Lens Product Managers',
          'Optical Lab Professionals',
          'Quality Control Professionals',
        ],
      },
      {
        category: 'Sales & Business Development',
        roles: [
          'Territory Sales Executives',
          'Area Sales Managers',
          'Regional Sales Managers',
          'Zonal Sales Managers',
          'National Sales Managers',
          'Business Development Managers',
        ],
      },
      {
        category: 'Corporate & Leadership Positions',
        roles: [
          'Head of Retail',
          'Head of Sales',
          'Marketing Managers',
          'Category Managers',
          'Training Managers',
          'Operations Heads',
        ],
      },
    ],
    highlights: [
      'Deep understanding of optical retail operations, optometry qualifications, and lens/frame brands',
      'Screening that evaluates customer-facing technical expertise alongside commercial acumen',
      'Dedicated focus across showrooms, labs, distribution networks, and corporate leadership',
    ],
  },
  {
    slug: 'retail-fmcg',
    title: 'Retail & Consumer Brands (FMCG)',
    shortTitle: 'Retail & FMCG',
    tagline: 'Customer-Facing Talent Built for Growth.',
    badge: 'Multi-Industry Vertical',
    summary:
      'Sales professionals, store managers, retail operations, visual merchandising, and regional business teams for consumer brands.',
    overview:
      'Retail and consumer-facing brands thrive on consistent store execution, engaging customer service, and disciplined field sales. People Pilot sources frontline specialists, multi-store managers, and commercial leaders who deliver measurable retail performance.',
    whoWeHireFor: [
      'Specialty & lifestyle retail chains',
      'Consumer eyewear & fashion brands',
      'FMCG distribution networks',
      'Multi-city showroom operators',
      'Direct-to-consumer retail expansions',
    ],
    roleCategories: [
      {
        category: 'Store & Showroom Operations',
        roles: [
          'Store Managers & Assistant Managers',
          'Retail Sales Associates',
          'Visual Merchandisers',
          'Cluster & Area Retail Managers',
        ],
      },
      {
        category: 'Field Sales & Distribution',
        roles: [
          'Territory Sales Officers',
          'Distributor & Channel Managers',
          'Key Account Managers',
          'Regional Sales Heads',
        ],
      },
    ],
    highlights: [
      'Structured volume hiring for new store launches and regional expansion',
      'Evaluation of customer handling, conversion mindset, and team leadership',
      'Pan-city coordination for multi-location retail footprints',
    ],
  },
  {
    slug: 'manufacturing',
    title: 'Manufacturing & Engineering',
    shortTitle: 'Manufacturing',
    tagline: 'Precision Technical Talent for Modern Operations.',
    badge: 'Technical & Operations',
    summary:
      'Technical professionals, production teams, quality control, optical labs, operations, and manufacturing leadership.',
    overview:
      'From ophthalmic lens surfacing and coating laboratories to broader industrial production units, quality and process discipline are non-negotiable. We connect manufacturing employers with reliable engineers, QA/QC specialists, and plant operations leaders.',
    whoWeHireFor: [
      'Ophthalmic lens manufacturing plants',
      'Optical surfacing & edging laboratories',
      'Precision assembly & industrial units',
      'Supply chain & warehousing hubs',
    ],
    roleCategories: [
      {
        category: 'Production & Lab Operations',
        roles: [
          'Production Supervisors & Plant Managers',
          'Optical Lab Technicians',
          'Maintenance & Process Engineers',
          'Shift Operations Leads',
        ],
      },
      {
        category: 'Quality, Supply Chain & Leadership',
        roles: [
          'Quality Control & QA Engineers',
          'Supply Chain & Inventory Planners',
          'Operations Heads',
          'Technical Training Specialists',
        ],
      },
    ],
    highlights: [
      'Role-specific vetting for lab equipment familiarity and QA standards',
      'Focus on retention, shift reliability, and safety compliance',
      'Support for both specialist technical hires and plant-wide staffing',
    ],
  },
  {
    slug: 'corporate-professional',
    title: 'Corporate, Sales & Professional Services',
    shortTitle: 'Corporate & Professional',
    tagline: 'Dependable Functional Leaders Behind Every Growing Brand.',
    badge: 'Corporate Functions',
    summary:
      'HR, administration, finance, marketing, business development, operations, and customer service across corporate teams.',
    overview:
      'Strong frontline teams need equally strong corporate backbones. People Pilot partners with growing organisations to recruit professionals across marketing, human resources, finance, business development, and operations.',
    whoWeHireFor: [
      'Corporate headquarters of retail & optical groups',
      'Growing SMEs and founder-led businesses',
      'Healthcare & eye-care administration networks',
      'B2B distribution & service companies',
    ],
    roleCategories: [
      {
        category: 'Sales, Marketing & Growth',
        roles: [
          'Marketing & Brand Managers',
          'Business Development Executives & Managers',
          'Category & Product Managers',
          'Trade Marketing Specialists',
        ],
      },
      {
        category: 'People, Finance & Operations',
        roles: [
          'HR & Talent Acquisition Specialists',
          'Finance & Accounts Professionals',
          'Operations & Administration Managers',
          'Customer Success & Support Leads',
        ],
      },
    ],
    highlights: [
      'Alignment on company culture, reporting structure, and growth stage',
      'Discreet executive search for senior functional leaders',
      'Seamless coordination from shortlist to final offer acceptance',
    ],
  },
];

export const WHY_CHOOSE_POINTS = [
  {
    title: 'Industry-Focused Expertise',
    description:
      'Deep vertical understanding—beginning with specialised optical and eyewear recruitment and extending across retail, manufacturing, and corporate roles.',
  },
  {
    title: 'Personalised Candidate Screening',
    description:
      'Every candidate profile is reviewed for practical skills, experience depth, and real-world readiness before shortlisting.',
  },
  {
    title: 'Understanding Employer Requirements',
    description:
      'We take time to understand your team culture, location needs, and salary budgets rather than relying on keyword matching alone.',
  },
  {
    title: 'Access to Relevant Talent',
    description:
      'Tap into an active network of registered professionals across clinical optometry, store management, technical labs, sales, and leadership.',
  },
  {
    title: 'Efficient Hiring Coordination',
    description:
      'Structured communication, timely follow-ups, and clear status visibility for both employers and candidates.',
  },
  {
    title: 'Long-Term Professional Fit',
    description:
      'Our goal goes beyond filling a vacancy—we prioritise retention, mutual growth, and durable career connections.',
  },
];

export const CAREER_INSIGHTS_ARTICLES: CareerInsightArticle[] = [
  {
    id: 'hire-right-optometrist',
    category: 'For Employers',
    title: 'How to Hire the Right Optometrist for Your Optical Store',
    readTime: '4 min read',
    excerpt:
      'Beyond clinical refraction accuracy, discover how communication warmth and product consultation skills drive patient trust and store performance.',
    keyTakeaways: [
      'Verify recognised optometry qualifications alongside hands-on refraction and contact lens fitting experience.',
      'Assess how clearly a candidate explains lens technologies and eye-health recommendations to everyday customers.',
      'Look for collaborative rapport with store managers and dispensing teams to deliver seamless showroom journeys.',
    ],
  },
  {
    id: 'five-things-optical-store-manager',
    category: 'For Employers',
    title: 'Five Things to Check Before Hiring an Optical Store Manager',
    readTime: '5 min read',
    excerpt:
      'Optical showrooms blend clinical care with luxury retail. Here are five practical benchmarks to evaluate store leadership candidates.',
    keyTakeaways: [
      'Experience balancing clinical appointment flow with retail conversion and average order value.',
      'Hands-on inventory control across spectacle frames, sunglasses, and ophthalmic lens orders.',
      'Track record coaching optometrists and retail sales consultants on service consistency.',
      'Comfort with store P&L, target pacing, and local customer retention initiatives.',
      'Calm problem-solving during prescription rework or customer service escalations.',
    ],
  },
  {
    id: 'reduce-turnover-optical-retail',
    category: 'For Employers',
    title: 'How to Reduce Employee Turnover in Optical Retail',
    readTime: '4 min read',
    excerpt:
      'High showroom attrition disrupts customer trust. Learn how structured onboarding, clear growth paths, and realistic role alignment improve retention.',
    keyTakeaways: [
      'Set transparent expectations around shift schedules, weekend coverage, and incentive structures during interviews.',
      'Pair clinical staff with continuous product and lens training so teams feel confident and valued.',
      'Define visible progression pathways from executive roles to senior consultant, store manager, or cluster lead.',
    ],
  },
  {
    id: 'why-industry-specific-recruitment-matters',
    category: 'For Employers',
    title: 'Why Industry-Specific Recruitment Matters',
    readTime: '3 min read',
    excerpt:
      'Generalist hiring often misses nuanced technical credentials and domain vocabulary. Specialist recruiters save hiring managers weeks of screening.',
    keyTakeaways: [
      'Domain-fluent screening filters out mismatched profiles before interviews begin.',
      'Specialists understand compensation benchmarks and regional talent availability across your sector.',
      'Faster shortlists reduce store downtime and keep revenue-generating roles staffed.',
    ],
  },
  {
    id: 'prepare-optical-interview',
    category: 'For Candidates',
    title: 'How to Prepare for an Optical Industry Interview',
    readTime: '4 min read',
    excerpt:
      'Stand out in clinical, showroom, and field sales interviews by connecting your technical knowledge directly to customer outcomes.',
    keyTakeaways: [
      'Review key lens designs, coatings, frame materials, and common customer vision needs.',
      'Prepare concrete examples of how you resolved a difficult customer query or improved store conversion.',
      'Ask thoughtful questions about patient flow, training programs, and store targets.',
    ],
  },
  {
    id: 'essential-skills-optometrist',
    category: 'For Candidates',
    title: 'Essential Skills Every Optometrist Should Develop',
    readTime: '4 min read',
    excerpt:
      'Modern optical care rewards optometrists who pair diagnostic precision with empathetic patient education and digital dispensing fluency.',
    keyTakeaways: [
      'Clear, jargon-free explanation of prescription changes and lifestyle lens options.',
      'Specialty fitting skills across progressive lenses, myopia management, and specialty contact lenses.',
      'Collaborative communication with dispensing consultants and lab teams.',
    ],
  },
  {
    id: 'build-strong-resume',
    category: 'For Candidates',
    title: 'How to Build a Strong Resume',
    readTime: '3 min read',
    excerpt:
      'Make your CV easy for hiring managers and recruiters to scan by highlighting domain tools, measurable achievements, and current availability.',
    keyTakeaways: [
      'Lead with a clear role headline, total years of experience, and preferred city/relocation readiness.',
      'List specific industry certifications, equipment/POS systems, and brands or categories managed.',
      'Keep past experience concise with bullet points focused on responsibilities and outcomes.',
    ],
  },
  {
    id: 'career-opportunities-optical-industry',
    category: 'For Candidates',
    title: 'Understanding Career Opportunities in the Optical Industry',
    readTime: '5 min read',
    excerpt:
      'Explore how professionals move across clinical optometry, showroom leadership, lens product training, and regional sales management.',
    keyTakeaways: [
      'Clinical tracks evolve from Optometrist to Senior/Clinical Optometrist and Technical Training Roles.',
      'Retail tracks progress from Sales Consultant to Store Manager, Cluster Manager, and Head of Retail.',
      'B2B brand tracks span Territory Sales, Key Accounts, Category Management, and National Sales.',
    ],
  },
  {
    id: 'negotiate-salary-professionally',
    category: 'For Candidates',
    title: 'How to Negotiate Your Salary Professionally',
    readTime: '4 min read',
    excerpt:
      'Approach compensation conversations with clarity, market awareness, and professionalism so you secure fair growth without friction.',
    keyTakeaways: [
      'Share both your fixed compensation expectations and openness to performance incentives transparently.',
      'Anchor your expectations in relevant experience, specialised certifications, and location costs.',
      'Evaluate the total package—training, growth scope, and role stability—alongside monthly take-home.',
    ],
  },
  {
    id: 'emerging-careers-indian-optical',
    category: 'Industry Insights',
    title: 'Emerging Career Opportunities in the Indian Optical Industry',
    readTime: '5 min read',
    excerpt:
      'Expanding awareness of eye health and branded eyewear across Tier-1, Tier-2, and Tier-3 cities is creating diverse roles across India.',
    keyTakeaways: [
      'Rising demand for qualified optometrists and diagnostic specialists in organised clinics and showrooms.',
      'Growing need for regional training managers and lens product specialists supporting multi-city networks.',
      'Strong demand for omni-channel retail managers fluent in customer experience and digital tools.',
    ],
  },
  {
    id: 'growth-organised-optical-retail',
    category: 'Industry Insights',
    title: 'Growth of Organised Optical Retail in India',
    readTime: '4 min read',
    excerpt:
      'As organised retail chains expand alongside independent boutiques, structured hiring and leadership pipelines are becoming a key differentiator.',
    keyTakeaways: [
      'Multi-store retail networks require standardised SOPs and trained store leadership.',
      'Customer expectations around styling, clinical precision, and post-sale care continue to rise.',
      'Employers increasingly partner with specialist agencies to build reliable regional talent pipelines.',
    ],
  },
  {
    id: 'careers-ophthalmic-lens-manufacturing',
    category: 'Industry Insights',
    title: 'Career Opportunities in Ophthalmic Lens Manufacturing',
    readTime: '4 min read',
    excerpt:
      'Behind every prescription pair lies precision surfacing, AR coating, quality assurance, and technical customer support.',
    keyTakeaways: [
      'Rx optical laboratories rely on skilled surfacing, edging, and quality inspection specialists.',
      'Technical sales and product management bridge manufacturing innovation with optometrists and retailers.',
      'Structured QA and plant operations roles offer stable long-term industrial career tracks.',
    ],
  },
];
