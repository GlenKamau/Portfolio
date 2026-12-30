// Add a skill: import its logo, then list it in a group.
const html = "https://cdn.jsdelivr.net/gh/devicons/devicon@2.16.0/icons/html5/html5-original.svg";
const css = "https://cdn.jsdelivr.net/gh/devicons/devicon@2.16.0/icons/css3/css3-original.svg";
const js = "https://cdn.jsdelivr.net/gh/devicons/devicon@2.16.0/icons/javascript/javascript-original.svg";
const ts = "https://cdn.jsdelivr.net/gh/devicons/devicon@2.16.0/icons/typescript/typescript-original.svg";
const react = "https://cdn.jsdelivr.net/gh/devicons/devicon@2.16.0/icons/react/react-original.svg";
const tailwind = "https://cdn.jsdelivr.net/gh/devicons/devicon@2.16.0/icons/tailwindcss/tailwindcss-original.svg";
const python = "https://cdn.jsdelivr.net/gh/devicons/devicon@2.16.0/icons/python/python-original.svg";
const django = "https://cdn.jsdelivr.net/gh/devicons/devicon@2.16.0/icons/django/django-plain.svg";
const flutter = "https://cdn.jsdelivr.net/gh/devicons/devicon@2.16.0/icons/flutter/flutter-original.svg";
const kotlin = "https://cdn.jsdelivr.net/gh/devicons/devicon@2.16.0/icons/kotlin/kotlin-original.svg";
const git = "https://cdn.jsdelivr.net/gh/devicons/devicon@2.16.0/icons/git/git-original.svg";
const github = "https://cdn.jsdelivr.net/gh/devicons/devicon@2.16.0/icons/github/github-original.svg";

export const skillGroups = [
  {
    title: "Front end",
    text: "Responsive, component-based interfaces.",
    items: [
      ["HTML5", html],
      ["CSS3", css],
      ["JavaScript", js],
      ["TypeScript", ts],
      ["React", react],
      ["Tailwind CSS", tailwind],
    ],
  },
  {
    title: "Back end",
    text: "REST APIs, authentication and data handling.",
    items: [
      ["Python", python],
      ["Django", django],
    ],
  },
  {
    title: "Mobile",
    text: "Android and cross-platform apps.",
    items: [
      ["React Native", react],
      ["Flutter", flutter],
      ["Kotlin", kotlin],
    ],
  },
  {
    title: "Tools",
    text: "Version control and teamwork.",
    items: [
      ["Git", git],
      ["GitHub", github],
    ],
  },
];
