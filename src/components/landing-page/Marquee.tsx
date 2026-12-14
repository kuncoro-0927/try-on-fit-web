const items = [
  "Lorem ipsum",
  "Dolor sit amet",
  "Consectetur",
  "Adipisicing elit",
  "Pariatur quasi",
];

export default function Marquee() {
  return (
    <div className="w-full overflow-hidden bg-merah py-3 mb-12 text-putih">
      <div className="flex w-max animate-marquee">
        {[0, 1].map((copy) => (
          <ul
            key={copy}
            aria-hidden={copy === 1}
            className="flex min-w-screen shrink-0 items-center justify-around gap-12 pr-12"
          >
            {items.map((item) => (
              <li
                key={item}
                className="flex items-center gap-12 whitespace-nowrap"
              >
                <span className="font-syne text-xl font-bold">Orviga</span>
                <span className="text-base">{item}</span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
