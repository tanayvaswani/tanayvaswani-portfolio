import { cn } from "@/lib/utils";
import { GithubIcon, LinkedinIcon, MailIcon, TwitterIcon } from "lucide-react";
import Link from "next/link";

const socials = [
  {
    name: "GitHub",
    source: "https://github.com/tanayvaswani",
    icon: GithubIcon,
    textColor: "text-green-600",
    bgColor: "bg-green-100",
    borderColor: "border-green-200",
  },
  {
    name: "Twitter",
    source: "https://twitter.com/iTanayVaswani",
    icon: TwitterIcon,
    textColor: "text-neutral-950",
    bgColor: "bg-neutral-100",
    borderColor: "border-neutral-200",
  },
  {
    name: "LinkedIn",
    source: "https://linkedin.com/in/tanayvaswani",
    icon: LinkedinIcon,
    textColor: "text-blue-600",
    bgColor: "bg-blue-100",
    borderColor: "border-blue-200",
  },
  {
    name: "Email",
    source: "mailto:vaswani.tanay9@gmail.com",
    icon: MailIcon,
    textColor: "text-purple-600",
    bgColor: "bg-purple-100",
    borderColor: "border-purple-200",
  },
];

const IntroSection = () => {
  return (
    <div className="flex flex-col md:flex-row items-center justify-between w-full gap-6">
      <div className="flex flex-col gap-2 items-start">
        <h1 className="text-3xl font-semibold">Tanay Vaswani</h1>
        <p className="text-neutral-700">
          An Undergraduate Software Engineer from New Delhi, India.
        </p>
      </div>

      <div className="flex items-center gap-3">
        {socials.map((social, index) => (
          <Link
            key={index}
            href={social.source}
            target="_blank"
            className={cn(
              "inline-flex items-center p-2 md:p-3 border-2 rounded-full transition-all shadow-sm hover:bg-neutral-50",
              `${social.bgColor}`,
              `${social.borderColor}`
            )}
          >
            <social.icon className={cn("h-5 w-5", `${social.textColor}`)} />
          </Link>
        ))}
      </div>
    </div>
  );
};

export default IntroSection;
