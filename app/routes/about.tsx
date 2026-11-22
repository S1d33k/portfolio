import AboutHero from "../components/about/AboutHero";
import EngineeringIdentity from "../components/about/EngineeringIdentity";
import TechnicalStack from "../components/about/TechnicalStack";
import HowIThink from "../components/about/HowIThink";
import Background from "../components/about/Background";
import AboutCTA from "../components/about/AboutCTA";

export function meta() {
  return [
    {
      title: "About — Abubakar Sadiq",
    },
    {
      name: "description",
      content:
        "About Abubakar Sadiq — full-stack developer, automation engineer, and penetration tester focused on building secure and reliable systems.",
    },
    {
      name: "keywords",
      content:
        "Abubakar Sadiq, full-stack developer, software engineer, pentester, penetration testing, automation engineer, cybersecurity",
    },
  ];
}

export default function About() {
  return (
    <>
      <AboutHero />

      <EngineeringIdentity />

      <TechnicalStack />

      <HowIThink />

      <Background />

      <AboutCTA />
    </>
  );
}