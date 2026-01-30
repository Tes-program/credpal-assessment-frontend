import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import RequestForm from '@/components/RequestForm';
import Features from '@/components/Features';
import Integrations from '@/components/Integrations';
import Testimonial from '@/components/Testimonal';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <RequestForm />
      <Features />
      <Integrations />
      <Testimonial />
      <Footer />
    </main>
  );
}