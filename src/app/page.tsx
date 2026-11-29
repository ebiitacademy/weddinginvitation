import { WeddingExperience } from "@/components/wedding-experience";
import { WeddingCountdown } from "@/components/wedding-countdown";
import { WeddingEvents } from "@/components/wedding-events";
import { PhotoGallery } from "@/components/photo-gallery";
import { VenueSection } from "@/components/venue-section";

export default function HomePage() {
  return (
    <WeddingExperience>
      <WeddingCountdown />
      <WeddingEvents />
      <PhotoGallery />
      <VenueSection />
    </WeddingExperience>
  );
}
