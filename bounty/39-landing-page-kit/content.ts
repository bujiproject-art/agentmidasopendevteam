export const templateIds = [
  "workspace",
  "studio",
  "workshop",
  "guide",
  "launch",
] as const;

export type TemplateId = (typeof templateIds)[number];

export interface TemplateDefinition {
  id: TemplateId;
  name: string;
  category: string;
  headline: string;
  description: string;
  action: string;
}

export const templates: readonly TemplateDefinition[] = [
  {
    id: "workspace",
    name: "The workspace",
    category: "Product",
    headline: "Make room for your best work.",
    description:
      "A clear product story with a working dashboard preview, a simple process and answers close at hand.",
    action: "Explore the workspace",
  },
  {
    id: "studio",
    name: "The studio",
    category: "Service",
    headline: "Good ideas deserve a sharper launch.",
    description:
      "An editorial service page that turns a project idea into a useful, downloadable inquiry brief.",
    action: "Meet the studio",
  },
  {
    id: "workshop",
    name: "The gathering",
    category: "Event",
    headline: "Build something worth opening.",
    description:
      "A focused workshop page with session selection, a real agenda and an honest reservation demo.",
    action: "See the workshop",
  },
  {
    id: "guide",
    name: "The field guide",
    category: "Resource",
    headline: "A better launch starts on paper.",
    description:
      "A practical resource page with a chapter preview and a checklist you can actually download.",
    action: "Open the guide",
  },
  {
    id: "launch",
    name: "The next chapter",
    category: "Waitlist",
    headline: "Less noise. More possibility.",
    description:
      "A quiet, focused launch page that explains an early concept and makes the next step clear.",
    action: "Preview the launch",
  },
];

export function isTemplateId(value: string): value is TemplateId {
  return templateIds.some((id) => id === value);
}

export function getTemplate(id: TemplateId): TemplateDefinition {
  const template = templates.find((entry) => entry.id === id);
  if (!template) throw new Error(`Unknown template: ${id}`);
  return template;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const workspaceFaqs: readonly FaqItem[] = [
  {
    question: "What can I try in this preview?",
    answer:
      "Switch between the Overview and Activity tabs, explore the example workflow, and open the questions here. All projects and activity are illustrative demo content.",
  },
  {
    question: "Does this create an Agent Midas account?",
    answer:
      "No. This template runs locally and does not create accounts or connect to a live workspace. The developer program link below goes to the official site.",
  },
  {
    question: "Can this page fit a different product?",
    answer:
      "Yes. Replace the typed content, dashboard sample and action links with your own verified product information. The layout and accessible interactions can stay.",
  },
];

export interface WorkshopSession {
  id: string;
  shortDate: string;
  date: string;
  time: string;
  focus: string;
}

export const workshopSessions: readonly WorkshopSession[] = [
  {
    id: "feb-17",
    shortDate: "FEB 17",
    date: "Wednesday, 17 February 2027",
    time: "15:00–16:30 UTC",
    focus: "From rough idea to first screen",
  },
  {
    id: "feb-19",
    shortDate: "FEB 19",
    date: "Friday, 19 February 2027",
    time: "09:00–10:30 UTC",
    focus: "From rough idea to first screen",
  },
];

export interface GuideChapter {
  title: string;
  duration: string;
  text: string;
  takeaways: readonly string[];
}

export const guideChapters: readonly GuideChapter[] = [
  {
    title: "Find the one thing that matters",
    duration: "5 min",
    text: "Before you choose a layout, write down who the page serves and the single step you want that person to take.",
    takeaways: [
      "Name one audience and one problem.",
      "Write one clear outcome in everyday language.",
      "Choose the action that follows naturally.",
    ],
  },
  {
    title: "Build a story people can follow",
    duration: "7 min",
    text: "Give each section a job. Start with a clear promise, show how it works, answer the real questions, then offer a useful next step.",
    takeaways: [
      "Show the product or service early.",
      "Use evidence you can verify.",
      "Remove sections that repeat the same point.",
    ],
  },
  {
    title: "Make the next step feel simple",
    duration: "6 min",
    text: "A form should ask only for what you need. Tell people what will happen next and give them clear feedback when they act.",
    takeaways: [
      "Use a specific action label.",
      "Label every field and explain errors.",
      "Set an honest expectation after submission.",
    ],
  },
  {
    title: "Check the details before you share",
    duration: "6 min",
    text: "Try the page on a small screen, navigate with a keyboard, check every destination, and make sure the copy says only what you can support.",
    takeaways: [
      "Check mobile layout and text size.",
      "Follow every button and download.",
      "Measure real results after launch.",
    ],
  },
];

export const launchChecklist = `THE MIDAS LAUNCH CHECKLIST\nIllustrative educational resource · Landing Page Template Kit #39\n\nCLARITY\n[ ] Name one audience and the problem you help solve.\n[ ] Describe the outcome without unsupported claims.\n[ ] Choose one primary action.\n\nCONTENT\n[ ] Show a real example or label illustrative content.\n[ ] Explain how the experience works.\n[ ] Answer the questions a new visitor would ask.\n[ ] Confirm that you have permission to use every quote and image.\n\nEXPERIENCE\n[ ] Check the page at a 375px viewport.\n[ ] Navigate every action using only a keyboard.\n[ ] Label all form fields and explain errors in text.\n[ ] Verify every link and download.\n[ ] Respect reduced-motion preferences.\n\nBEFORE LAUNCH\n[ ] Replace demo content and connect production services.\n[ ] Publish a clear privacy notice for any data collected.\n[ ] Define the event you will measure and a baseline.\n[ ] Test with actual users before making conversion claims.\n\nThis is a sample checklist, not a claim of measured conversion performance.\n`;
