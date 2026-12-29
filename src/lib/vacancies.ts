import { useEffect, useState } from "react";

/**
 * To advertise a new role, add an entry to `vacancies`, add its URL to
 * public/sitemap.xml, then rebuild. Vacancies close by themselves: nothing needs
 * to be edited or re-uploaded when a deadline passes.
 */
export type Vacancy = {
  slug: string;
  title: string;
  city: string;
  country: "Malawi" | "Zambia";
  summary: string;
  /** YYYY-MM-DD */
  datePosted: string;
  /** Last day applications are accepted, YYYY-MM-DD (inclusive, Malawi/Zambia time). */
  deadline: string;
  accountabilities: string[];
  requirements: string[];
};

export const RECRUITER = {
  name: "BR & Associates",
  contact: "The Managing Partner, BR & Associates",
  address: "Mall Street, Ring Road, New Gulliver",
  email: "br.partnership@gmail.com",
  logo: "/logos/br-associates.png",
};

const DATE_POSTED = "2026-12-29";
const DEADLINE = "2027-01-15";

export const vacancies: Vacancy[] = [
  {
    slug: "commercial-sales-lead",
    title: "Commercial Sales Lead",
    city: "Lilongwe",
    country: "Malawi",
    summary: "Lead a structured sales function across Hallmark's business areas.",
    datePosted: DATE_POSTED,
    deadline: DEADLINE,
    accountabilities: [
      "Lead a structured sales function across Hallmark's business areas.",
      "Formulate commercial strategies, annual sales plans, budgets and revenue forecasts.",
      "Achieve ambitious sales and revenue targets.",
      "Open new markets and win new clients while growing existing accounts.",
      "Manage institutional and corporate key accounts.",
      "Analyse customer purchasing patterns, margins, market trends and sales performance.",
      "Resolve complaints and rebuild strained relationships.",
      "Strengthen retention.",
      "Supervise, coach and appraise sales teams.",
      "Maintain CRM systems, sales pipelines and accurate management reports.",
    ],
    requirements: [
      "Bachelor's degree in Marketing, Business Administration, Commerce or related field.",
      "At least five years' progressive B2B/commercial experience, including at least three years in a supervisory or managerial role.",
      "Evidence of substantial revenue achievements, effective forecasting, negotiation and sales-team leadership is essential.",
    ],
  },
  {
    slug: "business-solutions-lead",
    title: "Business Solutions Lead",
    city: "Lilongwe",
    country: "Malawi",
    summary:
      "Develop and commercialise integrated ICT, industrial, healthcare/laboratory, printing and technology-based solutions.",
    datePosted: DATE_POSTED,
    deadline: DEADLINE,
    accountabilities: [
      "Develop and commercialise integrated ICT, industrial, healthcare/laboratory, printing and technology-based solutions.",
      "Diagnose complex client requirements and translate them into feasible technical and commercial proposals.",
      "Identify and assess manufacturers, technology providers and strategic partners.",
      "Negotiate distribution arrangements, manufacturer authorisations and project-specific alliances.",
      "Assess technical, financial and commercial viability.",
      "Prepare implementation plans, costing models, business cases and proposals.",
      "Coordinate multidisciplinary specialists.",
      "Convert qualified opportunities into successful projects and contracts.",
    ],
    requirements: [
      "Bachelor's degree in ICT, Engineering, Business or a related discipline.",
      "At least five years' experience in solutions consulting, technical-commercial business development or project development.",
      "Demonstrated delivery of integrated solutions and successful contracts is essential; experience limited to individual product sales will not suffice.",
    ],
  },
  {
    slug: "supply-chain-lead",
    title: "Supply Chain Lead",
    city: "Lilongwe",
    country: "Malawi",
    summary:
      "Direct local and international procurement, supplier sourcing, evaluation, negotiation and performance management.",
    datePosted: DATE_POSTED,
    deadline: DEADLINE,
    accountabilities: [
      "Direct local and international procurement, supplier sourcing, evaluation, negotiation and performance management.",
      "Plan purchasing against confirmed client orders and contractual delivery dates.",
      "Verify technical specifications, quantities, conformity and quality before ordering.",
      "Manage freight forwarding, international shipping, customs clearance and imports.",
      "Control warehousing, stock reconciliations, inventory and distribution.",
      "Optimise procurement costs and supplier payment terms.",
      "Mitigate delivery risks and establish reliable procurement records, controls and management reports.",
    ],
    requirements: [
      "Bachelor's degree in Procurement, Supply Chain Management, Logistics or related field.",
      "At least five years' relevant experience, preferably including team supervision and cross-border procurement.",
      "CIPS or an equivalent professional procurement/supply-chain qualification is highly desirable.",
      "Evidence of reducing late, incomplete or non-conforming deliveries is an advantage.",
    ],
  },
  {
    slug: "production-lead",
    title: "Production Lead",
    city: "Lilongwe",
    country: "Malawi",
    summary:
      "Manage production planning, scheduling and on-time customer delivery across commercial, digital and screen printing, embroidery and related technical operations.",
    datePosted: DATE_POSTED,
    deadline: DEADLINE,
    accountabilities: [
      "Manage production planning, scheduling and on-time customer delivery across commercial, digital and screen printing, embroidery and related technical operations.",
      "Set production cost standards, monitor materials usage, job profitability and productivity.",
      "Enforce quality control.",
      "Plan preventive maintenance and improve equipment utilisation.",
      "Reduce wastage, downtime and production losses.",
      "Supervise technical teams and track individual and departmental output.",
      "Maintain workplace health, safety and environmental practices and production performance reports.",
    ],
    requirements: [
      "Diploma or degree in Production/Operations Management, Engineering, Printing Technology or related field.",
      "At least five years' production experience including supervision.",
      "Practical experience in printing, embroidery or comparable production environments, and demonstrable improvements in productivity, quality, cost efficiency and delivery performance, are required.",
    ],
  },
  {
    slug: "human-resources-officer",
    title: "Human Resources Officer",
    city: "Lilongwe",
    country: "Malawi",
    summary:
      "Drive workforce planning, recruitment and selection, employee performance management and staff development.",
    datePosted: DATE_POSTED,
    deadline: DEADLINE,
    accountabilities: [
      "Drive workforce planning, recruitment and selection.",
      "Implement employee performance management, training needs assessments and staff development programmes.",
      "Manage employee relations, grievances and disciplinary processes.",
      "Design retention, motivation and employee-welfare initiatives.",
      "Conduct exit interviews and analyse turnover.",
      "Administer remuneration, benefits, leave and payroll information.",
      "Maintain accurate personnel records and HR information systems.",
      "Advise management on employment legislation, labour relations, organisational culture and people-management improvements.",
    ],
    requirements: [
      "Bachelor's degree in Human Resource Management, Business Administration or related field.",
      "At least three years' practical generalist HR experience.",
      "Sound knowledge of Malawian employment law and employee-relations practice is essential; professional HR membership is an advantage.",
      "Applicants should show measurable people-management improvements, not solely personnel administration.",
    ],
  },
  {
    slug: "financial-accountant",
    title: "Financial Accountant",
    city: "Lilongwe",
    country: "Malawi",
    summary:
      "Prepare timely management accounts and financial statements, manage budgets and cash flow, and maintain financial controls.",
    datePosted: DATE_POSTED,
    deadline: DEADLINE,
    accountabilities: [
      "Prepare timely monthly, quarterly and annual management accounts and financial statements.",
      "Develop, consolidate and monitor departmental and corporate budgets.",
      "Forecast cash flow and manage working capital.",
      "Control receivables, payables and reconciliations.",
      "Analyse revenue, expenditure and profitability by client, project and business area.",
      "Maintain financial controls and accurate asset, inventory and liability records.",
      "Deliver budget-variance analysis and decision-ready reports.",
      "Oversee tax compliance, audit preparation and external-auditor liaison.",
      "Implement and operate ERP/accounting systems.",
    ],
    requirements: [
      "Degree in Accounting, Finance or related discipline.",
      "At least five years' relevant accounting experience.",
      "Completed ACCA, CIMA, ICAM or equivalent recognised professional qualification is preferred.",
      "Strong financial analysis, spreadsheet, ERP/accounting-system and reporting capability is required.",
    ],
  },
  {
    slug: "country-commercial-lead-zambia",
    title: "Country Commercial Lead – Zambia",
    city: "Lusaka",
    country: "Zambia",
    summary:
      "Lead independent development of Hallmark's Zambian market, building on opportunities in water and energy.",
    datePosted: DATE_POSTED,
    deadline: DEADLINE,
    accountabilities: [
      "Lead independent development of Hallmark's Zambian market, building on opportunities in water and energy.",
      "Develop country-specific commercial strategies, budgets, work plans and revenue forecasts.",
      "Cultivate government, utility, development-sector and corporate accounts.",
      "Navigate institutional and public procurement requirements.",
      "Identify and pursue opportunities, tenders and strategic partnerships.",
      "Prepare proposals, negotiate contracts, coordinate local project implementation and after-sales support.",
      "Build sustainable client relationships and report performance in alignment with Hallmark's overall commercial strategy.",
    ],
    requirements: [
      "Bachelor's degree in Business, Marketing, Commerce or related field.",
      "At least five years' B2B business development or country sales experience.",
      "Proven knowledge of Zambia's commercial and procurement environment, independently delivered revenue growth and ability to work in Lusaka are essential.",
    ],
  },
  {
    slug: "tendering-bids-officer",
    title: "Tendering & Bids Officer",
    city: "Lilongwe",
    country: "Malawi",
    summary:
      "Independently identify, evaluate and coordinate complex national and international tenders.",
    datePosted: DATE_POSTED,
    deadline: DEADLINE,
    accountabilities: [
      "Independently identify, evaluate and coordinate complex national and international tenders.",
      "Analyse bidding documents, technical specifications and evaluation criteria.",
      "Lead bid/no-bid assessments.",
      "Prepare detailed compliance checklists, technical and financial proposals, pricing and bid execution plans.",
      "Engage OEMs, manufacturers, suppliers and technology partners.",
      "Secure authorisations, distributor or joint-venture documentation.",
      "Coordinate bid securities, credit facilities and financial requirements.",
      "Use public procurement and electronic tender platforms.",
      "Manage parallel deadlines and tender registers.",
      "Track submissions, obtain feedback and analyse wins and losses.",
    ],
    requirements: [
      "Bachelor's degree in Business Administration, Procurement, Marketing, Commerce or related discipline.",
      "At least five years' relevant tendering, bidding, procurement or complex proposal experience.",
      "Proven personal contribution to successful national/international bids, strong research, analysis, negotiation and writing skills are required.",
      "Shortlisted candidates may complete a practical bidding-document analysis and bid execution plan.",
    ],
  },
];

export const getVacancy = (slug: string) => vacancies.find((v) => v.slug === slug);

/** End of the deadline day in Central Africa Time (UTC+2), wherever the visitor is. */
export const closingTime = (v: Vacancy) => `${v.deadline}T23:59:59+02:00`;

export const isClosed = (v: Vacancy, now = Date.now()) =>
  now >= new Date(closingTime(v)).getTime() + 1000;

export const formatDeadline = (v: Vacancy) =>
  new Date(v.deadline).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

export const applyHref = (v: Vacancy) =>
  `mailto:${RECRUITER.email}?subject=${encodeURIComponent(`Application: ${v.title} – Hallmark Limited`)}`;

/** Current time, refreshed so that an open page closes vacancies at the deadline. */
export function useNow() {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const tick = () => setNow(Date.now());
    const id = window.setInterval(tick, 15_000);
    document.addEventListener("visibilitychange", tick);
    return () => {
      window.clearInterval(id);
      document.removeEventListener("visibilitychange", tick);
    };
  }, []);
  return now;
}
