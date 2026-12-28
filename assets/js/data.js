/**
 * Structured content for regions, services, lifecycle process, sample dossiers,
 * engagement models, and timezone overlaps.
 */

export const REGIONS = {
  US: {
    id: 'US',
    shortLabel: 'US',
    name: 'United States',
    defaultCode: 'AISC 360 / 303 & OSHA',
    heading: 'Imperial shop packages aligned with US fabricators & AISC standards.',
    description:
      'Complete structural and miscellaneous steel detailing in feet-inches, calibrated for North American shop workflows, RFI coordination with the Engineer of Record, and erection safety rules.',
    codes: 'AISC 360, AISC 303, OSHA, AWS D1.1, NISD',
    units: 'Imperial (ft–in) / Dual',
    deliverables:
      'Shop Drawing, Erection Drawing, Single-Part Drawing, ABM, KISS, DSTV/NC1, DXF, IFC, 3D Model, GA Drawing, Fabrication & Part Drawing, BOQ',
  },
  IN: {
    id: 'IN',
    shortLabel: 'IN',
    name: 'India',
    defaultCode: 'IS 800 / IS 2062',
    heading: 'Fast-turnaround PEB, industrial & commercial steel detailing across India.',
    description:
      'Direct collaboration with Indian fabricators, EPC contractors, and architects on industrial sheds, pipe racks, commercial frames, and custom steelwork — from concept planning to GA and shop releases.',
    codes: 'IS 800 (LSM), IS 875, IS 1893, IS 2062',
    units: 'Metric (mm)',
    deliverables:
      'Shop Drawing, Erection Drawing, Single-Part Drawing, ABM, KISS, DSTV/NC1, DXF, IFC, 3D Model, GA Drawing, Fabrication & Part Drawing, BOQ',
  },
  AU: {
    id: 'AU',
    shortLabel: 'AU',
    name: 'Australia',
    defaultCode: 'AS 4100 / AS/NZS 5131',
    heading: 'Compliant structural steel shop drawings built for Australian yards.',
    description:
      'Metric detailing for commercial, education, warehouse, bridge, and noise wall steelwork adhering to Australian Standards, clean workshop marking conventions, and CNC-ready DSTV exports.',
    codes: 'AS 4100, AS/NZS 5131, AS/NZS 1554, AS 1657',
    units: 'Metric (mm)',
    deliverables:
      'Shop Drawing, Erection Drawing, Single-Part Drawing, ABM, KISS, DSTV/NC1, DXF, IFC, 3D Model, GA Drawing, Fabrication & Part Drawing, BOQ',
  },
};

