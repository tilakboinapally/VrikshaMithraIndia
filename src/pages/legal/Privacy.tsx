import { LegalPage } from "@/pages/legal/LegalPage";
import { site } from "@/content/site";

const Privacy = () => (
  <LegalPage
    title="Privacy policy"
    intro={`How ${site.name} collects, uses and protects your personal information.`}
    sections={[
      { heading: "Who we are", paragraphs: [`${site.name} ("we") is [registration type] registered at [registered address]. You can reach us at [email address] about anything on this page.`] },
      { heading: "What we collect", paragraphs: ["When you use the contact or volunteer forms, we collect the details you type in: your name, email address, phone number, town or city, and your message or volunteering preferences.", "We do not use advertising trackers. [List any analytics tool here if one is added.]"] },
      { heading: "Why we use it", paragraphs: ["We use your details only to reply to you and to organise volunteering. We ask for your consent on each form, and record when you gave it.", "We do not sell or rent your information to anyone."] },
      { heading: "Where it is stored", paragraphs: ["Form entries are stored with our database provider [provider and region]. Only authorised administrators of our organisation can read them."] },
      { heading: "How long we keep it", paragraphs: ["We keep messages for [period] and volunteer details for as long as you remain a volunteer, unless you ask us to delete them sooner."] },
      { heading: "Your choices", paragraphs: ["You can ask to see, correct or delete your information, or withdraw your consent, by writing to [email address]. We will respond within [number] days."] },
      { heading: "Children", paragraphs: ["Volunteers under 18 should sign up with a parent or guardian. We publish photos of children only with a guardian's written consent."] },
    ]}
  />
);

export default Privacy;
