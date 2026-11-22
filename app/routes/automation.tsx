import AutomationHero from "../components/automation/AutomationHero";
import AutomationStatus from "../components/automation/AutomationStatus";
import AutomationWorkflow from "../components/automation/AutomationWorkflow";
import AutomationCapabilities from "../components/automation/AutomationCapabilities";
import AutomationArchitecture from "../components/automation/AutomationArchitecture";
import BuildAutomateImprove from "../components/automation/BuildAutomateImprove";
import AutomationCTA from "../components/automation/AutomationCTA";

export function meta() {
  return [
    { title: "Automation — Abubakar Sadiq" },
    {
      name: "description",
      content:
        "Automation engineering with Python, APIs, webhooks, bots, workflows, and reliable event-driven systems by Abubakar Sadiq.",
    },
    {
      name: "keywords",
      content:
        "Abubakar Sadiq, automation engineer, Python automation, workflow automation, API automation, bots, webhooks, automation systems",
    },
  ];
}

export default function Automation() {
  return (
    <>
      <AutomationHero />
      <AutomationStatus />
      <AutomationWorkflow />
      <AutomationCapabilities />
      <AutomationArchitecture />
      <BuildAutomateImprove />
      <AutomationCTA />
    </>
  );
}