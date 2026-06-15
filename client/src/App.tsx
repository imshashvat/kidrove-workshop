import { Toaster } from 'react-hot-toast';
import Navbar       from './components/Navbar';
import HeroSection  from './components/HeroSection';
import WorkshopDetails from './components/WorkshopDetails';
import WhyKidrove   from './components/WhyKidrove';
import LearningOutcomes from './components/LearningOutcomes';
import GiftCard     from './components/GiftCard';
import FAQ          from './components/FAQ';
import StayUpdated  from './components/StayUpdated';
import RegistrationForm from './components/RegistrationForm';
import Footer       from './components/Footer';
import './index.css';

export default function App() {
  return (
    <>
      <Toaster
        position="top-center"
        toastOptions={{
          duration: 4000,
          style: {
            fontFamily: "'Poppins', 'Inter', sans-serif",
            borderRadius: '12px',
            fontWeight: 600,
            fontSize: '14px',
          },
        }}
      />

      <Navbar />

      <main>
        {/* 1. Hero + category pill row */}
        <HeroSection />

        {/* 2. Workshop at a Glance */}
        <WorkshopDetails />

        {/* 3. Why Families Love Us (Kidrove-style feature cards) */}
        <WhyKidrove />

        {/* 4. What Your Child Will Learn */}
        <LearningOutcomes />

        {/* 5. Gift Card (Kidrove feature) */}
        <GiftCard />

        {/* 6. FAQ accordion */}
        <FAQ />

        {/* 7. Stay Updated bar */}
        <StayUpdated />

        {/* 8. Enroll / Registration form */}
        <RegistrationForm />
      </main>

      <Footer />
    </>
  );
}
