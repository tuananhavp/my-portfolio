import React from "react";
import Image from "next/image";
import { FaArrowRight, FaDownload } from "react-icons/fa";
import ButtonLink from "@/components/ButtonLink";
import IconNavigation from "@/components/IconNavigation";
import { Icon_Navigation, Owner_Name, Resume_Href } from "@/constants";

const Home = () => (
  <section id="home" className="pb-14 pt-10 md:pb-20 md:pt-16">
    {/* Animated with CSS, not script, so the first screen never has to wait for JavaScript. */}
    <div className="page-width grid items-center gap-14 motion-safe:animate-rise lg:grid-cols-[1fr_auto] lg:gap-16">
      <div>
        <h1 className="text-5xl font-extrabold leading-[1.1] tracking-tight sm:text-6xl xl:text-[5.5rem]">{Owner_Name}</h1>
        <p className="mt-4 text-2xl font-semibold text-accent sm:text-3xl">Web Developer</p>
        <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted">
          I&apos;m a Front-End Developer specializing in building fast, accessible, and responsive web applications using
          ReactJS and Next.js.
        </p>

        <div className="mt-10 flex flex-wrap gap-3">
          <ButtonLink href="#project">
            View my work
            <FaArrowRight className="text-sm" aria-hidden="true" />
          </ButtonLink>
          {Resume_Href && (
            <ButtonLink href={Resume_Href} target="_blank" variant="secondary">
              Download CV
              <FaDownload className="text-sm" aria-hidden="true" />
            </ButtonLink>
          )}
        </div>

        <div className="-ml-2.5 mt-6 flex">
          {Icon_Navigation.map((item) => (
            <IconNavigation key={item.name} item={item} />
          ))}
        </div>
      </div>

      {/* The avatar's head rises above the panel; the outer box crops it at the panel's bottom edge. */}
      <div className="relative mx-auto h-[26rem] w-full max-w-[22rem] overflow-hidden rounded-b-[2.5rem] sm:h-[32.5rem] sm:max-w-[27rem] lg:w-[27rem]">
        <div className="absolute inset-x-0 bottom-0 top-14 rounded-[2.5rem] bg-accent sm:top-20" />
        <Image
          src="/avatar.png"
          alt={`3D avatar of ${Owner_Name}`}
          width={750}
          height={1250}
          priority
          sizes="(min-width: 640px) 600px, 480px"
          className="absolute left-1/2 top-[-3.25rem] w-[30rem] max-w-none -translate-x-1/2 sm:top-[-4rem] sm:w-[37.5rem]"
        />
      </div>
    </div>
  </section>
);

export default Home;
