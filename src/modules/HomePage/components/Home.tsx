import React from "react";
import { FaArrowRight, FaDownload } from "react-icons/fa";
import AccentPicker from "@/components/AccentPicker";
import AvatarCard from "@/components/AvatarCard";
import ButtonLink from "@/components/ButtonLink";
import IconNavigation from "@/components/IconNavigation";
import { useText } from "@/components/layout/LocaleProvider";
import { Icon_Navigation, Owner_Name, Resume_Href } from "@/constants";
import { Page_Text } from "@/constants/text";

const Home = () => {
  const t = useText();

  return (
    <section id="home" className="pb-14 pt-10 md:pb-20 md:pt-16">
      {/* Animated with CSS, not script, so the first screen never has to wait for JavaScript. */}
      <div className="page-width grid items-center gap-14 motion-safe:animate-rise lg:grid-cols-[1fr_auto] lg:gap-16">
        <div>
          <h1 className="text-5xl font-extrabold leading-[1.1] tracking-tight sm:text-6xl xl:text-[5.5rem]">{Owner_Name}</h1>
          <p className="mt-4 text-2xl font-semibold text-accent sm:text-3xl">{t(Page_Text.jobTitle)}</p>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted">{t(Page_Text.intro)}</p>

          <div className="mt-10 flex flex-wrap gap-3">
            <ButtonLink href="#project">
              {t(Page_Text.viewWork)}
              <FaArrowRight className="text-sm" aria-hidden="true" />
            </ButtonLink>
            {Resume_Href && (
              <ButtonLink href={Resume_Href} target="_blank" variant="secondary">
                {t(Page_Text.downloadCv)}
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

        <div className="mx-auto w-full max-w-[22rem] sm:max-w-[27rem] lg:w-[27rem]">
          <AvatarCard />
          <div className="mt-4">
            <AccentPicker />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;
