import CondolenceForm from "./CondolenceForm";

export default function Condolences(): React.JSX.Element {
  return (
    <section className="bg-murram py-section text-white" id="contact">
      <div className="wrap">
        <h2>Send your condolences</h2>
        <p>
          Write a message, then choose who receives it on WhatsApp, such as the
          family or an organising committee member. This page does not store it.
        </p>
        <CondolenceForm />
        <p>For arrangements, ask at the Ondiek Estate Welfare Office.</p>
      </div>
    </section>
  );
}
