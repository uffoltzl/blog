import type { WorkItemInput } from "@/lib/work";

export const work: WorkItemInput[] = [
  {
    title: "FFCP Timeline Game",
    kind: "project",
    year: 2026,
    summary:
      "I created this project for a film festival called FFCP, where I volunteer. Many spectators complain about having to wait before entering the cinema. I wanted to create a game to entertain them while they waited. I added a backend to keep track of who arrived first to offer them a gift. However, it had to be free and secure.",
    stack: ["Next", "Supabase"],
    links: [{ label: "Website", href: "https://ffcp-timeline.netlify.app/" }],
    featured: true,
  },
  {
    title: "FFCP Schedule",
    kind: "project",
    year: 2022,
    summary:
      "I made this project for a film festival called FFCP, for which I am a volunteer. The idea was to create a scheduling tool to help spectators who struggle to determine when to watch a film (there are several sessions for each film, some of which conflict with each other). Users can select the films they want to watch and their availability, and an algorithm will generate their schedule.",
    stack: ["React"],
    links: [{ label: "Website", href: "https://my-ffcp.netlify.app/" }],
    featured: true,
  },
  {
    title: "Accessibility claude plugin",
    kind: "oss",
    year: 2025,
    summary:
      "The EAA enforces accessibility within websites and apps, but many developers do not know how to integrate its rules. To simplify the process, I created a Claude plugin that suggests accessibility improvements in React Native and Flutter applications, covering screen readers, color contrast, and animations (tv and web support upcoming).",
    stack: ["Claude"],
    links: [{ label: "Source", href: "https://github.com/theodo-group/claude-plugins" }],
    featured: true,
  },
  {
    title: "AI Doesn't See Your UI: What It Takes to Audit Accessibility with LLMs",
    kind: "talk",
    year: 2026,
    venue: "react con Berlin",
    summary:
      "\"Check if my app has accessible colors.\" This was my first prompt to Claude to ensure compliance with the European Accessibility Act. The results were catastrophic: hallucinated colors, incorrect contrast calculations, and no UI interaction. In this talk, we'll follow the journey from a naive \"take a screenshot and ask Claude\" prototype to a system capable of performing meaningful accessibility color audits on React Native.",
    links: [
      { label: "Slides", href: "https://github.com/uffoltzl" }, // TODO: add slides
      { label: "Video", href: "https://www.youtube.com/watch?v=Mkg587MDwOk" },
    ],
    featured: true,
  },
  {
    title: "The Journey of a Breakpoint in React Native",
    kind: "talk",
    year: 2026,
    venue: "React Native connection",
    summary:
      "What actually happens when you open React Native DevTools? What happens when you hit a breakpoint? Most developers treat the debugger as a black box, but understanding its architecture reveals a fascinating system hiding in plain sight. This talk explores every layer of the React Native debugger, including Metro's Inspector Proxy, the Chrome DevTools Protocol, Hermes's built-in inspector, and React DevTools integration. It's always best to understand what tools will be used to debug your problems.",
    links: [
      { label: "Video", href: "https://www.youtube.com/watch?v=Mkg587MDwOk" }, // TODO: update
    ],
    featured: true,
  },
  {
    title: "OkLab in React Native",
    kind: "oss",
    year: 2024,
    summary:
      "Our eyes can see more colors than our screens can display. However, thanks to technological advancements, the range of colors visible on screens has expanded. The goal here is to make those new colors usable in React Native.",
    stack: ["React Native"],
    links: [{ label: "RFC (implementation still in progress)", href: "https://github.com/react-native-community/discussions-and-proposals/pull/871" }],
  },
  {
    title: "React Native and the Quest for the Perfect Color",
    kind: "talk",
    year: 2025,
    venue: "React Native Connection",
    summary:
      "The world of mobile development is ever-evolving, and color rendering is no exception. Historically, React Native has supported the RGB color space, which, while ubiquitous, is rooted in the technical constraints of cathode ray tubes rather than human perception. This talk explores our journey to integrate the OkLab color space into React Native — a perceptual color model that aligns more closely with how humans see and process colors, which is already an adopted standard used in Photoshop and new browsers (CSS4).",
    links: [{ label: "Video", href: "https://www.youtube.com/watch?v=QPszEix4pRA" }],
  },
  {
    title: "How to prioritize training on your project?",
    kind: "talk",
    year: 2022,
    venue: "Human Talks Paris",
    summary:
      "A team that lacks autonomy can put a project at risk. If an entire project hinges on one person who answers everyone else’s questions, what happens when that person goes on vacation or falls ill? The long-term solution lies in training. Many overlook it, fearing it will eat into an already tight schedule—but with the right approach, 15 minutes is all it takes!",
    links: [{ label: "Video in French", href: "https://www.youtube.com/watch?v=EBSn3eDMkgg" }],
  },
];
