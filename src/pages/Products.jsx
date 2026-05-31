import { Server, Database, Lock, Cpu } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Products() {
  const products = [
    {
      icon: Server,
      name: "MindCore ERP",
      desc: "A comprehensive Enterprise Resource Planning system designed to streamline operations across HR, Finance, and Supply Chain.",
      features: ["Real-time Analytics", "Automated Workflows", "Cloud-Native", "Modular Architecture"]
    },
    {
      icon: Database,
      name: "DataLake Pro",
      desc: "Advanced data warehousing and analytics platform to consolidate your data silos and drive actionable business intelligence.",
      features: ["Petabyte Scale", "Machine Learning Ready", "Secure Data Governance", "Visual Dashboards"]
    },
    {
      icon: Lock,
      name: "SecureGuard Access",
      desc: "Identity and Access Management (IAM) solution providing Zero Trust security for modern distributed enterprises.",
      features: ["Multi-Factor Authentication", "Single Sign-On (SSO)", "Role-Based Access Control", "Audit Logging"]
    },
    {
      icon: Cpu,
      name: "AutomateAI",
      desc: "Robotic Process Automation (RPA) tool powered by AI to eliminate repetitive manual tasks and reduce operational costs.",
      features: ["No-Code Builder", "Cognitive Document Processing", "24/7 Unattended Bots", "ERP Integration"]
    }
  ];

  return (
    <div className="w-full">
      <section className="bg-[var(--color-primary)] text-white py-20 md:py-32">
        <div className="container-default text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-white">Our Products</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Proprietary enterprise software solutions built to accelerate your digital capabilities.
          </p>
        </div>
      </section>

      <section className="section-padding bg-[var(--color-bg-alt)]">
        <div className="container-default">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {products.map((prod, idx) => (
              <div key={idx} className="bg-white p-8 md:p-10 rounded-lg border border-gray-100 card-hover flex flex-col h-full">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 rounded bg-blue-50 flex items-center justify-center">
                    <prod.icon className="text-[var(--color-secondary)]" size={32} />
                  </div>
                  <h3 className="text-2xl font-bold">{prod.name}</h3>
                </div>
                <p className="text-gray-600 mb-8 leading-relaxed text-lg">
                  {prod.desc}
                </p>
                <div className="mb-8 flex-grow">
                  <h4 className="font-semibold text-gray-900 mb-4">Key Features:</h4>
                  <ul className="space-y-3">
                    {prod.features.map((feat, fidx) => (
                      <li key={fidx} className="flex items-center gap-2 text-gray-600">
                        <div className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)]"></div>
                        {feat}
                      </li>
                    ))}
                  </ul>
                </div>
                <Link to="/contact" className="inline-flex items-center justify-center px-6 py-3 border-2 border-[var(--color-secondary)] text-[var(--color-secondary)] font-semibold rounded hover:bg-[var(--color-secondary)] hover:text-white transition-colors duration-300">
                  Request Demo
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
