import SecurityHero from "../components/security/SecurityHero";
import SecurityStatus from "../components/security/SecurityStatus";
import SecurityMethodology from "../components/security/SecurityMethodology";
import AttackSurface from "../components/security/AttackSurface";
import SecurityAreas from "../components/security/SecurityAreas";
import BuildBreakPanel from "../components/security/BuildBreakPanel";
import SecurityCTA from "../components/security/SecurityCTA";

export function meta() {
  return [
    { title: "Security — Abubakar Sadiq" },
    {
      name: "description",
      content:
        "Security engineering, penetration testing, web security, API security, and secure application architecture by Abubakar Sadiq.",
    },
    {
      name: "keywords",
      content:
        "Abubakar Sadiq, cybersecurity, penetration testing, pentesting, web security, API security, application security, OWASP, secure software engineering",
    },
  ];
}

export default function Security() {
  return (
    <>
      <SecurityHero />
      <SecurityStatus />
      <SecurityMethodology />
      <AttackSurface />
      <SecurityAreas />
      <BuildBreakPanel />
      <SecurityCTA />
    </>
  );
}