export interface Project {
  number: string
  title: string
  category: string
  description: string
  contribution: string
  recognition?: string
  stackLabel?: string
  technologies: string[]
  links: { url: string; label: string }[]
  note?: string
}

export const projects: Project[] = [
  {
    "number": "01",
    "title": "A3 Sky Curtains",
    "category": "Client Project · Web Development",
    "description": "A responsive product website developed from Figma designs, featuring organized product categories and a polished browsing experience.",
    "contribution": "Independently developed the frontend from Figma designs, implementing responsive layouts and product category interfaces.",
    "technologies": [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS"
    ],
    "links": [
      {
        "url": "https://a3skycurtains.vercel.app/",
        "label": "Live website"
      },
      {
        "url": "https://github.com/betty1207/a3sky",
        "label": "GitHub"
      }
    ]
  },
  {
    "number": "02",
    "title": "Smart Maternal System",
    "category": "Healthcare Technology · Team project",
    "description": "A maternal and child healthcare follow-up and referral system designed to support healthcare workers and mothers through digital health services.",
    "contribution": "Contributed to the UI/UX design and led much of the Next.js frontend development, while also contributing to parts of the NestJS backend as part of a collaborative team.",
    "recognition": "Selected among the Top 10 BSc capstone projects at Bahir Dar Institute of Technology, Faculty of Computing.",
    "stackLabel": "Team stack",
    "technologies": [
      "Next.js",
      "React",
      "TypeScript",
      "NestJS",
      "MongoDB",
      "Flutter",
      "Dart"
    ],
    "links": [
      {
        "url": "https://smart-maternal-system-demo.vercel.app/",
        "label": "Live demo"
      },
      {
        "url": "https://github.com/betty1207/smart-maternal-system-demo",
        "label": "GitHub"
      }
    ]
  },
  {
    "number": "03",
    "title": "Innovatex Careers",
    "category": "Career Technology",
    "description": "An applicant-facing recruitment website where candidates can explore technology opportunities, submit application details, and upload their CVs through an integrated application form.",
    "contribution": "Developed the applicant-facing website and application workflow, including form validation, CV uploads, and integration with Google Apps Script for submission handling.",
    "technologies": [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Google Apps Script"
    ],
    "links": [
      {
        "url": "https://innovatex-careers.vercel.app/",
        "label": "Live website"
      },
      {
        "url": "https://github.com/betty1207/innovatex-careers",
        "label": "GitHub"
      }
    ]
  },
  {
    "number": "04",
    "title": "AI Link Analysis",
    "category": "AI & Backend Development",
    "description": "An AI-powered website analysis API that extracts website content and generates structured business and marketing insights.",
    "contribution": "Developed a Python API that combines website content extraction with Google’s Gemini API to generate structured website analysis.",
    "technologies": [
      "Python",
      "FastAPI",
      "Google Gemini API",
      "HTTPX",
      "BeautifulSoup",
      "Pydantic",
      "Pytest"
    ],
    "links": [
      {
        "url": "https://ai-link-analysis-f9ot.onrender.com/docs",
        "label": "API documentation"
      },
      {
        "url": "https://ai-link-analysis-f9ot.onrender.com",
        "label": "Live API"
      },
      {
        "url": "https://github.com/betty1207/ai-link-analysis",
        "label": "GitHub"
      }
    ],
    "note": "The free hosting service may take a moment to wake up after a period of inactivity."
  }
]
