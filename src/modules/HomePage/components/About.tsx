import React from "react";
import Image from "next/image";
import Section from "@/components/Section";
import { About_Info, Owner_Name } from "@/constants";

const About = () => (
  <Section id="about" title="About me">
    <div className="grid items-center gap-10 lg:grid-cols-[2fr_3fr] lg:gap-16">
      <Image
        className="aspect-square w-full rounded-3xl object-cover object-top lg:aspect-[4/5] lg:object-left"
        src="/personal-pic.jpg"
        alt={`${Owner_Name} looking into a large aquarium`}
        width={2326}
        height={2560}
        sizes="(min-width: 1152px) 420px, (min-width: 1024px) 38vw, 100vw"
      />

      <div>
        <h3 className="text-2xl font-bold md:text-3xl">Precision in Code, Passion in Craft</h3>
        <div className="mt-6 max-w-2xl space-y-4 text-lg leading-relaxed text-muted">
          <p>
            With a keen eye for detail and a commitment to clean, maintainable code, I strive to deliver high-quality
            solutions that enhance user experience.
          </p>
          <p>
            In my free time, I enjoy exploring new technologies, contributing to open-source projects, and sharing my
            knowledge with the community.
          </p>
        </div>

        <dl className="mt-10 divide-y divide-line border-y border-line">
          {About_Info.map((item) => (
            <div key={item.title} className="grid gap-1 py-4 sm:grid-cols-[10rem_1fr] sm:gap-6">
              <dt className="font-semibold">{item.title}</dt>
              <dd className="text-muted">{item.description}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  </Section>
);

export default About;
