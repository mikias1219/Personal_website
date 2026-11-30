import { Hero } from "@/components/Hero";
import {
  WorkSection,
  ExperienceSection,
  SkillsSection,
  CredentialsSection,
  AboutSection,
  ContactSection,
} from "@/components/Sections";

export default function Home() {
  return (
    <>
      <Hero />
      <WorkSection />
      <ExperienceSection />
      <SkillsSection />
      <CredentialsSection />
      <AboutSection />
      <ContactSection />
    </>
  );
}
