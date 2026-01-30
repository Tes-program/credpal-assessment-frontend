import { images } from '../assets/image';
import Image from 'next/image';

const features = [
  { title: 'Escalations', description: 'Automate issue resolution and ensure timely escalations for quick resolution.' },
  { title: 'Deflection', description: 'Reduce support costs and improve customer satisfaction with self-service deflection.' },
  { title: 'Integrations', description: 'Seamlessly integrate Enif with various apps and channels for enhanced automation.' },
  { title: 'Analytics', description: 'Gain valuable insights into customer behavior with advanced analytics.' },
  { title: 'SLA tracking', description: "Track and meet SLAs with Enif's automated tracking and alerting." },
  { title: 'Lead generation', description: 'Generate new leads and upsell existing customers with conversational AI.' },
  { title: 'Sentiment analysis', description: 'Analyze customer feedback to improve customer satisfaction and loyalty.' },
  { title: 'Custom workflows', description: 'Design workflows that meet your specific business needs for optimized efficiency.' },
  { title: 'Product development', description: 'Automate product development tasks for faster time-to-market.' },
];

export default function Features() {
  return (
    <section className="w-full py-20 bg-[#F6F8FC]">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-[48px] font-semibold text-[#131339] mb-4">
            Experiment at Scale
          </h2>
          <p className="text-lg text-[#121212]">
            Unlock new possibilities across all teams.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white border border-[#E9E9E9] rounded-xl p-8 hover:shadow-lg transition"
            >
              <div className="w-12 h-12 bg-[#6366F1] rounded-full flex items-center justify-center mb-4 border-8 border-[#F5F5F5]">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-[#101828] mb-3">
                {feature.title}
              </h3>
              <p className="text-[#475467] leading-7">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
