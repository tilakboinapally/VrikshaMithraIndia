import { LegalPage } from "@/pages/legal/LegalPage";
import { site } from "@/content/site";

const Terms = () => (
  <LegalPage
    title="Terms of use"
    intro={`The terms that apply when you use the ${site.name} website.`}
    sections={[
      { heading: "About this website", paragraphs: [`This website is run by ${site.name}, [registration type] registered at [registered address].`] },
      { heading: "Using the site", paragraphs: ["You may browse the site and share its pages for non-commercial purposes. Please do not misuse the forms, for example by sending spam or false information."] },
      { heading: "Content and photos", paragraphs: [`Text and photos on this site belong to ${site.name} or to the people who took them, and may not be reused without permission. Photos of people are published with their consent.`] },
      { heading: "Accuracy", paragraphs: ["We work to keep information accurate and up to date, but it may change. Figures about our work are published only after we have checked them."] },
      { heading: "Links to other sites", paragraphs: ["We are not responsible for the content of websites we link to."] },
      { heading: "Governing law", paragraphs: ["These terms are governed by the laws of India. [Confirm jurisdiction.]"] },
      { heading: "Contact", paragraphs: ["Questions about these terms can be sent to [email address]."] },
    ]}
  />
);

export default Terms;
