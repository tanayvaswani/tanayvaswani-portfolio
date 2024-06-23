import { FaNode } from "react-icons/fa";
import { IoLogoJavascript } from "react-icons/io5";

const SkillsSection = () => {
  return (
    <div className="flex flex-wrap items-start justify-center my-16 gap-3">
      <FaNode className="h-16 w-16" />
      <IoLogoJavascript className="h-16 w-16 rounded-2xl" />
    </div>
  );
};

export default SkillsSection;
