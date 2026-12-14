import Marquee from "../Marquee";

const faqs = [
  "Lorem ipsum dolor sit amet?",
  "Consectetur adipisicing elit?",
  "Pariatur quasi laboriosam suscipit?",
  "Vitae iusto atque laborum?",
];

export default function FAQ() {
  return (
    <>
      <Marquee />
      <section
        id="faq"
        className="flex flex-col items-center px-6 py-12 md:px-16"
      >
        <div className="mb-3 w-fit rounded-2xl bg-abu-abu px-4 py-1 text-sm">
          <span>FAQS</span>
        </div>

        <h2 className="mb-2 text-center text-4xl font-semibold">
          Lorem, ipsum dolor.
        </h2>
        <p className="text-center">
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sit.
        </p>

        <div className="mt-8 flex w-full max-w-2xl flex-col gap-3">
          {faqs.map((question) => (
            <details
              key={question}
              name="faq"
              className="group rounded-2xl border border-gray-200 px-6 py-4 open:border-merah"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium group-open:text-merah [&::-webkit-details-marker]:hidden">
                {question}
                <span className="text-2xl text-merah transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 text-gray-600">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Pariatur quasi laboriosam suscipit vitae iusto atque.
              </p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
