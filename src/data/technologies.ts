export interface Technology {
  name: string
  svg: string
}

export const technologies: Record<string, Technology> = {
  "react": {
    "name": "React",
    "svg": "<g fill=\"none\" stroke=\"#61DAFB\" stroke-width=\"1.1\"><ellipse cx=\"12\" cy=\"12\" rx=\"10.5\" ry=\"4.2\"/><ellipse cx=\"12\" cy=\"12\" rx=\"10.5\" ry=\"4.2\" transform=\"rotate(60 12 12)\"/><ellipse cx=\"12\" cy=\"12\" rx=\"10.5\" ry=\"4.2\" transform=\"rotate(120 12 12)\"/></g><circle cx=\"12\" cy=\"12\" r=\"1.9\" fill=\"#61DAFB\"/>"
  },
  "next": {
    "name": "Next.js",
    "svg": "<circle cx=\"12\" cy=\"12\" r=\"11\" fill=\"#E7EEE9\"/><path d=\"M8.2 7.5v9M8.2 7.5l7.6 9.6M15.8 7.5v6\" stroke=\"#101A19\" stroke-width=\"1.6\" fill=\"none\"/>"
  },
  "vue": {
    "name": "Vue.js",
    "svg": "<path d=\"M1 3h5l6 10.4L18 3h5L12 22z\" fill=\"#41B883\"/><path d=\"M6 3h3.6L12 7.2 14.4 3H18l-6 10.4z\" fill=\"#35495E\"/>"
  },
  "js": {
    "name": "JavaScript",
    "svg": "<rect x=\"1\" y=\"1\" width=\"22\" height=\"22\" rx=\"1.5\" fill=\"#F7DF1E\"/><text x=\"21.5\" y=\"21\" text-anchor=\"end\" font-family=\"Arial,sans-serif\" font-weight=\"700\" font-size=\"10.5\" fill=\"#000\">JS</text>"
  },
  "ts": {
    "name": "TypeScript",
    "svg": "<rect x=\"1\" y=\"1\" width=\"22\" height=\"22\" rx=\"1.5\" fill=\"#3178C6\"/><text x=\"21.5\" y=\"21\" text-anchor=\"end\" font-family=\"Arial,sans-serif\" font-weight=\"700\" font-size=\"10.5\" fill=\"#fff\">TS</text>"
  },
  "html": {
    "name": "HTML",
    "svg": "<path d=\"M3 1h18l-1.6 18L12 22l-7.4-3z\" fill=\"#E34F26\"/><text x=\"12\" y=\"15.5\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-weight=\"700\" font-size=\"9\" fill=\"#fff\">5</text>"
  },
  "css": {
    "name": "CSS",
    "svg": "<path d=\"M3 1h18l-1.6 18L12 22l-7.4-3z\" fill=\"#1572B6\"/><text x=\"12\" y=\"15.5\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-weight=\"700\" font-size=\"9\" fill=\"#fff\">3</text>"
  },
  "tw": {
    "name": "Tailwind CSS",
    "svg": "<path d=\"M12 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.9.2 1.6.9 2.3 1.6C13.700 10.600 15 12 18 12c3.200 0 5.200-1.600 6-4.800-1.200 1.600-2.600 2.200-4.200 1.800-.9-.2-1.600-.9-2.300-1.600C16.300 6.200 15 4.800 12 4.800zM6 12c-3.200 0-5.200 1.600-6 4.800 1.200-1.600 2.600-2.200 4.200-1.800.9.200 1.600.9 2.300 1.600 1.200 1.200 2.500 2.600 5.500 2.600 3.200 0 5.200-1.600 6-4.800-1.200 1.600-2.600 2.200-4.200 1.800-.9-.2-1.600-.9-2.300-1.600C10.300 13.400 9 12 6 12z\" fill=\"#38BDF8\"/>"
  },
  "figma": {
    "name": "Figma",
    "svg": "<path d=\"M8 22a4 4 0 0 0 4-4v-4H8a4 4 0 0 0 0 8z\" fill=\"#0ACF83\"/><path d=\"M4 12a4 4 0 0 1 4-4h4v8H8a4 4 0 0 1-4-4z\" fill=\"#A259FF\"/><path d=\"M4 6a4 4 0 0 1 4-4h4v8H8a4 4 0 0 1-4-4z\" fill=\"#F24E1E\"/><path d=\"M12 2h4a4 4 0 0 1 0 8h-4z\" fill=\"#FF7262\"/><circle cx=\"16\" cy=\"14\" r=\"4\" fill=\"#1ABCFE\"/>"
  },
  "node": {
    "name": "Node.js",
    "svg": "<path d=\"M12 1.500l9 5.200v10.600l-9 5.200-9-5.200V6.700z\" fill=\"#5FA04E\"/><text x=\"12\" y=\"15\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-weight=\"700\" font-size=\"7\" fill=\"#fff\">JS</text>"
  },
  "nest": {
    "name": "NestJS",
    "svg": "<circle cx=\"12\" cy=\"12\" r=\"11\" fill=\"#E0234E\"/><text x=\"12\" y=\"17\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-weight=\"700\" font-size=\"14\" fill=\"#fff\">N</text>"
  },
  "py": {
    "name": "Python",
    "svg": "<path d=\"M12 2C7 2 7.300 4.200 7.300 4.200V7H12v1H5.200S2 7.600 2 12.500s2.800 4.700 2.800 4.700H6.500v-2.300s-.1-2.800 2.800-2.800H14s2.700 0 2.700-2.600V4.900S17.100 2 12 2z\" fill=\"#3776AB\"/><path d=\"M12 22c5 0 4.700-2.200 4.700-2.200V17H12v-1h6.800S22 16.400 22 11.500s-2.800-4.700-2.800-4.700H17.500v2.300s.1 2.800-2.800 2.800H10s-2.700 0-2.700 2.600v4.700S6.900 22 12 22z\" fill=\"#FFD43B\"/><circle cx=\"9.200\" cy=\"5\" r=\".9\" fill=\"#fff\"/><circle cx=\"14.800\" cy=\"19\" r=\".9\" fill=\"#fff\"/>"
  },
  "fast": {
    "name": "FastAPI",
    "svg": "<circle cx=\"12\" cy=\"12\" r=\"11\" fill=\"#009688\"/><path d=\"M13 4.500L7 13h4.500L10.700 19.500 17 11h-4.500z\" fill=\"#fff\"/>"
  },
  "rest": {
    "name": "REST APIs",
    "svg": "<g fill=\"none\" stroke=\"#91AA96\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 5C5 5 6 12 3 12c3 0 2 7 5 7\"/><path d=\"M16 5c3 0 2 7 5 7-3 0-2 7-5 7\"/></g><circle cx=\"12\" cy=\"12\" r=\"1.300\" fill=\"#91AA96\"/>"
  },
  "mongo": {
    "name": "MongoDB",
    "svg": "<path d=\"M12 1.500c.6 1.500 5.500 5.300 5.500 10.800 0 3.600-2.200 6.200-4.900 7.200l-.3 3h-.6l-.3-3c-2.700-1-4.900-3.600-4.900-7.200C6.500 6.800 11.400 3 12 1.500z\" fill=\"#47A248\"/><path d=\"M12 5v14\" stroke=\"#101A19\" stroke-width=\".6\" opacity=\".6\"/>"
  },
  "mysql": {
    "name": "MySQL",
    "svg": "<g fill=\"none\" stroke=\"#4A9FD1\" stroke-width=\"1.6\"><ellipse cx=\"12\" cy=\"6\" rx=\"8\" ry=\"3\"/><path d=\"M4 6v12c0 1.700 3.600 3 8 3s8-1.300 8-3V6\"/><path d=\"M4 12c0 1.700 3.600 3 8 3s8-1.300 8-3\"/></g>"
  },
  "gem": {
    "name": "Google Gemini API",
    "svg": "<path d=\"M12 1C12 7.600 16.400 12 23 12 16.400 12 12 16.400 12 23 12 16.400 7.600 12 1 12 7.600 12 12 7.600 12 1z\" fill=\"#8AB4F8\"/>"
  },
  "llm": {
    "name": "LLM Integrations",
    "svg": "<g fill=\"none\" stroke=\"#91AA96\" stroke-width=\"1.4\"><circle cx=\"12\" cy=\"12\" r=\"3\"/><path d=\"M12 9V3M12 15v6M9 12H3M15 12h6\"/></g><g fill=\"#91AA96\"><circle cx=\"12\" cy=\"3\" r=\"1.500\"/><circle cx=\"12\" cy=\"21\" r=\"1.500\"/><circle cx=\"3\" cy=\"12\" r=\"1.500\"/><circle cx=\"21\" cy=\"12\" r=\"1.500\"/></g>"
  },
  "api": {
    "name": "External API Integration",
    "svg": "<g fill=\"none\" stroke=\"#91AA96\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4 8h14M14 4l4 4-4 4\"/><path d=\"M20 16H6M10 12l-4 4 4 4\"/></g>"
  },
  "git": {
    "name": "Git",
    "svg": "<path d=\"M12 1.500l10.500 10.500L12 22.500 1.500 12z\" fill=\"#F05032\"/><g stroke=\"#fff\" stroke-width=\"1.500\" fill=\"#fff\"><path d=\"M9 8l3.500 3.500M12.500 11.500V16\" fill=\"none\"/><circle cx=\"9\" cy=\"8\" r=\"1.500\"/><circle cx=\"12.500\" cy=\"11.500\" r=\"1.500\"/><circle cx=\"12.500\" cy=\"16\" r=\"1.500\"/></g>"
  },
  "gh": {
    "name": "GitHub",
    "svg": "<path fill=\"#E7EEE9\" d=\"M12 .3c-6.630 0-12 5.370-12 12 0 5.300 3.440 9.800 8.200 11.390.6.110.82-.26.82-.58v-2.040c-3.340.72-4.040-1.610-4.040-1.610-.55-1.390-1.340-1.760-1.340-1.760-1.090-.74.080-.73.080-.73 1.210.08 1.840 1.240 1.840 1.240 1.070 1.830 2.810 1.300 3.500 1 .11-.78.420-1.300.76-1.600-2.670-.3-5.470-1.330-5.470-5.930 0-1.310.47-2.380 1.240-3.220-.12-.3-.54-1.520.12-3.180 0 0 1-.32 3.300 1.230a11.500 11.500 0 0 1 6 0c2.280-1.550 3.290-1.230 3.290-1.230.65 1.660.24 2.880.12 3.180.77.840 1.230 1.910 1.230 3.220 0 4.610-2.810 5.620-5.480 5.920.43.370.81 1.100.81 2.220v3.290c0 .32.220.70.83.58C20.560 22.090 24 17.590 24 12.300c0-6.630-5.370-12-12-12z\"/>"
  },
  "post": {
    "name": "Postman",
    "svg": "<circle cx=\"12\" cy=\"12\" r=\"11\" fill=\"#FF6C37\"/><path d=\"M7 17l7.500-7.500M10.500 9h5v5\" stroke=\"#fff\" stroke-width=\"1.800\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>"
  },
  "dock": {
    "name": "Docker",
    "svg": "<g fill=\"#2496ED\"><rect x=\"2\" y=\"9\" width=\"3\" height=\"3\"/><rect x=\"5.500\" y=\"9\" width=\"3\" height=\"3\"/><rect x=\"9\" y=\"9\" width=\"3\" height=\"3\"/><rect x=\"12.500\" y=\"9\" width=\"3\" height=\"3\"/><rect x=\"5.500\" y=\"5.500\" width=\"3\" height=\"3\"/><rect x=\"9\" y=\"5.500\" width=\"3\" height=\"3\"/><path d=\"M1 13h18.500c1.500 0 2.200-1 2.500-2 1 0 1.800.4 2 1-.4 1.200-1.200 1.600-2 1.700C20.700 18.200 16 21 10.500 21 5 21 1.500 17.500 1 13z\"/></g>"
  },
  "trello": {
    "name": "Trello",
    "svg": "<rect x=\"1.500\" y=\"1.500\" width=\"21\" height=\"21\" rx=\"3\" fill=\"#0052CC\"/><rect x=\"5\" y=\"5\" width=\"5.500\" height=\"12\" rx=\"1\" fill=\"#fff\"/><rect x=\"13.500\" y=\"5\" width=\"5.500\" height=\"7.500\" rx=\"1\" fill=\"#fff\"/>"
  },
  "slack": {
    "name": "Slack",
    "svg": "<g fill=\"#36C5F0\"><rect x=\"14\" y=\"1.500\" width=\"3\" height=\"8.500\" rx=\"1.500\"/><rect x=\"17\" y=\"7\" width=\"5.500\" height=\"3\" rx=\"1.500\"/></g><g fill=\"#2EB67D\" transform=\"rotate(90 12 12)\"><rect x=\"14\" y=\"1.500\" width=\"3\" height=\"8.500\" rx=\"1.500\"/><rect x=\"17\" y=\"7\" width=\"5.500\" height=\"3\" rx=\"1.500\"/></g><g fill=\"#ECB22E\" transform=\"rotate(180 12 12)\"><rect x=\"14\" y=\"1.500\" width=\"3\" height=\"8.500\" rx=\"1.500\"/><rect x=\"17\" y=\"7\" width=\"5.500\" height=\"3\" rx=\"1.500\"/></g><g fill=\"#E01E5A\" transform=\"rotate(270 12 12)\"><rect x=\"14\" y=\"1.500\" width=\"3\" height=\"8.500\" rx=\"1.500\"/><rect x=\"17\" y=\"7\" width=\"5.500\" height=\"3\" rx=\"1.500\"/></g>"
  },
  "pyt": {
    "name": "Pytest",
    "svg": "<rect x=\"3\" y=\"12\" width=\"3\" height=\"9\" fill=\"#0A9EDC\"/><rect x=\"8\" y=\"7\" width=\"3\" height=\"14\" fill=\"#0A9EDC\"/><rect x=\"13\" y=\"9\" width=\"3\" height=\"12\" fill=\"#F0B037\"/><rect x=\"18\" y=\"4\" width=\"3\" height=\"17\" fill=\"#F0B037\"/>"
  }
}