export const SERVICES = [
  {
    id: 'structural',
    num: '01',
    title: 'Structural Steel Detailing',
    lead: 'Fabrication-ready main steel modeling and drawings built to eliminate shop-floor guesswork and accelerate site erection.',
    deliverables: [
      'Anchor bolt & embed setting plans',
      'Column, beam, truss & bracing shop sheets',
      'Erection plans, elevations & sequence match lines',
      'Single-part / gather sheets & gusset details',
      'Portal frames, mezzanines & crane girders',
      'Girt, purlin & sag-rod framing packages',
    ],
    formats: ['PDF', 'DWG', 'IFC', 'Tekla Model', 'SDS/2'],
  },
  {
    id: 'misc',
    num: '02',
    title: 'Miscellaneous & Architectural Steel',
    lead: 'High-accuracy detailing for stairs, rails, hand drill, access platforms, and exposed architectural steel where tight tolerances show.',
    deliverables: [
      'Straight, switchback & cantilevered stairs',
      'OSHA / AS 1657 handrails & guardrails',
      'Vertical ladders, safety cages & gates',
      'Grating, checkered plate & trench covers',
      'Pipe-rack supports & canopy framing',
      'Bespoke signage & feature steel trims',
    ],
    formats: ['PDF', 'DWG', 'DXF', 'STEP', 'IFC'],
  },
  {
    id: 'connections',
    num: '03',
    title: 'Connection Design & Calculations',
    lead: 'Practical, fabrication-friendly shear, moment, bracing, and base-plate connections engineered for constructability.',
    deliverables: [
      'Moment & shear connection sizing',
      'Column splices & heavy base-plate assemblies',
      'Vertical & roof bracing gusset studies',
      'Stair stringer & anchorage checks',
      'Clear calculation reports for EOR review',
      'Value-engineering alternatives to cut weld/plate cost',
    ],
    formats: ['Calc PDF', 'MathCAD', 'Tekla', 'Descon'],
  },
  {
    id: 'fab',
    num: '04',
    title: 'Fabrication & CNC Support Pack',
    lead: 'Every report and machine file exported directly from the checked 3D model so procurement and CNC lines stay 100% synced.',
    deliverables: [
      'Advance Bill of Materials (ABM) & steel take-off',
      'Shop, field & point-to-point bolt summaries',
      'Area-wise & sequence-wise material lists',
      'Beamline, drill & plate cutting data',
      'Paint surface area & tonnage breakdowns',
      'Model-linked IFC viewers for shop floor tablets',
    ],
    formats: ['DSTV / NC1', 'DXF', 'KSS', 'CSV / XLSX', 'IFC'],
  },
  {
    id: 'bim',
    num: '05',
    title: 'BIM Coordination & Clash Checks',
    lead: 'Clean federated steel models coordinated against architectural, concrete, and MEP trades before steel ever hits the saw.',
    deliverables: [
      'LOD 300–400 structural steel 3D modeling',
      'IFC exchange & multi-trade overlay checks',
      'MEP penetration & headroom clash reports',
      'Paper/PDF-to-CAD & legacy drawing digitization',
      'As-built documentation updates',
      'Interactive 3D review links for non-CAD stakeholders',
    ],
    formats: ['IFC 2x3/4', 'RVT', 'NWC / NWD', 'DWG', 'PDF'],
  },
  {
    id: 'planning',
    num: '06',
    title: 'Project Planning, Checking & RFIs',
    lead: 'Principal-level planning and independent manual checking — ideal for fabricators needing overflow QA or a turnkey detailer.',
    deliverables: [
      'Drawing schedule & sequence release planning',
      'Independent manual check of third-party shop sheets',
      'Structured RFI drafting & EOR tracking logs',
      'Revision clouding & delta impact summaries',
      'Approval comment integration & IFC re-issue',
      'Pre-bid tonnage & detailing-hour estimation',
    ],
    formats: ['RFI Log', 'Markup PDF', 'Schedule XLSX', 'Tracker'],
  },
];

export const PROCESS_STEPS = [
  {
    id: 'step-01',
    num: '01',
    title: 'Scope, Plan & Fixed Quote',
    sla: 'Within 24 hrs',
    body: 'I personally review your structural drawings, specifications, shop preferences, and erection sequences. No sales intermediary — you receive a clear scope breakdown, RFI flag list, realistic release schedule, and transparent fixed or per-ton quotation.',
    output: 'Deliverable: Scope Sheet · Release Schedule · Initial RFI Flags',
  },
  {
    id: 'step-02',
    num: '02',
    title: '3D Modeling, Design & RFI Tracking',
    sla: 'Milestone updates',
    body: 'Our small team builds the fabrication-grade 3D model while I lead connection logic, framing geometry, and open RFI coordination with the Engineer of Record. You receive periodic visual progress snapshots and clash alerts early.',
    output: 'Deliverable: Approval 3D Model · RFI Tracker · GA Plans',
  },
  {
    id: 'step-03',
    num: '03',
    title: 'Dual Automated + Manual QA Checking',
    sla: 'Zero-shortcut gate',
    body: 'Software catches geometry clashes; experienced human eyes catch constructability errors. Every sheet goes through automated numbering/bolt checks followed by my line-by-line manual check for dimensions, weld access, erection clearances, and code compliance.',
    output: 'Deliverable: Red-Checked Approval Set · QA Checklist Sign-Off',
  },
  {
    id: 'step-04',
    num: '04',
    title: 'IFC Release, CNC Pack & Revisions',
    sla: 'Ongoing support',
    body: 'Once approved, the complete Issued-for-Construction package ships cleanly organized by sequence: shop and erection PDFs, ABM, bolt summaries, DSTV/NC1/DXF plate files, KSS data, and IFC models — plus prompt turnaround on site queries.',
    output: 'Deliverable: Complete Fab & CNC Package · IFC Model · As-Builts',
  },
];

