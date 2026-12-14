import Image from "next/image";
import heroImg from "../../../../public/assets/images/hero2.jpg";
import NavbarLandingPage from "../navbar";

export default function Hero() {
  return (
    <header className="relative text-putih min-h-screen w-full overflow-hidden px-16">
      <Image
        src={heroImg}
        alt="Wanita duduk diam di tengah orang-orang yang bergerak blur"
        fill
        preload
        sizes="100vw"
        className="object-cover object-center"
      />
      <div className="absolute inset-0 bg-black/20" />

      <NavbarLandingPage />

      <h1 className="absolute inset-0 flex items-center justify-center px-4 text-center text-7xl font-syne">
        Orviga
      </h1>

      <span className="absolute bottom-10 max-w-xl">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Exercitationem
        dicta consequuntur doloribus libero omnis sapiente.
      </span>
    </header>
  );
}