export const categories: { name: string; keys: string[] }[] = [
  {
    "name": "Frontend",
    "keys": [
      "react",
      "next",
      "vue",
      "js",
      "ts"
    ]
  },
  {
    "name": "Styling & Design",
    "keys": [
      "html",
      "css",
      "tw",
      "figma"
    ]
  },
  {
    "name": "Backend",
    "keys": [
      "node",
      "nest",
      "py",
      "fast",
      "rest"
    ]
  },
  {
    "name": "Databases",
    "keys": [
      "mongo",
      "mysql"
    ]
  },
  {
    "name": "AI & Integrations",
    "keys": [
      "gem",
      "llm",
      "api"
    ]
  },
  {
    "name": "Tools & Testing",
    "keys": [
      "git",
      "gh",
      "post",
      "dock",
      "pyt",
      "trello",
      "slack"
    ]
  }
]

export const alsoWorkedWith: Technology[] = [
  {
    "name": "Flutter",
    "svg": "<path d=\"M13.800 1.500H20.500L8.800 13.200 5.500 9.900z\" fill=\"#54C5F8\"/><path d=\"M13.800 11.500H20.500l-4.800 4.800-3.300-3.300z\" fill=\"#54C5F8\"/><path d=\"M8.800 17.800l3.300-3.300 3.600 3.600-3.600 3.600z\" fill=\"#01579B\"/>"
  },
  {
    "name": "Dart",
    "svg": "<path d=\"M4 7.500L7.500 4h9L21 8.500V18l-3.500 3H8L3 16z\" fill=\"#2CB8F6\"/><path d=\"M7.500 4H16l-3 3H8z\" fill=\"#0175C2\"/><path d=\"M8 7h5l-5 5z\" fill=\"#01579B\"/>"
  },
  {
    "name": "GitLab",
    "svg": "<path d=\"M12 22.500L6.500 13.500h11z\" fill=\"#E24329\"/><path d=\"M12 22.500L1.500 14.500l5-1z\" fill=\"#FC6D26\"/><path d=\"M12 22.500l10.500-8-5-1z\" fill=\"#FC6D26\"/><path d=\"M6.500 13.500L4 5.500l-2.500 9z\" fill=\"#FCA326\"/><path d=\"M17.500 13.500L20 5.500l2.500 9z\" fill=\"#FCA326\"/>"
  },
  {
    "name": "GraphQL",
    "svg": "<g fill=\"none\" stroke=\"#E10098\" stroke-width=\"1.200\"><path d=\"M12 2.500l8.500 5v9l-8.500 5-8.500-5v-9z\"/><path d=\"M12 2.500l8.500 14h-17z\"/></g><g fill=\"#E10098\"><circle cx=\"12\" cy=\"2.500\" r=\"1.500\"/><circle cx=\"20.500\" cy=\"7.500\" r=\"1.500\"/><circle cx=\"20.500\" cy=\"16.500\" r=\"1.500\"/><circle cx=\"12\" cy=\"21.500\" r=\"1.500\"/><circle cx=\"3.500\" cy=\"16.500\" r=\"1.500\"/><circle cx=\"3.500\" cy=\"7.500\" r=\"1.500\"/></g>"
  },
  {
    "name": "PostgreSQL",
    "svg": "<circle cx=\"12\" cy=\"12\" r=\"11\" fill=\"#336791\"/><text x=\"12\" y=\"16\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-weight=\"700\" font-size=\"10\" fill=\"#fff\">Pg</text>"
  }
]
