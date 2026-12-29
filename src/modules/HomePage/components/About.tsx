import React from "react";
import Image from "next/image";
import { useText } from "@/components/layout/LocaleProvider";
import Section from "@/components/Section";
import { About_Info, Owner_Name } from "@/constants";
import { Page_Text } from "@/constants/text";

const About = () => {
  const t = useText();

  return (
    <Section id="about" title={t(Page_Text.aboutTitle)}>
      <div className="grid items-center gap-10 lg:grid-cols-[2fr_3fr] lg:gap-16">
        <Image
          className="aspect-square w-full rounded-3xl object-cover object-top lg:aspect-[4/5] lg:object-left"
          src="/personal-pic.jpg"
          alt={`${Owner_Name} ${t(Page_Text.aboutPhotoAlt)}`}
          width={2326}
          height={2560}
          sizes="(min-width: 1152px) 420px, (min-width: 1024px) 38vw, 100vw"
        />

        <div>
          <h3 className="text-2xl font-bold text-balance md:text-3xl">{t(Page_Text.aboutHeading)}</h3>
          <div className="mt-6 max-w-2xl space-y-4 text-lg leading-relaxed text-muted">
            <p>{t(Page_Text.aboutWork)}</p>
            <p>{t(Page_Text.aboutFreeTime)}</p>
          </div>

          <dl className="mt-10 divide-y divide-line border-y border-line">
            {About_Info.map((item) => (
              <div key={item.title.en} className="grid gap-1 py-4 sm:grid-cols-[10rem_1fr] sm:gap-6">
                <dt className="font-semibold">{t(item.title)}</dt>
                <dd className="text-muted">{t(item.description)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  );
};

export default About;
