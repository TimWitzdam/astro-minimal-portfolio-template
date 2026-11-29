<div align="center">
    <h1 align="center">Minimal portfolio template for Astro</a></h1>
    <p align="center">Open source minimalistic portfolio template created with <a href="https://astro.build/" target="_blank">Astro</a> and <a href="https://tailwindcss.com/" target="_blank">Tailwind</a>. Design inspired by <a href="https://www.b-r.io/" target="_blank">Brian Ruiz</a> </p>
  <a href="https://minimal-portfolio.witzdam.com/" target="_blank" align="center">
    <img width="2370" height="1370" alt="image" src="https://github.com/user-attachments/assets/5d4cd62d-4115-441f-991f-79ee5e8124b3" />
  </a>
</div>
<br />

[Preview](https://minimal-portfolio.witzdam.com/)

## 🔥 Features

- Fully responsive
- Perfect Google Lighthouse score
- Fast and SEO optimized blog with Markdown support
- Fully customizable
- Home, About, Projects and Blog pages
- Deployable to Cloudflare Workers

## 🚀 Getting started

1. Clone/download the repo

```
git clone https://github.com/TimWitzdam/astro-minimal-portfolio-template.git
cd astro-minimal-portfolio-template
```

2. Install dependencies

```
npm i
```

3. Run the development server

```
npm run dev
```

4. [Configure](#🔧-configuration) your instance

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command           | Action                                       |
| :---------------- | :------------------------------------------- |
| `npm install`     | Installs dependencies                        |
| `npm run dev`     | Starts local dev server at `localhost:4321`  |
| `npm run build`   | Build your production site to `./dist/`      |
| `npm run preview` | Preview your build locally, before deploying |
| `npm run deploy`  | Build and deploy to Cloudflare Workers       |

## ☁️ Deploy to Cloudflare Workers

The site is configured for deployment to [Cloudflare Workers](https://developers.cloudflare.com/workers/) using the official Astro Cloudflare adapter. The dev and preview servers run on Cloudflare's `workerd` runtime, so local development closely mirrors production.

### CI/CD (GitHub Actions + self-hosted runner)

Pushing to `main` triggers the [deploy workflow](.github/workflows/deploy.yml): the site is built on your self-hosted runner and pushed to Cloudflare with `wrangler deploy`. The Worker serves https://minimal-portfolio.witzdam.com/ via a custom domain.

One-time setup:

1. **Cloudflare — create an API token**: In the Cloudflare dashboard go to *My Profile → API Tokens → Create Token → Create Custom Token* and grant:
   - *Account* → **Workers Scripts: Edit**
   - *Account* → **Account Settings: Read**
   - *Zone* (`witzdam.com`) → **Workers Routes: Edit**
   - *Zone* (`witzdam.com`) → **DNS: Edit**
   - *Zone* (`witzdam.com`) → **Zone Settings: Read**

2. **GitHub — add repo secrets**: In *Settings → Secrets and variables → Actions → New repository secret*, add:
   - `CLOUDFLARE_API_TOKEN` — the token from step 1
   - `CLOUDFLARE_ACCOUNT_ID` — your account ID (Cloudflare dashboard, right sidebar)

3. **GitHub — register the self-hosted runner**: In *Settings → Actions → Runners → New self-hosted runner*, follow the setup script on your build machine. The runner needs Node.js 22+ (the workflow installs it automatically via `setup-node` if the runner can reach the internet) and network access to Cloudflare for the deploy step.

4. **Cloudflare — clean up the old DNS record** (if any): If `minimal-portfolio.witzdam.com` currently points at the old Docker host, delete that DNS record in the `witzdam.com` zone first — the Worker's custom domain claims that hostname on the next deploy.

5. Push to `main` (or run the workflow manually from the *Actions* tab). Wrangler attaches the custom domain on the first deploy, and the site goes live at https://minimal-portfolio.witzdam.com/.

### Manual deploy

You can also deploy from your machine after [authenticating with Wrangler](https://developers.cloudflare.com/workers/wrangler/commands/#login):

```
npx wrangler login
npm run deploy
```

The worker name can be changed in [`wrangler.jsonc`](wrangler.jsonc), where you can also add bindings (KV, D1, R2, etc.) if you need them.

## 🔧 Configuration

This is the default example config file, which allows you to change pretty much anything content related on the site.

```JS
// src/config.ts
import type {
  NavBarLink,
  SocialLink,
  Identity,
  AboutPageContent,
  ProjectPageContent,
  BlogPageContent,
  HomePageContent,
} from "./types/config";

export const identity: Identity = {
  name: "Tim Witzdam",
  logo: "/logo.webp",
  email: "contact@witzdam.com",
};

export const navBarLinks: NavBarLink[] = [
  {
    title: "Home",
    url: "/",
  },
  {
    title: "About",
    url: "/about",
  },
  {
    title: "Projects",
    url: "/projects",
  },
  {
    title: "Blog",
    url: "/blog",
  },
];

export const socialLinks: SocialLink[] = [
  {
    title: "GitHub",
    url: "https://github.com/TimWitzdam",
    icon: "mdi:github",
    external: true,
  },
  {
    title: "Mail",
    url: "mailto:contact@witzdam.com",
    icon: "mdi:email",
  },
];

// Home (/)
export const homePageContent: HomePageContent = {
  seo: {
    title: "Tim Witzdam",
    description:
      "Full time student from Germany who loves building cool things using code.",
    image: identity.logo,
  },
  role: "Student & Software Developer",
  description:
    "I'm Tim Witzdam, a full time student from Germany who also loves building cool things using code.",
  socialLinks: socialLinks,
  links: [
    {
      title: "My Projects",
      url: "/projects",
    },
    {
      title: "About Me",
      url: "/about",
    },
  ],
};

// About (/about)
export const aboutPageContent: AboutPageContent = {
  seo: {
    title: "About | Tim Witzdam",
    description:
      "Full time student from Germany who loves building cool things using code.",
    image: identity.logo,
  },
  subtitle: "Some information about myself",
  about: {
    description: `
I'm Tim Witzdam, a full time student from Germany who also loves building cool things using code.
<br/><br/>
Lorem ipsum dolor sit amet consectetur, adipisicing elit. Eaque placeat est architecto tempora voluptatem sit suscipit aspernatur? <br/><br/>
Facere quibusdam reiciendis, distinctio sunt praesentium error accusantium consectetur nemo vero officia itaque.`, // Markdown is supported
    image_l: {
      url: "/demo-1.jpg",
      alt: "Left Picture",
    },
    image_r: {
      url: "/demo-1.jpg",
      alt: "Right Picture",
    },
  },
  work: {
    description: `I've worked with a variety of technologies and tools to build cool things. Here are some of the projects I've worked on.`, // Markdown is supported
    items: [
      {
        title: "Software Developer",
        company: {
          name: "Freelance",
          image: "/logo.webp",
          url: "https://github.com/TimWitzdam",
        },
        date: "2021 - Present",
      },
      {
        title: "Software Developer",
        company: {
          name: "Freelance",
          image: "/logo.webp",
          url: "https://github.com/TimWitzdam",
        },
        date: "2019 - 2021",
      },
    ],
  },
  connect: {
    description: `I'm always interested in meeting new people and learning new things. Feel free to connect with me on any of the following platforms.`, // Markdown is supported
    links: socialLinks,
  },
};

// Projects (/projects)
export const projectsPageContent: ProjectPageContent = {
  seo: {
    title: "Projects | Tim Witzdam",
    description: "Check out what I've been working on.",
    image: identity.logo,
  },
  subtitle: "Check out what I've been working on.",
  projects: [
    {
      title: "Project 1",
      description: "Project 1 Description",
      image: "/demo-2.jpg",
      year: "2024",
      url: "https://github.com/TimWitzdam",
    },
    {
      title: "Project 1",
      description: "Project 1 Description",
      image: "/demo-2.jpg",
      year: "2024",
      url: "https://github.com/TimWitzdam",
    },
    {
      title: "Project 1",
      description: "Project 1 Description",
      image: "/demo-2.jpg",
      year: "2024",
      url: "https://github.com/TimWitzdam",
    },
  ],
};

// Blog (/blog)
export const blogPageContent: BlogPageContent = {
  seo: {
    title: "Blog | Tim Witzdam",
    description: "Thoughts, stories and ideas.",
    image: identity.logo,
  },
  subtitle: "Thoughts, stories and ideas.",
};
```

## 👀 Any questions or problems?

Feel free to open an issue or even contribute by fixing a problem.

I'm also available via mail: [contact@witzdam.com](mailto:contact@witzdam.com)
