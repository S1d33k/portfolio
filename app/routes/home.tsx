import Hero from "../components/home/Hero";
import Capabilities from "../components/home/Capabilities";
import SelectedProjects from "../components/home/SelectedProjects";
import EngineeringApproach from "../components/home/EngineeringApproach";
import HomeCTA from "../components/home/HomeCTA";

export function meta() {
  return [
    {
      title: "Abubakar Sadiq — Full-Stack Developer · Pentester",
    },
    {
      name: "description",
      content:
        "Full-stack developer, automation engineer, and penetration tester building secure, reliable, and automated web systems.",
    },
    {
      name: "keywords",
      content:
        "full-stack developer, pentester, penetration tester, cybersecurity, automation engineer, Node.js, React, Python, web security",
    },
    {
      name: "author",
      content: "Abubakar Sadiq",
    },
  ];
}

export default function Home() {
  return (
    <>
      <Hero />

      <Capabilities />

      <SelectedProjects />

      <EngineeringApproach />

      <HomeCTA />
    </>
  );
}