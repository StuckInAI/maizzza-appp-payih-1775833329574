import Navbar from '@/components/Navbar';
import HeroBanner from '@/components/HeroBanner';
import TopRestaurants from '@/components/TopRestaurants';
import DealsSection from '@/components/DealsSection';
import GreatFood from '@/components/GreatFood';
import DinnerSpots from '@/components/DinnerSpots';
import MaizSpotlight from '@/components/MaizSpotlight';
import BrunchSpots from '@/components/BrunchSpots';
import RestaurantPlatform from '@/components/RestaurantPlatform';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main>
      <Navbar />
      <HeroBanner />
      <TopRestaurants />
      <DealsSection />
      <GreatFood />
      <DinnerSpots />
      <MaizSpotlight />
      <BrunchSpots />
      <RestaurantPlatform />
      <Footer />
    </main>
  );
}
