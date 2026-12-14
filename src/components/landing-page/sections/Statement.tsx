import Image from "next/image";

export default function Statement() {
  return (
    <section className="relative my-12 min-h-screen w-full overflow-hidden">
      {" "}
      <Image
        src="/assets/images/about2.jpg"
        alt="Wanita duduk diam di tengah orang-orang yang bergerak blur"
        fill
        preload
        sizes="100vw"
        className="object-cover object-top"
      />
      <div className="absolute flex flex-col gap-3 bottom-16 left-16 max-w-md text-merah">
        <span>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellat
          iusto obcaecati libero vero reprehenderit similique magnam. Mollitia
          et recusandae eum suscipit id ab saepe reprehenderit. Ad a neque
          dolores quisquam minus, 
        </span>

        <span>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellat
          iusto obcaecati libero vero reprehenderit similique magnam. Mollitia
          et recusandae eum suscipit id ab saepe reprehenderit.
        </span>
      </div>
    </section>
  );
}
