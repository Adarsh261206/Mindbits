import { ShieldAlert, Landmark, HeartPulse, ShoppingCart, GraduationCap, Building2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Industries() {
  const industries = [
    { name: "Insurance", icon: ShieldAlert, desc: "Modernizing claims processing, risk assessment, and customer portals with secure, compliant digital solutions designed for the modern insurance landscape." },
    { name: "Financial Services", icon: Landmark, desc: "Building robust FinTech applications, secure payment gateways, and data-driven wealth management platforms that ensure regulatory compliance." },
    { name: "Healthcare", icon: HeartPulse, desc: "Developing HIPAA-compliant telemedicine apps, Electronic Health Records (EHR) integrations, and patient management systems." },
    { name: "Retail & E-commerce", icon: ShoppingCart, desc: "Creating immersive omnichannel shopping experiences, inventory management systems, and personalized AI-driven recommendation engines." },
    { name: "Education", icon: GraduationCap, desc: "Empowering EdTech with scalable learning management systems (LMS), interactive virtual classrooms, and student performance analytics." },
    { name: "SMBs & Startups", icon: Building2, desc: "Providing agile, cost-effective technology infrastructure and Minimum Viable Products (MVPs) to accelerate growth and market entry." },
  ];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="bg-[var(--color-primary)] text-white py-20 md:py-32">
        <div className="container-default text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-white">Industries We Serve</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Tailored technology solutions that address the unique challenges and compliance requirements of your sector.
          </p>
        </div>
      </section>

      {/* Industries Grid */}
      <section className="section-padding bg-[var(--color-bg-alt)]">
        <div className="container-default">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {industries.map((ind, idx) => (
              <div key={idx} className="bg-white p-10 rounded-lg border border-gray-100 card-hover">
                <ind.icon className="text-[var(--color-secondary)] mb-6" size={48} strokeWidth={1.5} />
                <h3 className="text-2xl font-bold mb-4">{ind.name}</h3>
                <p className="text-gray-600 leading-relaxed mb-6">
                  {ind.desc}
                </p>
                <Link to="/contact" className="text-[var(--color-secondary)] font-semibold hover:text-[#0052a3] hover:underline transition-all">
                  Learn More
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
