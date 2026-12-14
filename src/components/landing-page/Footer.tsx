import Image from "next/image";
export default function Footer() {
  return (
    <footer className="relative h-[400px] w-full overflow-hidden">
      <Image
        src="/assets/images/footer2.jpg"
        alt="Wanita duduk diam di tengah orang-orang yang bergerak blur"
        fill
        sizes="100vw"
        className="object-cover object-center"
      />

      <div className="absolute flex items-start justify-between inset-x-16 top-8  px-8 py-6 bg-putih h-1/2">
        <div className="flex flex-col justify-between h-full max-w-1/3">
          <span className="text-2xl font-syne font-semibold">Orviga</span>
          <span>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Modi illo
            asperiores sapiente.
          </span>
        </div>

        <div className="border">
          <ul className="">
            <li className="">Lorem ipsum.</li>
            <li>Lorem, ipsum dolor.</li>
            <li>Lorem, ipsum dolor.</li>
            <li>Lorem, ipsum dolor.</li>
            <li>Lorem, ipsum dolor.</li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
