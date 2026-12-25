// ---------------------------------------------------------------------------
// Per-industry and per-capability page content.
// Example content + open-source (Unsplash) photos — replace with real figures.
// Images reuse the downloaded /insights photos as placeholders.
// ---------------------------------------------------------------------------

export type Stat = { value: string; label: string };

export type DetailPage = {
  slug: string;
  name: string;
  kind: "industry" | "capability";
  image: string; // hero banner
  valueProp: string; // one line under the title
  intro: string; // the challenge-and-solution paragraph
  stats: [Stat, Stat, Stat];
  insights: number[]; // indices into lib/content insights (0-5)
  experts: string[]; // partner names from lib/content leadership
};

const img = (n: number) => `/insights/insight-${n}.jpg`;

export const industryPages: DetailPage[] = [
  {
    slug: "food-beverage",
    name: "Food & Beverages",
    kind: "industry",
    image: img(2),
    valueProp:
      "We help food & beverage leaders modernize packaging, quality, and supply chains so brands move faster from concept to shelf.",
    intro:
      "Food & beverage brands face shifting consumer expectations, sustainability mandates, and volatile input costs. Winning brands treat packaging and supply chain not as cost centers but as sources of competitive advantage. We redesign packaging systems, harden quality programs, and build resilient sourcing networks that protect margin and the shelf alike.",
    stats: [
      { value: "18%", label: "Average packaging cost reduction across engagements" },
      { value: "2x", label: "Faster concept-to-shelf cycles after redesign" },
      { value: "40+", label: "F&B transformation programs delivered" },
    ],
    insights: [1, 0],
    experts: ["Vikas Singh", "Supriya Singh", "Bibhu Mohapatra"],
  },
  {
    slug: "pharma",
    name: "Pharmaceuticals & Life Sciences",
    kind: "industry",
    image: img(3),
    valueProp:
      "We keep quality and compliance non-negotiable while protecting cost and speed across pharma and life-science operations.",
    intro:
      "In pharma and life sciences, a single quality or compliance miss can halt a product. We strengthen GMP and quality systems, de-risk serialization and packaging, and design cold-chain and distribution networks that stay compliant without sacrificing cost or speed to patients.",
    stats: [
      { value: "99.9%", label: "Target batch-release reliability" },
      { value: "25%", label: "Lead-time reduction in cold-chain lanes" },
      { value: "30+", label: "Regulated packaging programs delivered" },
    ],
    insights: [2, 1],
    experts: ["Supriya Singh", "Vikas Singh", "Bibhu Mohapatra"],
  },
  {
    slug: "cpg",
    name: "Consumer Packaged Goods",
    kind: "industry",
    image: img(2),
    valueProp:
      "We drive end-to-end optimization for CPG — from sourcing and packaging to the shelf and back.",
    intro:
      "CPG margins are won and lost across a long value chain. We take cost out end to end — rationalizing packs and formats, sharpening sourcing, and tightening demand and supply planning — so you free up cash and respond faster to the shelf.",
    stats: [
      { value: "12-20%", label: "Cost-out across packaging and sourcing" },
      { value: "15%", label: "Working-capital release" },
      { value: "50+", label: "CPG engagements delivered" },
    ],
    insights: [0, 1],
    experts: ["Vikas Singh", "Supriya Singh", "Bibhu Mohapatra"],
  },
  {
    slug: "retail",
    name: "Retail & E-Commerce",
    kind: "industry",
    image: img(1),
    valueProp:
      "We modernize the digital supply chain for retail and e-commerce — fulfillment, inventory, and the systems that connect them.",
    intro:
      "Omnichannel demand exposes every weak link in fulfillment and inventory. We redesign the network, fix availability, and modernize the commerce technology underneath — so orders flow, returns shrink, and customers get what they ordered when they expect it.",
    stats: [
      { value: "22%", label: "Improvement in order availability" },
      { value: "30%", label: "Lower cost-to-serve on key lanes" },
      { value: "35+", label: "Fulfillment programs delivered" },
    ],
    insights: [0, 3],
    experts: ["Bibhu Mohapatra", "Vikas Singh", "Ankit Singh"],
  },
  {
    slug: "hospitality",
    name: "Hospitality & Food Service",
    kind: "industry",
    image: img(5),
    valueProp:
      "Owner-operators help hospitality and food-service businesses run tighter operations and scale without losing the guest experience.",
    intro:
      "Growth breaks the systems that got a restaurant business here. We bring an owner's perspective to the operating model, labor and procurement, and the standards that let you scale from a handful of units to many — without diluting the guest experience that built the brand.",
    stats: [
      { value: "3-6pts", label: "Margin improvement at the unit level" },
      { value: "10x", label: "Units scaled under one operating model" },
      { value: "20+", label: "Multi-unit operators advised" },
    ],
    insights: [4, 0],
    experts: ["Bobby Bandhohal", "Bibhu Mohapatra"],
  },
  {
    slug: "it",
    name: "Information Technology",
    kind: "industry",
    image: img(3),
    valueProp:
      "We deliver digital solutions and IT services that make operations run — integrated systems, trusted data, and practical automation.",
    intro:
      "Operations only move as fast as the systems behind them. We integrate the estate, clean up the data, and ship practical automation and AI — modernizing legacy systems and safeguarding transactions so technology becomes an advantage, not a constraint.",
    stats: [
      { value: "40%", label: "Reduction in manual process time" },
      { value: "99.95%", label: "Target transaction uptime" },
      { value: "25+", label: "Modernization programs delivered" },
    ],
    insights: [2, 3],
    experts: ["Ankit Singh", "Bibhu Mohapatra"],
  },
  {
    slug: "others",
    name: "Others",
    kind: "industry",
    image: img(1),
    valueProp:
      "Our cross-industry advisory brings operator experience to any business where supply chains, assets, and execution decide the outcome.",
    intro:
      "Many challenges don't fit neatly into one sector. Our cross-industry advisory brings the same operator discipline — diligence, operational redesign, and hands-on delivery — to any business where supply chains, assets, and execution decide whether the numbers work.",
    stats: [
      { value: "15-30%", label: "Typical cost-out across engagements" },
      { value: "90 days", label: "To first measurable impact" },
      { value: "120+", label: "Programs delivered across sectors" },
    ],
    insights: [0, 5],
    experts: ["Bibhu Mohapatra", "Vikas Singh"],
  },
];

