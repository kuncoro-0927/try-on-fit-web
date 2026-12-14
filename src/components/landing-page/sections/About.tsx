import Image from "next/image";

export default function About() {
  return (
    <section className="px-16 flex items-stretch gap-20 py-12">
      <div className="max-w-1/2 flex flex-col gap-2">
        <div className="bg-abu-abu w-fit rounded-2xl px-4 py-1 mb-3 text-sm">
          <span>About</span>
        </div>

        <h2 className="text-4xl font-semibold">Lorem, ipsum dolor.</h2>
        <p>
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. Pariatur
          quasi laboriosam suscipit vitae iusto atque, laborum modi enim esse,
          ullam rem nulla eos deleniti quae autem numquam culpa consequatur
          accusamus dignissimos, ipsa dicta.
        </p>

        <p>
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. Pariatur
          quasi laboriosam suscipit vitae iusto atque, laborum modi enim esse,
          ullam rem nulla eos deleniti quae autem numquam.
        </p>

        <div className="flex items-center gap-6 mt-6">
          <div className="flex flex-col px-6 py-4 rounded-2xl bg-gray-100 w-full">
            <span className="text-4xl font-medium text-merah">80%+</span>
            <span>Lorem ipsum dolor.</span>
          </div>

          <div className="flex flex-col px-6 py-4 rounded-2xl bg-gray-100 w-full">
            <span className="text-4xl font-medium text-merah">100%</span>
            <span>Lorem ipsum dolor.</span>
          </div>
        </div>
      </div>
      <div className="flex flex-1 flex-col items-center gap-6">
        <div className="relative h-[280px] w-[90%]">
          <Image
            src="/assets/images/about1.jpg"
            alt="About"
            fill
            sizes="50vw"
            className=" object-cover"
          />
        </div>

        <div className="relative h-[220px] -mt-28 w-[60%]">
          <Image
            src="/assets/images/about2.jpg"
            alt="About"
            fill
            sizes="50vw"
            className="-rotate-12 object-cover object-top"
          />
        </div>
      </div>
    </section>
  );
}
