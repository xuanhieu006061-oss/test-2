import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroPoster } from './components/HeroPoster';
import { OpenLetterAndImpact } from './components/OpenLetterAndImpact';
import { CampaignTimeline } from './components/CampaignTimeline';
import { SponsorshipTiers } from './components/SponsorshipTiers';
import { BudgetTransparency } from './components/BudgetTransparency';
import { SponsorshipRegistration } from './components/SponsorshipRegistration';
import { PosterPreviewModal } from './components/PosterPreviewModal';
import { Footer } from './components/Footer';
import { SponsorshipTier } from './data/sponsorshipData';

export default function App() {
  const [selectedTierId, setSelectedTierId] = useState<string>('kim-cuong');
  const [posterModalOpen, setPosterModalOpen] = useState<boolean>(false);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectTier = (tier: SponsorshipTier) => {
    setSelectedTierId(tier.id);
    scrollToSection('lien-he');
  };

  return (
    <div className="min-h-screen bg-[#FAF4E6] text-[#2B1B17]">
      <Navbar onSelectRegister={() => scrollToSection('lien-he')} />

      <main>
        <HeroPoster
          onOpenPosterModal={() => setPosterModalOpen(true)}
          onExploreTiers={() => scrollToSection('goi-tai-tro')}
        />
        <OpenLetterAndImpact />
        <CampaignTimeline />
        <SponsorshipTiers
          selectedTierId={selectedTierId}
          onSelectTier={handleSelectTier}
        />
        <BudgetTransparency />
        <SponsorshipRegistration
          selectedTierId={selectedTierId}
          onTierChange={setSelectedTierId}
        />
      </main>

      <Footer onOpenPosterModal={() => setPosterModalOpen(true)} />

      <PosterPreviewModal
        open={posterModalOpen}
        onClose={() => setPosterModalOpen(false)}
      />
    </div>
  );
}
