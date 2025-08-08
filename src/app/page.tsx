import Image from "next/image";
import ClaimProfileButton from "@/components/custom/ClaimProfileButton";

export default function Home() {
  return (
    <div className="flex items-center flex-col min-h-screen bg-black">
      <header className="container px-4 lg:px-6 h-14 flex items-center">
        {/* <Link className="flex items-center justify-center" href="#">
          <CalendarHeartIcon className="h-6 w-6" />
          <span className="sr-only">Flsh App</span>
        </Link> */}
        <nav className="ml-auto flex gap-4 sm:gap-6">
          {/* <Link
            className="text-sm font-medium hover:underline underline-offset-4"
            href="#features"
          >
            Features
          </Link>
          <SignInButton text='Sign In'/> */}
        </nav>
      </header>
      <main className="flex-1">
        <section className="w-full h-[90vh] md:h-screen flex items-center">
          <div className="container px-4 md:px-6">
            <div className="grid lg:grid-cols-[1fr_400px] gap-12 xl:grid-cols-[1fr_600px]">
              {/* <div className="bg-neutral-100 dark:bg-neutral-800 mx-auto aspect-video overflow-hidden rounded-xl object-cover sm:w-full lg:order-last lg:aspect-square" /> */}
              <div className="order-2 md:order-1 flex flex-col justify-center space-y-8">
                <div className="space-y-4">
                  <h1 className="text-4xl text-white font-bold tracking-tighter sm:text-5xl xl:text-6xl/none">
                    Flashes of Berlin, <br />
                    inspiring designs daily.
                  </h1>
                  <p className="max-w-[600px] text-neutral-400 md:text-xl">
                    Community based directory of Berlin&apos;s tattoo artists,
                    studios and events across the city — your go-to guide to the
                    vibrant Berlin tattoo community.
                  </p>
                </div>
                <ClaimProfileButton />
              </div>
              <div className="order-1 md:order-2 relative aspect-video w-full h-max">
                {/* <div className="absolute top-0 -left-2 lg:top-0 lg:-left-4 size-40 lg:size-72 bg-[#D22B2B] rounded-full light:mix-blend-multiply filter blur-3xl opacity-90 animate-blob ease-in-out" />
                <div className="absolute top-0 -right-2 lg:top-0 lg:-right-2 size-40 lg:size-72 bg-[#F9A602] rounded-full light:mix-blend-multiply filter blur-3xl opacity-90 animate-blob animation-delay-2 ease-in-out" />
                <div className="absolute  -bottom-10 left-12 lg:-bottom-24 lg:left-32 size-40 lg:size-72 bg-[#00b3ff] rounded-full light:mix-blend-multiply filter blur-3xl opacity-90 animate-blob animation-delay-4 ease-in-out" /> */}
                <Image
                  src="/HeroGraphic.png"
                  alt="hero img"
                  style={{
                    aspectRatio: "500/500",
                    objectFit: "contain",
                  }}
                  width={500}
                  height={500}
                />
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
