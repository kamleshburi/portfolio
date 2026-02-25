import { About, Blog, Gallery, Home, Newsletter, Person, Social, Work } from "@/types";
import { Line, Row, Text } from "@once-ui-system/core";

const person: Person = {
  firstName: "Kamlesh",
  lastName: "Buri",
  name: `Kamlesh Buri`,
  role: "Full Stack & Mobile App Developer",
  avatar: "/images/avatar.jpg",
  email: "kamaleshburi@gmail.com",
  location: "Asia/Kolkata", // Expecting the IANA time zone identifier, e.g., 'Europe/Vienna'
  languages: [ "Hindi","English",], // optional: Leave the array empty if you don't want to display languages
};
const newsletter: Newsletter = {
  display: false,
  title: <>Stay Updated with {person.firstName}</>,
  description: (
    <>
      Updates about my projects, technical growth,
      and application development journey.
    </>
  ),
};

const social: Social = [
  // Links are automatically displayed.
  // Import new icons in /once-ui/icons.ts
  // Set essentials: true for links you want to show on the about page
  {
    name: "GitHub",
    icon: "github",
    link: "https://github.com/kamleshburi",
    essential: true,
  },
  {
    name: "LinkedIn",
    icon: "linkedin",
    link: "https://www.linkedin.com/in/kamleshburimandasi",
    essential: true,
  },
 
  {
    name: "Email",
    icon: "email",
    link: `mailto:${person.email}`,
    essential: true,
  },
  {
    name: "Twitter",
    icon: "twitter",
    link: "http://twitter.com/kamlesh_buri",
    essential: true,
  },
{
    name: "Whatsapp",
    icon: "whatsapp",
    link: "https://wa.me/917597793661?text=Hello",
    essential: true,
  },
  {
    name: "Facebook",
    icon: "facebook",
    link: "https://www.facebook.com/kamleshburimandasi",
    essential: true,
  },
{
    name: "Instagram",
    icon: "instagram",
    link: "https://www.instagram.com/kamleshburimandasi",
    essential: true,
  },
  {
    name: "Threads",
    icon: "threads",
    link: "https://www.threads.com/kamleshburimandasi",
    essential: true,
  },
];

const home: Home = {
  path: "/",
  image: "/images/og/home.jpg",
  label: "Home",
  title: `${person.name}'s Portfolio`,
  description: `Portfolio website showcasing my journey as a ${person.role}`,
  headline: <>Aspiring Application Developer</>,
  featured: {
    display: false, // Removed template featured section
    title: <></>,
    href: "",
  },
  subline: (
    <>
      I'm Kamlesh, a BCA student at{" "}
      <Text as="span" size="xl" weight="strong">
        Poornima University, Jaipur
      </Text>.
      <br />
      I focus on building modern web and Android applications with
      clean structure and scalable architecture.
    </>
  ),
};

