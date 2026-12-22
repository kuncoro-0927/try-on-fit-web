import Link from "next/link";

export default function NavbarLandingPage() {
  return (
    <nav className="absolute inset-x-0 top-0 z-10 flex items-center justify-between px-6 py-4 text-putih md:px-16">
      <Link href="/" className="w-40 font-syne text-2xl">
        Orviga
      </Link>

      <ul className="hidden items-center gap-8 md:flex">
        <li>
          <a href="#how-it-works">How It Works</a>
        </li>
        <li>
          <a href="#examples">Examples</a>
        </li>
        <li>
          <a href="#features">Features</a>
        </li>
        <li>
          <a href="#faq">FAQ</a>
        </li>
      </ul>

      <div className="flex w-40 justify-end">
        <Link href="/login" className="font-syne bg-putih px-4 py-2  text-hitam hover:bg-merah hover:text-putih text-base uppercase duration-200">
          Get Started
        </Link>
      </div>
    </nav>
  );
}
