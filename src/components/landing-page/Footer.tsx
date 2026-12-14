import Image from "next/image";
export default function Footer() {
  return (
    <footer className="relative h-[420px] w-full overflow-hidden text-sm">
      <Image
        src="/assets/images/footer2.jpg"
        alt="Wanita duduk diam di tengah orang-orang yang bergerak blur"
        fill
        sizes="100vw"
        className="object-cover object-center"
      />

      <div className="absolute flex flex-col items-start justify-between inset-x-16 top-8 bottom-8">
        <div className="w-full flex items-start justify-between px-8 py-6 bg-putih h-2/3">
          <div className="flex flex-col justify-between gap-3 max-w-1/3">
            <span className="text-2xl font-syne font-semibold">Orviga</span>
            <span>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Modi illo
              asperiores sapiente.
            </span>
          </div>

          <div className="flex flex-col items-end justify-between gap-3 ">
            <div className="flex items-start gap-16">
              <ul className="">
                <li className="mb-2 font-medium">Menu</li>
                <li>Lorem, ipsum dolor.</li>
                <li>Lorem, ipsum dolor.</li>
                <li>Lorem, ipsum dolor.</li>
                <li>Lorem, ipsum dolor.</li>
              </ul>

              <ul className="">
                <li className="mb-2 font-medium">Lorem ipsum</li>
                <li>Lorem, ipsum dolor.</li>
                <li>Lorem, ipsum dolor.</li>
                <li>Lorem, ipsum dolor.</li>
              </ul>
            </div>

            <div>
              <ul className="flex items-center gap-3">
                <li className="bg-hitam w-9 h-9 rounded-full flex items-center justify-center hover:bg-merah cursor-pointer duration-200">
                  <i className="bi bi-instagram text-base text-putih leading-none"></i>
                </li>

                <li className="bg-hitam w-9 h-9 rounded-full flex items-center justify-center hover:bg-merah cursor-pointer duration-200">
                  <i className="bi bi-twitter-x text-base text-putih leading-none"></i>
                </li>
                <li className="bg-hitam w-9 h-9 rounded-full flex items-center justify-center hover:bg-merah cursor-pointer duration-200">
                  <i className="bi bi-threads text-base text-putih leading-none"></i>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-8 h-full flex items-start justify-between w-full">
          <div className="flex flex-col h-full items-start justify-between">
            <span className="text-3xl font-medium text-putih">
              Lorem ipsum dolor sit amet <br /> consectetur.
            </span>
            <span className="text-putih">
              © 2026 <span className="font-syne">Orviga</span> All rights
              reserved.
            </span>
          </div>

          <div className="flex flex-col items-start gap-3">
            <span className="text-putih">Lorem ipsum dolor sit.</span>
            <input className="border border-putih text-putih px-4 py-2 w-[400px] focus:outline-none placeholder:text-putih/60" placeholder="Input Your Email" type="email" name="" id="" />
          </div>
        </div>
      </div>
    </footer>
  );
}