export const capabilityPages: DetailPage[] = [
  {
    slug: "packaging",
    name: "Packaging Services",
    kind: "capability",
    image: img(2),
    valueProp:
      "From concept to line, we design packaging that protects the product, delights the customer, and takes cost and carbon out of every unit.",
    intro:
      "Packaging is where cost, carbon, quality, and brand meet. We design and develop packaging, optimize materials and formats, and run line trials and qualification — lightweighting and cutting cost without compromising protection or the shelf.",
    stats: [
      { value: "18%", label: "Average packaging cost reduction" },
      { value: "30%", label: "Material / carbon reduction achieved" },
      { value: "40+", label: "Packaging programs delivered" },
    ],
    insights: [1, 5],
    experts: ["Supriya Singh", "Vikas Singh"],
  },
  {
    slug: "supply-chain",
    name: "Supply Chain Management",
    kind: "capability",
    image: img(1),
    valueProp:
      "We redesign the end-to-end network — reducing cost and lead time while building the resilience to absorb shocks.",
    intro:
      "Resilience is now a board-level metric. We redesign the network and footprint, sharpen strategic sourcing, and tighten S&OP and inventory — balancing cost, risk, and speed so the chain holds when conditions change.",
    stats: [
      { value: "12-20%", label: "Network and sourcing cost-out" },
      { value: "25%", label: "Lead-time reduction on key lanes" },
      { value: "$2.5B+", label: "Value created across engagements" },
    ],
    insights: [0, 2],
    experts: ["Bibhu Mohapatra", "Vikas Singh"],
  },
  {
    slug: "project-management",
    name: "Project Management",
    kind: "capability",
    image: img(4),
    valueProp:
      "We run complex capital and transformation programs to enterprise standards — on time, on budget, and delivering the value case.",
    intro:
      "Most large programs deliver the asset but not the outcome. We stand up the PMO, run capital delivery to enterprise standards, and wire value realization and stage-gate governance in from day one — so programs land on time, on budget, and on value.",
    stats: [
      { value: "95%", label: "On-time, on-budget delivery" },
      { value: "20+", label: "Years average partner delivery experience" },
      { value: "500+", label: "Projects delivered" },
    ],
    insights: [3, 0],
    experts: ["Bibhu Mohapatra", "Khubno Pathan"],
  },
  {
    slug: "it-services",
    name: "IT Services",
    kind: "capability",
    image: img(3),
    valueProp:
      "We modernize the technology that runs operations — connecting systems, cleaning up data, and shipping tools people use.",
    intro:
      "We integrate ERP and systems, build trusted data and analytics platforms, and ship practical AI and automation — modernizing legacy systems and safeguarding transactions so technology accelerates the operation instead of slowing it down.",
    stats: [
      { value: "40%", label: "Manual process time removed" },
      { value: "99.95%", label: "Target transaction uptime" },
      { value: "10+", label: "Years in secure enterprise software" },
    ],
    insights: [2, 3],
    experts: ["Ankit Singh"],
  },
  {
    slug: "asset-management",
    name: "Asset Management",
    kind: "capability",
    image: img(1),
    valueProp:
      "We get more from the assets you already own — improving reliability, utilization, and total cost of ownership.",
    intro:
      "The cheapest capacity is the asset you already own. We set asset strategy across the lifecycle, lift reliability and utilization, and optimize the CapEx-versus-OpEx mix so total cost of ownership comes down across the fleet.",
    stats: [
      { value: "15%", label: "Improvement in asset utilization (OEE)" },
      { value: "20%", label: "Reduction in total cost of ownership" },
      { value: "30+", label: "Asset programs delivered" },
    ],
    insights: [3, 5],
    experts: ["Bibhu Mohapatra", "Khubno Pathan"],
  },
  {
    slug: "restaurant-management",
    name: "Restaurant Management",
    kind: "capability",
    image: img(5),
    valueProp:
      "Owner-operators who have run the floor help you scale operations, standards, and margins across every unit.",
    intro:
      "We bring an owner-operator's perspective to the operating model, labor and scheduling, procurement and menu costing, and the standards that let you scale multi-unit — lifting margin at the unit level without losing the guest experience.",
    stats: [
      { value: "3-6pts", label: "Unit-level margin improvement" },
      { value: "10x", label: "Units scaled under one model" },
      { value: "20+", label: "Multi-unit operators advised" },
    ],
    insights: [4, 0],
    experts: ["Bobby Bandhohal"],
  },
  {
    slug: "human-capital",
    name: "Human Capital",
    kind: "capability",
    image: img(4),
    valueProp:
      "We design the organization and build the capability so change outlasts the engagement.",
    intro:
      "Change sticks when the organization is designed for it. We design the org, set workforce strategy, and build capability and change management — so the right people, structure, and skills carry the gains long after we leave.",
    stats: [
      { value: "85+", label: "Combined years of operating leadership" },
      { value: "90 days", label: "To an operating-model redesign" },
      { value: "6", label: "Partners who do the work" },
    ],
    insights: [3, 0],
    experts: ["Bibhu Mohapatra", "Khubno Pathan"],
  },
  {
    slug: "sustainability",
    name: "Sustainability",
    kind: "capability",
    image: img(6),
    valueProp:
      "We turn ESG commitments into credible, value-creating programs — decarbonization and circularity that also improve the P&L.",
    intro:
      "ESG only lasts when it also pays. We build decarbonization roadmaps, sustainable packaging and supply programs, and ESG strategy and reporting — embedding circularity in a way that improves the P&L, not just the pledge.",
    stats: [
      { value: "30%", label: "Packaging carbon reduction achieved" },
      { value: "2026", label: "Net-zero roadmaps built to date" },
      { value: "25+", label: "Sustainability programs delivered" },
    ],
    insights: [5, 1],
    experts: ["Supriya Singh", "Vikas Singh"],
  },
];

export function findPage(kind: "industry" | "capability", slug: string) {
  const list = kind === "industry" ? industryPages : capabilityPages;
  return list.find((p) => p.slug === slug);
}
