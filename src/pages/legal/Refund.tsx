import { LegalPage } from "@/pages/legal/LegalPage";
import { site } from "@/content/site";

const Refund = () => (
  <LegalPage
    title="Refund and cancellation policy"
    intro={`How ${site.name} handles requests to refund a donation.`}
    sections={[
      { heading: "Online donations", paragraphs: ["We do not accept online donations on this website yet. This policy will apply once online giving opens."] },
      { heading: "Refund requests", paragraphs: ["If a donation is made by mistake, for example a wrong amount or a duplicate payment, write to [email address] within [number] days with the date, amount and transaction reference. We will review each request and, where approved, refund it to the original payment method within [number] working days."] },
      { heading: "Tax receipts", paragraphs: ["If a tax receipt has already been issued for a refunded donation, it will be cancelled. [Confirm process with your chartered accountant.]"] },
      { heading: "Contact", paragraphs: ["For any question about a donation, contact us at [email address]."] },
    ]}
  />
);

export default Refund;