const about: About = {
  path: "/about",
  label: "About",
  title: `About – ${person.name}`,
  description: `Meet ${person.name}, ${person.role} from ${person.location}`,
  tableOfContent: {
    display: true,
    subItems: false,
  },
  avatar: {
    display: true,
  },
  calendar: {
    display: true,
    link: "/resume/Kamlesh_Buri_Resume.pdf",
  },
  intro: {
  display: true,
  title: "Introduction",
  description: (
    <>
        <span className="font-semibold">Kamlesh Buri</span> is a passionate Full Stack
  and Mobile Application Developer currently pursuing a Bachelor of Computer
  Applications at Poornima University, Jaipur. He specializes in building
  modern, scalable, and user-focused web and Android applications with clean
  architecture and efficient performance.  

  With a strong interest in technology and continuous learning, he is actively
  strengthening his programming fundamentals, problem-solving abilities, and
  real-world development skills to create impactful digital solutions.
      </>
  ),
},

  work: {
    display: false, // set to false to hide this section
    title: "Work Experience",
    experiences: [
      {
        company: "FLY",
        timeframe: "2022 - Present",
        role: "Senior Design Engineer",
        achievements: [
          <>
            Redesigned the UI/UX for the FLY platform, resulting in a 20% increase in user
            engagement and 30% faster load times.
          </>,
          <>
            Spearheaded the integration of AI tools into design workflows, enabling designers to
            iterate 50% faster.
          </>,
        ],
        images: [
          // optional: leave the array empty if you don't want to display images
          {
            src: "/images/projects/project-01/cover-01.jpg",
            alt: "Once UI Project",
            width: 16,
            height: 9,
          },
        ],
      },
      {
        company: "Creativ3",
        timeframe: "2018 - 2022",
        role: "Lead Designer",
        achievements: [
          <>
            Developed a design system that unified the brand across multiple platforms, improving
            design consistency by 40%.
          </>,
          <>
            Led a cross-functional team to launch a new product line, contributing to a 15% increase
            in overall company revenue.
          </>,
        ],
        images: [],
      },
    ],
  },
  
  studies: {
    display: true, // set to false to hide this section
    title: "Education",
    institutions: [
      {
        name: "Board of Secondary Education Rajasthan (BSER), Ajmer",
      description: <>Secondary (10th) — 2018 • 55.67%</>,
      },
      {
        name: "Board of Secondary Education Rajasthan (BSER), Ajmer",
      description: <>Senior Secondary (12th) — 2020 • 74.20%</>,
      },
      {
        name: "Poornima University, Jaipur",
        description: <>Bachelor of Computer Applications (2025–2028)</>,
      },
    ],
  },

  technical: {
    display: true, // set to false to hide this section
    title: "Technical skills",
    skills: [
      {
        title: "Frontend Development",
        description: (
          <>Building responsive and structured user interfaces using
          HTML, CSS, and JavaScript.</>
        ),
        tags: [
          {
            name: "HTML",
            icon: "html",
          },
          {
            name: "CSS",
            icon: "css",
          },
          {
            name: "JavaScript",
            icon: "javascript",
          },
        ],
        // optional: leave the array empty if you don't want to display images
        images: [  ],
      },
      {
        title: "Backend & Cloud",
        description: (
          <>Working with Firebase for authentication,
          real-time database and backend integration.</>
        ),
        tags: [
          {
            name: "Firebase",
            icon: "firebase",
          },
        ],
        // optional: leave the array empty if you don't want to display images
        images: [  ],
      },
     {
        title: "Mobile Development",
        description: (
          <>Developing Android applications using Java and Kotlin.</>
        ),
        tags: [
          {
            name: "Java",
            icon: "java",
          },
          {
            name: "Kotlin",
            icon: "kotlin",
          },
        ],
        // optional: leave the array empty if you don't want to display images
        images: [  ],
      },
     {
        title: "Development Tools",
        description: (
          <>Using GitHub, Android Studio and VS Code
          for efficient development workflows.</>
        ),
        tags: [
          {
            name: "GitHub",
            icon: "github",
          },
          {
            name: "Android Studio",
            icon: "androidstudio",
          },
          {
            name: "VS Code",
            icon: "vscode",
          },
        ],
        // optional: leave the array empty if you don't want to display images
        images: [  ],
      },
    ],
  },
};

const blog: Blog = {
  path: "/blog",
  label: "Blog",
  title: "Development Notes",
  description: `Technical learning notes and project insights by ${person.name}`,
  // Create new blog posts by adding a new .mdx file to app/blog/posts
  // All posts will be listed on the /blog route
};

const work: Work = {
  path: "/work",
  label: "Work",
  title: `Projects – ${person.name}`,
  description: `Web and Android application projects built by ${person.name}`,
  // Create new project pages by adding a new .mdx file to app/blog/posts
  // All projects will be listed on the /home and /work routes
};

const gallery: Gallery = {
  path: "/gallery",
  label: "Gallery",
  title: `Photo gallery – ${person.name}`,
  description: `A photo collection by ${person.name}`,
  // Images by https://lorant.one
  // These are placeholder images, replace with your own
  images: [
    {
      src: "/images/gallery/horizontal-1.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/vertical-4.jpg",
      alt: "image",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/horizontal-3.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/vertical-1.jpg",
      alt: "image",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/vertical-2.jpg",
      alt: "image",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/horizontal-2.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/horizontal-4.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/vertical-3.jpg",
      alt: "image",
      orientation: "vertical",
    },
  ],
};

export { person, social, newsletter, home, about, blog, work, gallery };
