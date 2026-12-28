import React from "react";
import { useText } from "@/components/layout/LocaleProvider";
import Section from "@/components/Section";
import { Skill_Groups } from "@/constants";
import { Page_Text } from "@/constants/text";

const Skill = () => {
  const t = useText();

  return (
    <Section id="skill" title={t(Page_Text.skillsTitle)}>
      <div className="divide-y divide-line border-y border-line">
        {Skill_Groups.map((group) => (
          <div key={group.name.en} className="grid gap-5 py-8 md:grid-cols-[14rem_1fr] md:items-center">
            <h3 className="text-xl font-semibold">{t(group.name)}</h3>
            <ul className="flex flex-wrap gap-3">
              {group.skills.map((skill) => (
                <li key={skill.name} className="flex items-center gap-3 rounded-2xl bg-surface px-4 py-3 font-medium">
                  <span className="text-2xl text-accent" aria-hidden="true">
                    {skill.icon}
                  </span>
                  {skill.name}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
};

export default Skill;
