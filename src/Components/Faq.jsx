const questions = [
  {
    question: "What size should I order?",
    answer: "Check the size guide provided with each shoe, and choose the size you normally wear in similar footwear.",
  },
  {
    question: "Do you offer international shipping?",
    answer: "Shipping options and delivery estimates are shown when you place an order.",
  },
  {
    question: "How long will delivery take?",
    answer: "Delivery times depend on your location. Your estimated delivery window will be shown at checkout.",
  },
  {
    question: "What is your return policy?",
    answer: "If your shoes are not quite right, contact our support team to get help with a return or exchange.",
  },
];

export default function Faq() {
  return (
    <section id="faq" className="scroll-mt-20 px-5 py-7 sm:py-12">
      <div className="w-full">
        <h2 className="mb-3 text-[15px] font-semibold leading-tight text-stone-900 sm:mb-5 sm:text-2xl">
          Frequently Asked Questions
        </h2>
        <div className="space-y-1.5 sm:space-y-2.5">
          {questions.map(({ question, answer }) => (
            <details key={question} className="group rounded bg-stone-100 px-2.5 py-2 sm:rounded-lg sm:px-4 sm:py-3">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[9px] font-medium text-stone-900 sm:text-sm">
                {question}
                <span className="text-sm leading-none text-stone-500 transition group-open:rotate-45 sm:text-lg" aria-hidden="true">
                  +
                </span>
              </summary>
              <p className="mt-2 pr-7 text-[8px] leading-relaxed text-stone-600 sm:text-xs">
                {answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
