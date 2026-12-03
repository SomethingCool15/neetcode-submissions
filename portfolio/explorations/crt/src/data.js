// Single source of truth for résumé content.
export const RESUME = {
  name: "GUSTAVO TOMAZELLI",
  title: "SOFTWARE ENGINEER II · TEST AUTOMATION",
  location: "BOURNEMOUTH, UK",
  summary:
    "Software engineer specialising in end-to-end test automation and quality strategy. I build testing frameworks that scale, wire them into CI/CD, and make it easy for whole teams to trust what they ship.",
  links: {
    github: "github.com/SomethingCool15",
    linkedin: "linkedin.com/in/gustavo-tomazelli-198480220",
    email: "gugatomazelli@gmail.com",
  },
  jobs: [
    {
      company: "JPMORGAN CHASE", role: "Software Engineer II", place: "Bournemouth",
      start: "2025-10", end: null,
      bullets: [
        "Architect and maintain automated suites in Selenium + Kotlin; leading the Java → Kotlin migration.",
        "Engineer E2E scenarios for a foreign exchange trading platform under regulatory standards.",
        "Exploratory testing of complex trading flows with cross-functional teams.",
        "Mentor primary school students in coding with Cutebot robotics.",
      ],
      tags: ["Kotlin", "Selenium", "Java", "FX"],
    },
    {
      company: "XTRACT360", role: "Automation Engineer", place: "London",
      start: "2024-02", end: "2025-04",
      bullets: [
        "JSON-driven automation framework for claim processing: -85% test setup time.",
        "Metadata-aware automation that adapts to every client UI configuration.",
        "No-code test configuration so non-technical stakeholders run complex scenarios.",
        "Nightly Cypress Cloud regressions catch critical bugs 16h before business opens.",
        "Rolled out Jira Xray; authored the team's test strategy and automation roadmap.",
      ],
      tags: ["Cypress", "TypeScript", "Postman", "Xray"],
    },
    {
      company: "SERIAL AFFINITY", role: "Automation Engineer", place: "Glasgow",
      start: "2022-10", end: "2024-02",
      bullets: [
        "Led JavaScript → TypeScript migration of the whole test suite; mentored juniors.",
        "API testing framework automating the account lifecycle.",
        "BrowserStack regression pipeline with daily Slack reports.",
        "Championed BDD: Cucumber specs covering 100% of Account user journeys.",
        "QA lead for the Account team; ran three-amigos sessions.",
      ],
      tags: ["TypeScript", "Cucumber", "BrowserStack"],
    },
    {
      company: "TRIPLEPLAY", role: "Junior Developer", place: "Poole",
      start: "2022-02", end: "2022-10",
      bullets: [
        "Backend APIs for customer and device data on large multimedia deployments.",
        "Custom Mocha framework for embedded hardware under strict constraints.",
        "Automated HDMI and web video/audio playback testing.",
      ],
      tags: ["Node.js", "Mocha", "Embedded"],
    },
  ],
  projects: [
    {
      name: "SHINOBI NO MONO", url: "github.com/SomethingCool15/Shinobi-No-Mono",
      text: "Multiplayer 2D RPG inspired by classic Japanese cinema (BYOND). Real-time sync, live admin platform over HTTP, ACID-compliant persistence.",
    },
    {
      name: "NEETCODE SOLUTIONS", url: "github.com/SomethingCool15/neetcode-submissions",
      text: "22 data structures & algorithms problems solved in TypeScript, JavaScript and Java.",
    },
  ],
  skills: {
    "LANGUAGES": ["TypeScript", "JavaScript", "Kotlin", "Java", "React", "Node.js", "DM/BYOND"],
    "TESTING": ["Cypress", "Selenium", "Jest", "Mocha", "Chai", "Cucumber", "Postman", "BrowserStack"],
    "CI/CD": ["Cypress Cloud", "Azure DevOps", "Docker", "Git", "Bitbucket", "Jira Xray"],
    "DATA": ["PostgreSQL", "MySQL", "Firebase"],
    "PRACTICE": ["Agile", "TDD", "BDD", "Code review", "Test strategy"],
  },
  education: "BSc (Hons) Software Engineering, First Class · Bournemouth University · 2022",
};
