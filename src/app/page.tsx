"use client";

import Image from "next/image";
import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Pagination, Autoplay } from "swiper/modules";

export default function Page() {
  const [dark, setDark] = useState(false);

  return (
    <div className={`${dark ? "dark" : ""}`}>
      <div className="min-h-screen bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 transition-colors duration-300">
        {/* NAVBAR */}
        <header className="fixed top-0 left-0 right-0 z-50">
          <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-3 backdrop-blur bg-white/70 dark:bg-slate-900/70 shadow-md">
            <h1 className="text-2xl font-extrabold bg-gradient-to-r from-pink-500 to-purple-600 text-transparent bg-clip-text">
              Jamshaid Ameer
            </h1>
            <nav className="flex items-center gap-6">
              {["home", "about", "services", "testimonials", "contact"].map(
                (item) => (
                  <a
                    key={item}
                    href={`#${item}`}
                    className="capitalize text-slate-700 dark:text-slate-300 hover:text-pink-500 transition"
                  >
                    {item}
                  </a>
                )
              )}
              <button
                onClick={() => setDark((s) => !s)}
                className="ml-4 p-2 rounded-full border border-slate-300 dark:border-slate-700"
              >
                {dark ? "🌞" : "🌙"}
              </button>
            </nav>
          </div>
        </header>

        {/* HERO */}
        <section
          id="home"
          className="min-h-screen flex flex-col justify-center items-center text-center px-6 bg-gradient-to-br from-pink-100 to-purple-200 dark:from-slate-800 dark:to-slate-900"
        >
          <h2 className="text-5xl md:text-6xl font-extrabold leading-tight">
            Build Modern <span className="text-pink-600">Websites</span> with
            Ease 🚀
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-slate-700 dark:text-slate-300">
            We craft stunning, fast and responsive web experiences using Next.js
            and Tailwind.
          </p>
          <div className="mt-8 flex gap-4">
            <a
              href="#services"
              className="px-6 py-3 rounded-full bg-pink-600 text-white font-semibold hover:scale-105 transition"
            >
              Our Services
            </a>
            <a
              href="#contact"
              className="px-6 py-3 rounded-full border border-pink-600 text-pink-600 dark:text-pink-400 hover:bg-pink-50 dark:hover:bg-slate-800 transition"
            >
              Get in Touch
            </a>
          </div>
        </section>

        {/* ABOUT */}
        <section
          id="about"
          className="min-h-screen flex flex-col md:flex-row items-center justify-center gap-12 px-6 py-20"
        >
          <div className="w-80 h-80 relative">
            <Image
              src="/About.jpg"
              alt="About"
              fill
              className="rounded-2xl object-cover shadow-xl"
            />
          </div>
          <div className="max-w-xl">
            <h2 className="text-4xl font-bold text-green-700 dark:text-green-400 mb-4">
              About Us
            </h2>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              We are a team of developers and designers passionate about
              creating clean, modern, and user-friendly digital products.
            </p>
            <div className="mt-6 grid grid-cols-2 gap-6 text-center">
              <Counter label="Projects" value={120} />
              <Counter label="Clients" value={80} />
              <Counter label="Awards" value={15} />
              <Counter label="Coffee ☕" value={999} />
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section
          id="services"
          className="min-h-screen px-6 py-20 bg-gradient-to-r from-yellow-50 to-yellow-100 dark:from-slate-800 dark:to-slate-900"
        >
          <h2 className="text-4xl font-bold text-yellow-700 dark:text-yellow-400 text-center mb-12">
            Our Services
          </h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <ServiceCard
              title="Web Design"
              desc="Beautiful, responsive, and modern UI design."
              emoji="🎨"
            />
            <ServiceCard
              title="Frontend Dev"
              desc="High-performance websites with React & Next.js."
              emoji="⚡"
            />
            <ServiceCard
              title="SEO & Speed"
              desc="Optimized for search engines and lightning fast."
              emoji="🚀"
            />
          </div>
        </section>

        {/* TESTIMONIALS SLIDER */}
        <section
          id="testimonials"
          className="min-h-screen px-6 py-20 bg-slate-50 dark:bg-slate-800/40"
        >
          <h2 className="text-4xl font-bold text-indigo-700 dark:text-indigo-300 text-center mb-12">
            Testimonials
          </h2>
          <div className="max-w-3xl mx-auto">
            <Swiper
              modules={[Pagination, Autoplay]}
              pagination={{ clickable: true }}
              autoplay={{ delay: 3000, disableOnInteraction: false }}
              spaceBetween={30}
              slidesPerView={1}
              loop
            >
              <SwiperSlide>
                <Testimonial
                  name="Asif lanragh"
                  role="CEO, StartupX"
                  text="Amazing work! The team built us a blazing fast website that our customers love."
                />
              </SwiperSlide>
              <SwiperSlide>
                <Testimonial
                  name="Abdul Basit"
                  role="Founder, DesignHub"
                  text="Professional and creative! They turned our vision into reality."
                />
              </SwiperSlide>
              <SwiperSlide>
                <Testimonial
                  name="Jamshaid"
                  role="Manager, BizCorp"
                  text="The communication and delivery were top-notch. Highly recommended!"
                />
              </SwiperSlide>
            </Swiper>
          </div>
        </section>

        {/* CONTACT */}
        <section
          id="contact"
          className="min-h-screen px-6 py-20 bg-gradient-to-r from-blue-50 to-blue-100 dark:from-slate-800 dark:to-slate-900"
        >
          <h2 className="text-4xl font-bold text-blue-700 dark:text-blue-400 text-center mb-6">
            Contact Us
          </h2>
          <p className="text-center text-slate-600 dark:text-slate-300 mb-8">
            Let’s discuss your next project! Send us a quick message.
          </p>
          <form className="max-w-lg mx-auto bg-white/70 dark:bg-slate-800/70 shadow-2xl rounded-2xl p-8 space-y-4">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full border rounded-lg p-3 dark:bg-slate-900"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="w-full border rounded-lg p-3 dark:bg-slate-900"
            />
            <textarea
              rows={4}
              placeholder="Message"
              className="w-full border rounded-lg p-3 dark:bg-slate-900"
            />
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold w-full transition">
              Send Message
            </button>
          </form>
        </section>

        {/* FOOTER */}
        <footer className="text-center py-6 bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600 text-white">
          <p>© {new Date().getFullYear()} MyBrand • All rights reserved.</p>
        </footer>
      </div>
    </div>
  );
}

/* --- Helper Components --- */

function Counter({ label, value }: { label: string; value: number }) {
  return (
    <div>
      <div className="text-3xl font-extrabold text-pink-600">{value}+</div>
      <div className="text-slate-600 dark:text-slate-300">{label}</div>
    </div>
  );
}

function ServiceCard({
  title,
  desc,
  emoji,
}: {
  title: string;
  desc: string;
  emoji: string;
}) {
  return (
    <div className="p-8 rounded-2xl bg-white/70 dark:bg-slate-800/70 shadow-lg hover:scale-105 transition text-center">
      <div className="text-4xl mb-4">{emoji}</div>
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-slate-600 dark:text-slate-300">{desc}</p>
    </div>
  );
}

function Testimonial({
  name,
  role,
  text,
}: {
  name: string;
  role: string;
  text: string;
}) {
  return (
    <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 shadow-lg text-center">
      <p className="text-slate-600 dark:text-slate-300 italic mb-4">“{text}”</p>
      <div className="font-bold">{name}</div>
      <div className="text-sm text-slate-500 dark:text-slate-400">{role}</div>
    </div>
  );
}
