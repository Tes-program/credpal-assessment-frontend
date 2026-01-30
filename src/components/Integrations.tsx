import { images } from '@/assets/image';
import Image from 'next/image';

const integrations = [
  { name: 'Zoom', logo: images.zoom },
  { name: 'Dropbox', logo: images.dropbox },
  { name: 'Shopify', logo: images.shopify },
  { name: 'Zendesk', logo: images.zendesk },
  { name: 'Google', logo: images.google },
  { name: 'Slack', logo: images.slack },
  { name: 'Trello', logo: images.trello },
  { name: 'Mailchimp', logo: images.mailchimp },
  { name: 'Salesforce', logo: images.salesforce },
];

export default function Integrations() {
  return (
    <section className="w-full py-20 relative overflow-hidden">
      {/* Background wave */}
      <div className="absolute inset-0 bg-linear-to-b from-white to-[#F0F4FF]" />
      
      <div className="relative z-10 max-w-300 mx-auto px-4">
        {/* Floating logos */}
        <div className="relative h-100 mb-16">
          {integrations.map((integration, index) => (
            <div
              key={integration.name}
              className="absolute bg-white rounded-2xl shadow-lg p-6 hover:scale-110 transition"
              style={{
                left: `${10 + (index % 5) * 20}%`,
                top: `${20 + Math.sin(index) * 30}%`,
              }}
            >
              <Image
                src={integration.logo}
                alt={integration.name}
                width={64}
                height={64}
                className="object-contain"
              />
            </div>
          ))}
        </div>

        {/* Text */}
        <div className="text-center">
          <h2 className="text-[60px] font-extrabold text-[#101010] mb-6">
            Integrate Top Work Tools
          </h2>
          <p className="text-lg text-[#272727] max-w-225 mx-auto leading-8">
            Create smooth workflow across multiple channels to boost productivity and drive collaboration among teams. Enjoy real-time insights on workflow performance and identify bottlenecks.
          </p>
        </div>
      </div>
    </section>
  );
}