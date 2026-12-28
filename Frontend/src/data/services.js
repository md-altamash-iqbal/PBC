import residential from "../assets/services/residential.jpg";
import commercial from "../assets/services/commercial.jpg";
import interior from "../assets/services/interior.jpg";
import supervision from "../assets/services/supervision.jpg";
import estimation from "../assets/services/estimation.jpg";
import renovation from "../assets/services/renovation.jpg";
import design from "../assets/about/design.jpg";
import construction from "../assets/about/construction.jpg";

// Photos for existing slugs. Catalog text comes from Spring Boot.
export const servicePhotos = new Map([
  ["architectural-consultancy", design],
  ["structural-design", construction],
  ["construction-services", residential],
  ["interior-design", interior],
  ["site-supervision", supervision],
  ["building-planning", commercial],
  ["cost-estimation", estimation],
  ["renovation-remodeling", renovation],
]);

export const faqsData = [
  {
    question: "How long does a typical construction project take?",
    answer:
      "A standard residential duplex usually takes 8 to 14 months depending on built-up area, finishes, and approvals. We share a clear milestone schedule before work begins.",
  },
  {
    question: "Do you provide 3D elevation and floor plans?",
    answer:
      "Yes. Our architectural team provides 2D floor plans, structural drawings, and realistic 3D front elevations before construction starts.",
  },
  {
    question: "What approvals and permissions do you handle?",
    answer:
      "We prepare compliant submission drawings and guide you through the municipal approval process in Patna, Danapur, and surrounding areas.",
  },
  {
    question: "How do you ensure quality in construction?",
    answer:
      "We use certified materials, follow engineered structural drawings, and conduct regular on-site inspections by qualified civil engineers at every key stage.",
  },
  {
    question: "Do you provide turnkey construction services?",
    answer:
      "Yes. We offer end-to-end turnkey solutions covering design, structure, brickwork, MEP, interiors, and final handover, as well as consultancy-only packages.",
  },
];
