import Image from "next/image";

export default function HowItWorks() {
  return (
    <section className="px-16 py-12 flex flex-col items-center justify-center">
      <div className="bg-abu-abu w-fit rounded-2xl px-4 py-1 mb-3 text-sm">
        <span>How It Works</span>
      </div>

      <h2 className="text-4xl font-semibold mb-2">Lorem, ipsum dolor.</h2>
      <span>
        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sit.
      </span>

      {/* step 1 */}
      <div className="flex items-stretch gap-6 w-full mt-12 text-putih">
        <div className="relative rounded-xl bg-merah max-w-1/2 w-full h-[400px]">
          <span className="absolute right-6 top-4 text-7xl text-putih/20">
            01
          </span>

          <div className="absolute left-1/2 w-full px-12 flex flex-col items-center -translate-x-1/2 top-1/2 -translate-y-1/2 text-center">
            <span className="text-3xl font-medium">Lorem ipsum dolor sit.</span>
            <span>
              Lorem ipsum dolor sit amet, consectetur adipisicing elit.
              Accusantium.
            </span>
          </div>
        </div>

        <div className="relative max-w-1/2 w-full rounded-xl h-[400px] bg-gray-50 border border-black/20">
          <Image
            src="/assets/images/mockup.jpg"
            alt="Mockup"
            fill
            sizes="50vw"
            className="rounded-xl object-cover"
          />
        </div>
      </div>

      {/* step 2 */}
      <div className="flex items-stretch gap-6 w-full mt-6 text-putih">
        <div className="relative max-w-1/2 w-full rounded-xl h-[400px] bg-gray-50 border border-black/20">
          <Image
            src="/assets/images/mockup.jpg"
            alt="Mockup"
            fill
            sizes="50vw"
            className="rounded-xl object-cover"
          />
        </div>

        <div className="relative rounded-xl bg-putih text-merah border border-black/20 max-w-1/2 w-full h-[400px]">
          <span className="absolute right-6 top-4 text-7xl text-merah/20">
            02
          </span>

          <div className="absolute left-1/2 w-full px-12 flex flex-col items-center -translate-x-1/2 top-1/2 -translate-y-1/2 text-center">
            <span className="text-3xl font-medium">Lorem ipsum dolor sit.</span>
            <span>
              Lorem ipsum dolor sit amet, consectetur adipisicing elit.
              Accusantium.
            </span>
          </div>
        </div>
      </div>

       {/* step 3 */}
      <div className="flex items-stretch gap-6 w-full mt-6 text-putih">
        <div className="relative rounded-xl bg-merah max-w-1/2 w-full h-[400px]">
          <span className="absolute right-6 top-4 text-7xl text-putih/20">
            03
          </span>

          <div className="absolute left-1/2 w-full px-12 flex flex-col items-center -translate-x-1/2 top-1/2 -translate-y-1/2 text-center">
            <span className="text-3xl font-medium">Lorem ipsum dolor sit.</span>
            <span>
              Lorem ipsum dolor sit amet, consectetur adipisicing elit.
              Accusantium.
            </span>
          </div>
        </div>

        <div className="relative max-w-1/2 w-full rounded-xl h-[400px] bg-gray-50 border border-black/20">
          <Image
            src="/assets/images/mockup.jpg"
            alt="Mockup"
            fill
            sizes="50vw"
            className="rounded-xl object-cover"
          />
        </div>
      </div>
    </section>
  );
}
