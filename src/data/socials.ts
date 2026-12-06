export interface SocialLink {
  label: string;
  url: string;
  displayValue: string;
  type: "email" | "link";
  description: string;
}

export const socialsData: {
  email: string;
  links: SocialLink[];
  closingStatement: {
    headline: string[];
    subtext: string;
    invitation: string;
  };
} = {
  email: "aryankaushal269@gmail.com",
  links: [
    {
      label: "EMAIL",
      url: "mailto:aryankaushal269@gmail.com",
      displayValue: "aryankaushal269@gmail.com",
      type: "email",
      description: "Direct channel for research discussions, engineering roles, and serious inquiries."
    },
    {
      label: "LINKEDIN",
      url: "https://www.linkedin.com/in/aryan-kaushalll",
      displayValue: "linkedin.com/in/aryan-kaushalll",
      type: "link",
      description: "Professional updates, academic connections, and network presence."
    },
    {
      label: "GITHUB",
      url: "https://github.com/Igris-Aryan",
      displayValue: "github.com/Igris-Aryan",
      type: "link",
      description: "Source code repositories, experimental prototypes, and software architectures."
    }
  ],
  closingStatement: {
    headline: ["LET'S", "BUILD", "SOMETHING", "INTERESTING."],
    subtext: "Have an idea? Let's talk.",
    invitation: "Currently welcoming opportunities in systems engineering, AI research, cybersecurity analysis, and innovative software development."
  }
};
