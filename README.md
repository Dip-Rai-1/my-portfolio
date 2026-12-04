# Dip Rai – Developer Portfolio

A fast, responsive personal portfolio built with **React**, **Vite** and **Tailwind CSS**. It showcases my projects, skills and background as a full stack developer based in Sydney, Australia, and includes a working contact form.

**Live site:** https://my-portfolio-tan-chi-31.vercel.app/#

<!-- Add a screenshot or GIF here, e.g. ![Portfolio preview](./public/preview.png) -->

---

## Features

- **Hero section** with a short introduction, call-to-action buttons and a code-style snippet of my stack
- **About me** with a short bio, highlight cards and an education timeline
- **Projects** with a featured case study and a card for each project (description, tech tags, live demo and GitHub links)
- **Skills** grouped by Frontend, Backend, Databases and Cloud & Tools
- **Contact section** with:
  - a validated contact form (name, email, message)
  - support for Web3Forms or Formspree, so messages arrive in my inbox
  - a fallback that offers an email app, Gmail or copy-to-clipboard if no form service is configured
  - a copy-email button and links to GitHub, LinkedIn and my resume
  - a hidden honeypot field to reduce spam
- **Sticky navigation** that highlights the current section, with a mobile links row
- **Responsive layout** for phones, tablets and desktops
- **Scroll animations** that respect the user's reduced-motion setting
- **Accessible details** such as visible keyboard focus, labelled form fields and semantic HTML
- **Content kept in data files**, so updating projects, skills or contact details doesn't require touching components

## Tech stack

| Area          | Tools                             |
| ------------- | --------------------------------- |
| Framework     | React                             |
| Build tool    | Vite                              |
| Styling       | Tailwind CSS                      |
| Linting       | ESLint                            |
| Form handling | Web3Forms or Formspree (optional) |
| Hosting       | Vercel                            |

## Projects featured

| Project                  | Description                                                                             | Tech                                |
| ------------------------ | --------------------------------------------------------------------------------------- | ----------------------------------- |
| **ResumeAI**             | AI-powered resume reviewer with scores, keyword gaps and suggestions                    | React, Node.js, Express, OpenAI API |
| **Fast React Pizza Co.** | Full stack pizza ordering app with real-time order tracking and GPS address detection   | React, Redux, React Router          |
| **Self Password Reset**  | Institutional password reset system for ATMC using Azure AD and Microsoft Authenticator | Node.js, Azure AD, Express          |
| **React Quiz App**       | Interactive timed quiz app built with useReducer and Context API                        | React, Context API, useReducer      |

## Project structure

```
my-portfolio/
├── public/                  # Static assets (favicon, resume PDF)
├── src/
│   ├── components/
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── HeroStats.jsx
│   │   ├── NavBar.jsx
│   │   ├── ProjectCard.jsx
│   │   ├── Projects.jsx
│   │   ├── Reveal.jsx       # Scroll-in animation wrapper
│   │   ├── SkillGroup.jsx
│   │   └── Skills.jsx
│   ├── data/
│   │   ├── about.js         # Bio, highlights, education timeline
│   │   ├── contact.js       # Email, social links, form service key
│   │   ├── projects.js      # Project cards and case study
│   │   └── skills.js        # Skill groups
│   ├── App.jsx
│   ├── main.jsx
│   └── style.css            # Tailwind theme and shared styles
├── index.html
├── vite.config.js
└── package.json
```

## Getting started

### Prerequisites

- [Node.js](https://nodejs.org/) (a current LTS version)
- npm (included with Node.js)

### Installation

```bash
# Clone the repository
git clone https://github.com/Dip-Rai-1/my-portfolio.git
cd YOUR-REPO-NAME

# Install dependencies
npm install

# Start the development server
npm run dev
```

The site runs at the local address shown in the terminal (usually `http://localhost:5173`).

### Available scripts

| Command           | What it does                                     |
| ----------------- | ------------------------------------------------ |
| `npm run dev`     | Starts the development server with hot reload    |
| `npm run build`   | Creates an optimised production build in `dist/` |
| `npm run preview` | Serves the production build locally              |
| `npm run lint`    | Checks the code with ESLint                      |

## Customising the content

Most changes happen in `src/data/`:

- **Projects:** edit `projects.js`. Each project has a title, description, tags, `liveUrl`, `githubUrl` and an optional `caseStudy` for the featured one.
- **Skills:** edit `skills.js` to add or reorder groups and items.
- **About and education:** edit `about.js` (`intro`, `highlights` and `timeline`).
- **Contact details:** edit `contact.js` (email, GitHub, LinkedIn).
- **Colors and fonts:** change the theme variables at the top of `src/style.css`.

## Setting up the contact form

The form works with either service. Both are free to start, but check their current plans.

**Web3Forms**

1. Enter your email at [web3forms.com](https://web3forms.com) to receive an access key.
2. Set `web3formsKey` in `src/data/contact.js`.

**Formspree**

1. Create a form at [formspree.io](https://formspree.io).
2. Set `formspreeId` in `src/data/contact.js` (the part after `/f/` in the form URL).

If both are set, Web3Forms is used. If neither is set, the form falls back to opening the visitor's email app, with Gmail and copy-message options.

> These keys are designed to be public in front-end code, so they aren't secret. Never put private API keys (for example an OpenAI key) in front-end code.

## Deployment

The site is deployed on **Vercel**:

1. Push the repository to GitHub.
2. Import it at [vercel.com](https://vercel.com) and choose the Vite preset (build command `npm run build`, output directory `dist`).
3. Every push to the main branch redeploys automatically.

It also works on Netlify with the same build settings.

## What I learned

- Structuring a React app so content lives in data files and components stay reusable
- Building responsive layouts and a custom theme with Tailwind CSS
- Handling forms in React: controlled inputs, validation, loading and error states, and third-party form services
- Improving usability and accessibility with focus styles, labels, and reduced-motion support
- Deploying a Vite app with continuous deployment from GitHub

## Contact

- **Email:** dipurai815@gmail.com
- **GitHub:** [github.com/Dip-Rai-1](https://github.com/Dip-Rai-1)
- **LinkedIn:** <!-- add your LinkedIn URL -->

I'm currently looking for junior developer roles in Sydney.

## License

This project is open source under the [MIT License](LICENSE). The content (text, project descriptions and resume) is my own, so please don't reuse it as your own.