export const SAMPLE_PROJECTS = [
  {
    id: 'proj-commercial-us',
    region: 'US',
    category: 'Commercial',
    code: 'AISC 360 / 303',
    title: 'Four-Storey Commercial Office Frame',
    tonnage: '240 US Tons',
    software: 'Tekla Structures',
    timeline: '4 Weeks (2 Sequences)',
    image: 'assets/images/project-commercial-us.jpg',
    imageAlt: 'Multi-storey matte charcoal commercial structural steel frame with diagonal bracing against a soft warm sky',
    summary:
      'Braced moment-frame steel package for a mid-rise commercial building with expedited Sequence 1 anchor bolt and column release.',
    scope: [
      'Full 3D structural modeling from EOR permit drawings',
      '140+ shop sheets covering wide-flange columns, beams, and X-bracing',
      'Pre-bid ABM and expedited Sequence 1 field bolt list',
      'RFI tracking for slab-edge pour stops and MEP duct clearances',
    ],
    deliverables: ['Shop & Erection PDFs', 'ABM & Bolt Lists', 'DSTV / NC1', 'KSS', 'IFC'],
    note: 'Representative sample portfolio entry — swap with your verified project metrics and attach redacted PDFs anytime.',
  },
  {
    id: 'proj-industrial-au',
    region: 'AU',
    category: 'Industrial',
    code: 'AS 4100 / AS/NZS 5131',
    title: 'Clear-Span Portal Warehouse & Pipe Rack',
    tonnage: '185 Metric Tonnes',
    software: 'Tekla Structures',
    timeline: '3.5 Weeks',
    image: 'assets/images/project-industrial-au.jpg',
    imageAlt: 'Interior rhythmic steel bays of a portal-frame industrial warehouse with overhead service pipe rack',
    summary:
      'Long-span portal steelwork, overhead service pipe rack, and cold-formed purlin/girt framing coordinated for automated CNC cutting.',
    scope: [
      'Tapered portal rafter, haunch, and splice detailing',
      'Overhead process pipe-rack framing and hanger supports',
      'Complete workshop marking plans and DXF gusset plates',
      'Manual checking of site splice bolt access and erection order',
    ],
    deliverables: ['Workshop Drawings', 'Marking Plans', 'NC1 Files', 'DXF Plates', 'IFC'],
    note: 'Representative sample portfolio entry — replace with your actual project PDFs and client specs before launch.',
  },
  {
    id: 'proj-connection-in',
    region: 'IN',
    category: 'Connections',
    code: 'IS 800 / Tekla',
    title: 'Heavy Braced Base-Plate & Splice Assembly',
    tonnage: 'Connection Package',
    software: 'Tekla',
    timeline: '10 Days',
    image: 'assets/images/project-connection-bim.jpg',
    imageAlt: 'Close-up 3D studio render of a heavy welded steel column base plate assembly with stiffeners and anchor bolts',
    summary:
      'Engineered gusset, stiffener, and anchor-bolt base-plate assembly designed for high axial uplift and clean workshop weld access.',
    scope: [
      '3D finite-element capacity verification for shear, moment, and uplift',
      'Stiffener layout optimized to reduce plate thickness and weld volume',
      'Anchor bolt template, shear key, and grout clearance drawings',
      'Detailed weld-symbol callouts and sequential assembly notes',
    ],
    deliverables: ['Calc Report PDF', 'Connection Sketches', 'Fabrication DWG', '3D IFC'],
    note: 'Representative sample portfolio entry — swap with stamped/checked calculation samples as available.',
  },
];

export const ENGAGEMENT_MODELS = [
  {
    tag: 'Most Popular',
    title: 'Fixed Lump-Sum',
    desc: 'Ideal for clearly scoped commercial frames, stairs, and miscellaneous steel packages with defined deliverables and milestone payments.',
  },
  {
    tag: 'Volume Fabricators',
    title: 'Per-Ton Pricing',
    desc: 'Straightforward tonnage-based rate for recurring structural steel packages, keeping bid estimating quick and predictable.',
  },
  {
    tag: 'Overflow & Checking',
    title: 'Hourly Advisory',
    desc: 'Flexible principal support for independent drawing checks, RFI cleanup, connection checks, or urgent revision bursts.',
  },
  {
    tag: 'Long-Term Partner',
    title: 'Dedicated Seat',
    desc: 'Reserve dedicated weekly production capacity led directly by me — effectively your own offshore detailing desk without overhead.',
  },
];
