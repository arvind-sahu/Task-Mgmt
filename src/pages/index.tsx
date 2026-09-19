import { MarketingLayout } from "~/components/marketing/MarketingLayout";
import { HomeTimeThemeProvider } from "~/contexts/homeTimeTheme";
import { pricingFaqs } from "~/components/marketing/data";
import {
  CaseStudies,
  FeatureGrid,
  FaqSection,
  HomeHero,
  InteractiveDemo,
  LeadCaptureForms,
  MarketingCta,
  PricingSection,
  SectionDivider,
  SocialProof,
  SolutionsSection,
  TeamSection,
  TrustSecuritySection,
} from "~/components/marketing/MarketingSections";

export default function Home() {
  return (
    <HomeTimeThemeProvider>
      <MarketingLayout
        enableTimeTheme
        canonicalPath="/"
        faqs={pricingFaqs}
        title="Tasker · Fast AI Project Management and Jira Alternative"
        description="Tasker is a fast, AI-powered Jira-style project management platform with sprint planning, workflows, collaboration, analytics, and end-to-end delivery services."
      >
        <HomeHero timeThemed />
      <FeatureGrid />
      <SectionDivider />
      <InteractiveDemo />
      <SectionDivider />
      <SocialProof />
      <SectionDivider />
      <TrustSecuritySection />
      <SectionDivider />
      <PricingSection />
      <SectionDivider />
      <FaqSection />
      <SectionDivider />
      <SolutionsSection />
      <SectionDivider />
      <CaseStudies />
      <SectionDivider />
      <TeamSection />
      <SectionDivider />
      <LeadCaptureForms />
      <MarketingCta />
      </MarketingLayout>
    </HomeTimeThemeProvider>
  );
}
