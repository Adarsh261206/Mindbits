import { Code, Smartphone, BrainCircuit, BarChart3, Wrench, ShieldCheck, Cloud, RefreshCw, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Services() {
  const services = [
    { id: 1, icon: Code, title: "Web Application Development", desc: "Custom web applications built with modern frameworks (React, Angular, Node.js) to ensure scalability, performance, and an exceptional user experience." },
    { id: 2, icon: Smartphone, title: "Mobile Application Development", desc: "Native and cross-platform mobile apps for iOS and Android, designed to engage users, enhance accessibility, and drive business growth." },
    { id: 3, icon: BrainCircuit, title: "AI & Automation Solutions", desc: "Leverage artificial intelligence to automate repetitive tasks, enhance decision-making processes, and unlock entirely new business capabilities." },
    { id: 4, icon: BarChart3, title: "Data Analytics & BI", desc: "Transform raw data into actionable insights with our comprehensive business intelligence solutions, enabling data-driven strategic decisions." },
    { id: 5, icon: Wrench, title: "Application Support & Maintenance", desc: "Ongoing technical support, performance tuning, and updates to keep your critical systems running smoothly and securely 24/7." },
    { id: 6, icon: ShieldCheck, title: "Software Testing & QA", desc: "Rigorous quality assurance, including automated and manual testing, to ensure your software is bug-free, secure, and performs optimally." },
    { id: 7, icon: Cloud, title: "Cloud & DevOps Services", desc: "Seamless cloud migration, infrastructure management, and continuous integration/deployment (CI/CD) pipelines to accelerate delivery." },
    { id: 8, icon: RefreshCw, title: "Digital Transformation Consulting", desc: "Strategic guidance to help you navigate the digital landscape, modernize legacy systems, and implement agile methodologies." },
  ];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="bg-[var(--color-primary)] text-white py-20 md:py-32">
        <div className="container-default text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-white">Our Services</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            End-to-end technology solutions designed to propel your enterprise forward in the digital age.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding bg-[var(--color-bg-alt)]">
        <div className="container-default">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <div key={service.id} className="bg-white p-8 rounded-lg border border-gray-100 flex flex-col h-full card-hover group">
                <div className="w-14 h-14 rounded bg-blue-50 flex items-center justify-center mb-6 group-hover:bg-[var(--color-secondary)] transition-colors duration-300">
                  <service.icon className="text-[var(--color-secondary)] group-hover:text-white transition-colors duration-300" size={28} />
                </div>
                <h3 className="text-xl font-bold mb-4">{service.title}</h3>
                <p className="text-gray-600 flex-grow mb-6 leading-relaxed">{service.desc}</p>
                <Link to="/contact" className="mt-auto text-[var(--color-secondary)] font-semibold flex items-center hover:text-[#0052a3] transition-colors">
                  Request Service <ArrowRight size={16} className="ml-2" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
