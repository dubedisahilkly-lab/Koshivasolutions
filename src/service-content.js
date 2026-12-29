export const servicePageContent = {
  "ai-automation": {
    fit: "If your team is copying enquiry details, chasing approvals or rebuilding the same report by hand, a focused n8n or API workflow can remove the repeated steps.",
    examples: [
      ["Enquiry routing", "Capture website or campaign enquiries, validate the details, route them to the right person and send a timely acknowledgement."],
      ["Document handling", "Extract key fields from recurring forms or documents, flag low-confidence results and send exceptions for a person to review."],
      ["Connected operations", "Sync approved updates between spreadsheets, CRM tools, email and internal systems with clear failure alerts."]
    ],
    differentiator: "We map the real process before choosing n8n, an API integration or a small custom service. AI only enters the flow where it adds value; approvals, exceptions, logs and a usable handover are planned from the start.",
    flowLabel: "Illustrative n8n workflow · not a live system",
    flowSteps: ["Webhook trigger", "Validate & route", "AI extraction", "Human review", "Update business tools"]
  },
  "web-development": {
    fit: "For a business website, landing page or web application that needs to explain the offer clearly and work smoothly on phones, tablets and desktop.",
    examples: [
      ["Business websites", "Present services, proof, location and contact options in a structure customers can understand quickly."],
      ["Product and service journeys", "Build catalogues, project showcases and landing pages that answer buyer questions and guide a next step."],
      ["Web applications", "Create portals, dashboards and custom browser-based workflows when a brochure site is not enough."]
    ],
    differentiator: "We connect content structure, responsive design and working forms early, so the site is planned around the visitor journey and the way your team will maintain it.",
    flowLabel: "From first brief to a dependable launch",
    flowSteps: ["Audience & goals", "Page structure", "Responsive design", "Build & connect", "Test & launch"]
  },
  "seo-digital-marketing": {
    fit: "For teams that need clearer search visibility, useful content and a measurable plan for reaching customers who are already looking for their service.",
    examples: [
      ["Technical SEO review", "Prioritise crawl, indexing, page experience, metadata and internal-link issues that can be addressed on the site."],
      ["Service-page keyword mapping", "Match one clear search intent to each relevant page and shape titles, headings and copy around real customer questions."],
      ["Local and content planning", "Improve location information and Google Business Profile foundations, then plan useful supporting pages and articles."]
    ],
    differentiator: "We connect search intent to a real service and a clear enquiry path. We report what changed and what to try next; no one can promise a fixed ranking or timeline.",
    flowLabel: "A practical organic growth cycle",
    flowSteps: ["Review current site", "Map search intent", "Improve key pages", "Publish useful content", "Measure & refine"]
  },
  "lead-generation": {
    fit: "For businesses that want a more reliable route from the right prospect discovering them to a qualified, timely conversation.",
    examples: [
      ["Audience and offer fit", "Define the customer profile, problem and offer before deciding where to find prospects."],
      ["Enquiry capture", "Create focused landing pages and forms that collect only the information the team needs to respond."],
      ["Lead follow-up systems", "Organise lead status, ownership and reminders through a CRM or a practical existing tool."]
    ],
    differentiator: "We work on the whole hand-off from discovery to follow-up, not just a contact list. Lead quality and sales depend on market fit and follow-through, so we make the process measurable instead of promising a volume.",
    flowLabel: "From relevant prospect to sales conversation",
    flowSteps: ["Define target fit", "Reach & attract", "Capture enquiry", "Qualify & assign", "Follow up"]
  },
  "ai-video-marketing": {
    fit: "For a product or service that needs a sharper short-form story for social channels, a launch or a digital campaign.",
    examples: [
      ["Product explainers", "Turn features and benefits into a short visual story with a clear opening and one useful next step."],
      ["Social video variations", "Prepare vertical edits, captions and message variations for the channels in your publishing plan."],
      ["Campaign creative", "Develop a concept, script and visual direction, then use suitable AI-assisted production tools where they help."]
    ],
    differentiator: "The message and brand direction come first. We review AI-generated material for consistency and prepare practical edit variants; we do not promise viral reach.",
    flowLabel: "From message to channel-ready creative",
    flowSteps: ["Audience & goal", "Hook & script", "Visual direction", "Produce & refine", "Channel versions"]
  },
  "custom-saas-software": {
    fit: "For teams whose important work is spread across spreadsheets, disconnected apps or processes that off-the-shelf software does not fit well.",
    examples: [
      ["Internal business tools", "Build role-aware dashboards and workflows for the records, approvals and tasks your team actually uses."],
      ["Customer portals", "Give customers a clear place to submit requests, see status or work with the services you provide."],
      ["SaaS product foundations", "Shape an MVP, core data model and product workflow that can be tested before expanding the feature set."]
    ],
    differentiator: "We identify the smallest useful release, make the workflow reviewable early and document the system so the next phase has a clear foundation.",
    flowLabel: "A product path shaped around your users",
    flowSteps: ["User needs", "MVP scope", "Prototype & data", "Build & validate", "Release & improve"]
  },
  "mobile-app-development": {
    fit: "For customer or team tasks that are genuinely easier to complete on a phone, with a clear reason for an app instead of a responsive website.",
    examples: [
      ["Customer experiences", "Plan focused journeys for booking, account tasks, service access or product use on a mobile device."],
      ["Team applications", "Support field, stock or operational tasks with appropriate data access and connectivity requirements."],
      ["App prototypes and MVPs", "Test the core journey and integrations before committing to a larger release scope."]
    ],
    differentiator: "We first check whether an app is the right product shape. If it is, we focus on user journeys, API boundaries, device behaviour and release preparation from the outset.",
    flowLabel: "From a clear use case to a tested app",
    flowSteps: ["Use case", "User journeys", "App & API design", "Build & device QA", "Release preparation"]
  },
  "data-engineering-etl": {
    fit: "For teams combining information from spreadsheets, databases, APIs or business tools and needing a repeatable, trustworthy data flow.",
    examples: [
      ["ETL and ELT pipelines", "Move source data into reporting or operational destinations with documented transformations."],
      ["Data quality checks", "Validate required fields, formats and duplicates, then make failures visible for investigation."],
      ["API and file integrations", "Schedule dependable imports and syncs while accounting for credentials, API limits and ownership."]
    ],
    differentiator: "We treat validation and failure handling as part of the pipeline, not a later add-on, and connect the result to the reporting or process that needs it.",
    flowLabel: "A dependable data pipeline",
    flowSteps: ["Connect sources", "Extract records", "Transform & validate", "Load destination", "Monitor quality"]
  },
  "data-analytics-visualisation": {
    fit: "For decision-makers who need answers from business data but are spending too long assembling reports or reconciling different figures.",
    examples: [
      ["Management dashboards", "Bring agreed sales, operations or finance measures into a view suited to regular decisions."],
      ["KPI and reporting design", "Define how each measure is calculated and who uses it before choosing a chart."],
      ["Data storytelling", "Explain important changes, exceptions and trends in plain language alongside the visual report."]
    ],
    differentiator: "We start with the decisions and definitions behind the charts. This keeps the dashboard focused, easier to validate and more useful in day-to-day reviews.",
    flowLabel: "From raw information to a useful decision",
    flowSteps: ["Connect data", "Agree KPIs", "Check quality", "Build dashboard", "Review decisions"]
  },
  "hrms-business-systems": {
    fit: "For growing teams that need employee records, requests, approvals or everyday operations organised with clearer ownership and access.",
    examples: [
      ["People operations", "Plan employee records and routine workflows such as leave or internal requests around your existing policy."],
      ["Approval systems", "Make status, responsible roles and next actions easier to see across internal processes."],
      ["Connected operations", "Integrate relevant HR or business data with other systems where suitable APIs and permissions exist."]
    ],
    differentiator: "We map responsibilities and data access before building screens. We keep privacy and qualified payroll or statutory review in scope rather than implying software replaces that advice.",
    flowLabel: "Clear ownership through everyday operations",
    flowSteps: ["Employee request", "Role check", "Manager review", "HR action", "Status recorded"]
  },
  "technology-consulting": {
    fit: "For leaders choosing a platform, planning a digital product or trying to understand what to improve before investing in a build.",
    examples: [
      ["Technology and workflow review", "Document current tools, hand-offs, constraints and the business problem behind the request."],
      ["Platform and architecture options", "Compare workable approaches against integration, ownership, support and cost considerations."],
      ["Prioritised roadmap", "Turn findings into a phased brief with decisions, dependencies and practical next steps."]
    ],
    differentiator: "Recommendations follow the business requirements. We explain trade-offs in plain language and can keep the advisory work independent from a later implementation scope.",
    flowLabel: "A decision path with visible trade-offs",
    flowSteps: ["Clarify goals", "Review current tools", "Compare options", "Prioritise changes", "Agree roadmap"]
  },
  "cybersecurity-digital-trust": {
    fit: "For small and growing organisations that want clearer everyday security practices and a prioritised starting point for reducing digital risk.",
    examples: [
      ["Access and account habits", "Review multi-factor authentication, role access, recovery ownership and common account risks."],
      ["Staff awareness", "Prepare practical guidance for spotting suspicious messages and reporting them safely."],
      ["Readiness planning", "Organise backup, contact and incident-response considerations, with specialist testing referred where needed."]
    ],
    differentiator: "We focus on practical readiness and clearly identify when specialist assessment is needed. This page does not claim penetration testing, certification or guaranteed protection.",
    flowLabel: "A practical readiness review",
    flowSteps: ["Map key accounts", "Review current habits", "Prioritise gaps", "Assign actions", "Revisit readiness"]
  }
};