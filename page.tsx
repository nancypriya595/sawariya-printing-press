
import Image from "next/image";

const services = [
  {
    icon: "💳",
    title: "Visiting Cards",
    description: "Professional business cards with creative designs and premium finishes.",
  },
  {
    icon: "💌",
    title: "Wedding Cards",
    description: "Beautiful wedding invitations for your special occasions.",
  },
  {
    icon: "🪧",
    title: "Flex & Banners",
    description: "High-quality banners for advertisements, businesses and events.",
  },
  {
    icon: "📄",
    title: "Pamphlets & Flyers",
    description: "Creative promotional materials for your business.",
  },
  {
    icon: "🪪",
    title: "ID Cards",
    description: "Professional identity cards for institutions and offices.",
  },
  {
    icon: "🖼️",
    title: "Posters & More",
    description: "Custom printing solutions for every requirement.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-[#171717]">

      {/* ANNOUNCEMENT BAR */}
      <div className="bg-black px-4 py-2 text-center text-xs text-white sm:text-sm">
        Your Vision, Our Print. | Sawariya Printing Press, Darbhanga
      </div>

      {/* NAVIGATION */}
      <header className="sticky top-0 z-50 border-b border-[#e8dfc7] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">

          {/* BRAND LOGO */}
          <a href="/" className="flex shrink-0 items-center gap-3">
            <Image
              src="/logo.jpeg"
              alt="Sawariya Printing Press Logo"
              width={76}
              height={76}
              priority
              className="h-14 w-14 rounded-full object-contain sm:h-[68px] sm:w-[68px]"
            />

            <div>
              <h1 className="text-base font-black sm:text-xl">
                SAWARIYA
              </h1>

              <p className="text-[9px] font-bold tracking-[0.22em] text-[#a77b16] sm:text-xs">
                PRINTING PRESS
              </p>

              <p className="text-[10px] text-gray-500">
                Darbhanga, Bihar
              </p>
            </div>
          </a>

          {/* DESKTOP NAVIGATION */}
          <nav className="hidden items-center gap-6 text-sm font-semibold lg:flex">
            <a href="/" className="text-[#b68a25]">Home</a>
            <a href="#services" className="hover:text-[#b68a25]">Services</a>
            <a href="/products" className="hover:text-[#b68a25]">Products</a>
            <a href="#about" className="hover:text-[#b68a25]">About Us</a>
            <a href="#contact" className="hover:text-[#b68a25]">Contact</a>
          </nav>

          {/* SHOP BUTTON */}
          <a
            href="/products"
            className="shrink-0 rounded-lg bg-[#c59a2c] px-3 py-3 text-xs font-bold text-black transition hover:bg-[#e0bc55] sm:px-5 sm:text-sm"
          >
            Shop Products →
          </a>

        </div>
      </header>

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-[#111111] text-white">

        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full border border-[#c59a2c]/20" />

        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 md:grid-cols-2 md:py-24">

          <div>

            <div className="inline-flex items-center gap-2 rounded-full border border-[#c59a2c]/40 px-4 py-2 text-xs font-semibold tracking-wider text-[#e4c36e]">
              <span className="h-2 w-2 rounded-full bg-[#c59a2c]" />
              YOUR TRUSTED PRINTING PARTNER
            </div>

            <h2 className="mt-8 text-4xl font-black leading-tight sm:text-5xl md:text-6xl">
              Your Vision.
              <br />
              Our Creativity.
              <br />
              <span className="text-[#d7b34f]">
                Perfect Print.
              </span>
            </h2>

            <p className="mt-6 max-w-lg text-base leading-8 text-gray-300 sm:text-lg">
              From visiting cards to wedding invitations,
              flex banners to custom posters. We bring your
              ideas to life through quality printing and
              creative designs.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">

              <a
                href="/products"
                className="rounded-lg bg-[#c59a2c] px-7 py-4 font-bold text-black transition hover:bg-[#e0bc55]"
              >
                Explore Our Products →
              </a>

              <a
                href="#contact"
                className="rounded-lg border border-white/40 px-7 py-4 font-semibold text-white transition hover:border-[#d7b34f] hover:text-[#d7b34f]"
              >
                Contact Us
              </a>

            </div>

            <div className="mt-12 flex flex-wrap gap-8 border-t border-white/15 pt-7">

              <div>
                <p className="font-bold text-[#d7b34f]">Creative</p>
                <p className="mt-1 text-xs text-gray-400">
                  Printing solutions
                </p>
              </div>

              <div>
                <p className="font-bold text-[#d7b34f]">Custom</p>
                <p className="mt-1 text-xs text-gray-400">
                  Made for your needs
                </p>
              </div>

              <div>
                <p className="font-bold text-[#d7b34f]">Darbhanga</p>
                <p className="mt-1 text-xs text-gray-400">
                  Our location
                </p>
              </div>

            </div>
          </div>

          {/* LOGO DISPLAY */}
          <div className="relative mx-auto w-full max-w-md">

            <div className="absolute inset-0 rounded-full bg-[#c59a2c]/20 blur-3xl" />

            <div className="relative rounded-3xl border border-[#c59a2c]/40 bg-white p-4 shadow-2xl sm:p-7">

              <Image
                src="/logo.jpeg"
                alt="Sawariya Printing Press Darbhanga"
                width={700}
                height={700}
                priority
                className="h-auto w-full rounded-2xl object-contain"
              />

            </div>

            <div className="absolute -bottom-5 -left-3 rounded-xl border border-[#c59a2c]/40 bg-[#171717] px-5 py-3 shadow-xl sm:-left-8">
              <p className="text-xs font-bold tracking-widest text-[#d7b34f]">
                YOUR VISION
              </p>
              <p className="text-sm font-semibold text-white">
                OUR PRINT.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* SERVICES SECTION */}
      <section id="services" className="mx-auto max-w-7xl px-6 py-20 sm:py-24">

        <div className="text-center">

          <p className="text-xs font-black uppercase tracking-[0.3em] text-[#b68a25]">
            WHAT WE PRINT
          </p>

          <h2 className="mt-4 text-3xl font-black sm:text-4xl">
            Our Printing Services
          </h2>

          <p className="mx-auto mt-4 max-w-xl leading-7 text-gray-500">
            Explore our range of printing services designed
            for businesses, institutions and special occasions.
          </p>

        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

          {services.map((service, index) => (
            <div
              key={service.title}
              className="group rounded-2xl border border-[#eee7d6] bg-white p-7 transition duration-300 hover:-translate-y-2 hover:border-[#c59a2c] hover:shadow-xl"
            >

              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#fbf5e6] text-3xl">
                {service.icon}
              </div>

              <p className="mt-6 text-xs font-bold tracking-widest text-[#b68a25]">
                SERVICE 0{index + 1}
              </p>

              <h3 className="mt-2 text-xl font-extrabold">
                {service.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-gray-500">
                {service.description}
              </p>

              <a
                href="/products"
                className="mt-6 inline-block text-sm font-bold text-[#a77b16] transition hover:text-black"
              >
                Explore Products →
              </a>

            </div>
          ))}

        </div>

        <div className="mt-12 text-center">
          <a
            href="/products"
            className="inline-block rounded-lg bg-[#171717] px-8 py-4 font-bold text-white transition hover:bg-[#c59a2c] hover:text-black"
          >
            View All Products →
          </a>
        </div>

      </section>

      {/* PROMOTIONAL SECTION */}
      <section className="bg-[#f8f5ec] px-6 py-20">

        <div className="mx-auto grid max-w-7xl items-center gap-10 md:grid-cols-2">

          <div>

            <p className="text-xs font-black uppercase tracking-[0.3em] text-[#b68a25]">
              PRINTING WITH PURPOSE
            </p>

            <h2 className="mt-5 text-3xl font-black leading-tight sm:text-5xl">
              Every Print Has
              <br />
              A Story To Tell.
            </h2>

            <p className="mt-6 max-w-lg leading-8 text-gray-600">
              Whether you are promoting your business,
              celebrating a wedding or creating something
              personal, we help turn your ideas into
              printed products.
            </p>

            <a
              href="/products"
              className="mt-8 inline-block rounded-lg bg-[#171717] px-7 py-4 font-bold text-white transition hover:bg-[#c59a2c] hover:text-black"
            >
              Shop Our Products →
            </a>

          </div>

          <div className="grid grid-cols-2 gap-4">

            <div className="flex min-h-48 items-center justify-center rounded-2xl bg-[#171717] p-6 text-center text-white">
              <div>
                <span className="text-5xl">💳</span>
                <p className="mt-4 font-bold">Business Printing</p>
              </div>
            </div>

            <div className="mt-8 flex min-h-48 items-center justify-center rounded-2xl bg-[#d8b450] p-6 text-center text-black">
              <div>
                <span className="text-5xl">💌</span>
                <p className="mt-4 font-bold">Wedding Printing</p>
              </div>
            </div>

            <div className="flex min-h-48 items-center justify-center rounded-2xl bg-[#e9e4d8] p-6 text-center text-black">
              <div>
                <span className="text-5xl">🪧</span>
                <p className="mt-4 font-bold">Banner Printing</p>
              </div>
            </div>

            <div className="mt-8 flex min-h-48 items-center justify-center rounded-2xl bg-[#171717] p-6 text-center text-white">
              <div>
                <span className="text-5xl">🪪</span>
                <p className="mt-4 font-bold">ID Card Printing</p>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section id="why-us" className="mx-auto max-w-7xl px-6 py-20">

        <div className="text-center">
          <p className="text-xs font-black uppercase tracking-[0.3em] text-[#b68a25]">
            THE SAWARIYA DIFFERENCE
          </p>

          <h2 className="mt-4 text-3xl font-black sm:text-4xl">
            Why Choose Us?
          </h2>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-3">

          {[
            {
              number: "01",
              title: "Quality Printing",
              text: "Attention to every print detail.",
            },
            {
              number: "02",
              title: "Custom Designs",
              text: "Printing that matches your vision.",
            },
            {
              number: "03",
              title: "Multiple Services",
              text: "Solutions for personal and business needs.",
            },
          ].map((item) => (
            <div key={item.number} className="border-t-2 border-[#c59a2c] pt-6">

              <p className="text-4xl font-black text-[#d8b450]">
                {item.number}
              </p>

              <h3 className="mt-5 text-xl font-extrabold">
                {item.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-gray-500">
                {item.text}
              </p>

            </div>
          ))}

        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="bg-[#171717] px-6 py-20 text-white">

        <div className="mx-auto max-w-4xl text-center">

          <Image
            src="/logo.jpeg"
            alt="Sawariya Printing Press"
            width={130}
            height={130}
            className="mx-auto h-28 w-28 rounded-full object-contain"
          />

          <p className="mt-7 text-xs font-bold uppercase tracking-[0.3em] text-[#d7b34f]">
            ABOUT SAWARIYA PRINTING PRESS
          </p>

          <h2 className="mt-5 text-3xl font-black sm:text-4xl">
            Your Vision, Our Print.
          </h2>

          <p className="mx-auto mt-6 max-w-2xl leading-8 text-gray-300">
            Based in Darbhanga, Bihar, Sawariya Printing Press
            offers printing solutions for different personal
            and business requirements. From visiting cards
            and wedding invitations to flex banners, pamphlets,
            posters and ID cards, we aim to bring every
            customer's vision to print.
          </p>

        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="bg-[#f8f5ec] px-6 py-20">

        <div className="mx-auto max-w-4xl text-center">

          <p className="text-xs font-black uppercase tracking-[0.3em] text-[#b68a25]">
            LET'S CREATE SOMETHING
          </p>

          <h2 className="mt-5 text-3xl font-black sm:text-5xl">
            Have a Printing Requirement?
          </h2>

          <p className="mx-auto mt-5 max-w-xl leading-8 text-gray-600">
            Get in touch with Sawariya Printing Press for
            your printing enquiries and custom requirements.
          </p>

          <a
            href="/products"
            className="mt-8 inline-block rounded-lg bg-[#c59a2c] px-8 py-4 font-bold text-black transition hover:bg-[#d7b34f]"
          >
            Explore Products →
          </a>

          <p className="mt-7 text-sm font-semibold text-gray-600">
            📍 Darbhanga, Bihar, India
          </p>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-black px-6 py-10 text-white">

        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 text-center sm:flex-row sm:text-left">

          <div className="flex items-center gap-3">

            <Image
              src="/logo.jpegg"
              alt="Sawariya logo"
              width={60}
              height={60}
              className="h-12 w-12 rounded-full object-contain"
            />

            <div>
              <h3 className="font-black">
                SAWARIYA PRINTING PRESS
              </h3>

              <p className="mt-1 text-xs text-[#d7b34f]">
                Your Vision, Our Print.
              </p>
            </div>

          </div>

          <div className="text-xs leading-7 text-gray-400">
            <p>Darbhanga, Bihar, India</p>
            <p>
              © {new Date().getFullYear()} Sawariya Printing Press.
            </p>
            <p>All Rights Reserved.</p>
          </div>

        </div>
      </footer>

    </main>
  );
}
