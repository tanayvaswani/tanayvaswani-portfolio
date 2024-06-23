import { ReactElement } from "react";

import { SiTypescript, SiJavascript } from "react-icons/si";
import { IconType } from "react-icons";
import { FaNode } from "react-icons/fa";
import { cn } from "@/lib/utils";

type iconsType = {
  item: IconType | ReactElement | any;
  isRounded?: boolean;
};

const icons: iconsType[] = [
  {
    item: FaNode,
  },
  {
    item: SiJavascript,
  },
  {
    item: SiTypescript,
  },
];

const SkillsSection = () => {
  return (
    <div className="flex flex-wrap items-start justify-center my-16 gap-3">
      {icons.map((icon, index) => (
        <div key={index}>
          <icon.item
            className={cn(`h-16 w-16`, icon.isRounded && `rounded-2xl`)}
          />
        </div>
      ))}
    </div>
  );
};

export default SkillsSection;
