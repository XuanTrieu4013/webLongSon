import nextDynamic from 'next/dynamic';
import { HeroSection } from '@/components/home/HeroSection';
import { AboutSection } from '@/components/home/AboutSection';
import { ServicesSection } from '@/components/home/ServicesSection';
import { AISolutionsSection } from '@/components/home/AISolutionsSection';
import { AIInnovationLab } from '@/components/home/AIInnovationLab';
import { ProcessSection } from '@/components/home/ProcessSection';
import { ProjectsSection } from '@/components/home/ProjectsSection';
import { PartnersSection } from '@/components/home/PartnersSection';
import { NewsSection } from '@/components/home/NewsSection';

const ContactSection = nextDynamic(() =>
  import('@/components/home/ContactSection').then((mod) => mod.ContactSection)
);

export const dynamic = 'force-static';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <div className="content-auto">
        <AISolutionsSection />
      </div>
      <div className="content-auto">
        <AIInnovationLab />
      </div>
      <div className="content-auto">
        <ProcessSection />
      </div>
      <div className="content-auto">
        <ProjectsSection bgVariant="white" showViewAllButton />
      </div>
      <div className="content-auto">
        <PartnersSection />
      </div>
      <div className="content-auto">
        <NewsSection />
      </div>
      <div className="content-auto">
        <ContactSection />
      </div>
    </>
  );
}
