

const faqs = [
  {
    question: "1. Are all the consultants available 24 hours?",
    answer: `We have senior consultants of repute visiting us with prior appointments. We have doctors in the positions of medical and surgical registrars, junior and senior registrars, and junior and senior residents, thus offering 24-hour coverage in areas such as Casualty, Wards, ICUs, and Post-op recovery. Odd hour complaints are handled by resident doctors and consultants are called if necessary.`
  },
  {
    question: "2. What is the procedure for discharge?",
    answer: `Your consultant will write the discharge note on your case sheet. Then the resident doctors will prepare the discharge summary. The file goes to IP reception for clearance. The final bill is prepared, and once it's ready, payment is done at the admission counter. The entire process usually takes 2–3 hours.`
  },
  {
    question: "3. How does the patient take benefit of his medical insurance policy while taking treatment at the hospital?",
    answer: `Medical Insurance and reimbursement facilities are available. For more information, please contact 9146018505.`
  },
  {
    question: "4. What are the various modes of payment for hospital services?",
    answer: `Payment can be made in cash, by PhonePe, Google Pay, demand draft, internet banking, or credit/debit cards. Billing and registration counters are open 24/7 including Sundays and holidays.`
  },
  {
    question: "5. Do we need to pay any advance at the time of admission?",
    answer: `Yes, patients are required to pay a deposit depending on the bed category. For surgeries or procedures, the total estimated cost must be deposited before the procedure.`
  }
];

const FAQ = () => {
  return (
    <div className="container py-5">
      <h1 className="text-center text-primary mb-4">Frequently Asked Questions</h1>
      <div className="accordion" id="faqAccordion">
        {faqs.map((faq, index) => (
          <div className="accordion-item" key={index}>
            <h2 className="accordion-header" id={`heading${index}`}>
              <button
                className={`accordion-button ${index !== 0 ? 'collapsed' : ''}`}
                type="button"
                data-bs-toggle="collapse"
                data-bs-target={`#collapse${index}`}
                aria-expanded={index === 0 ? 'true' : 'false'}
                aria-controls={`collapse${index}`}
              >
                {faq.question}
              </button>
            </h2>
            <div
              id={`collapse${index}`}
              className={`accordion-collapse collapse ${index === 0 ? 'show' : ''}`}
              aria-labelledby={`heading${index}`}
              data-bs-parent="#faqAccordion"
            >
              <div className="accordion-body">
                {faq.answer}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FAQ;
