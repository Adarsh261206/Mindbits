import { Target, Lightbulb, Users, Shield, Rocket, CheckCircle2 } from 'lucide-react';

export default function About() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="bg-[var(--color-primary)] text-white py-20 md:py-32">
        <div className="container-default text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-white">Who We Are</h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            We are a team of passionate technologists dedicated to building the future of digital solutions.
          </p>
        </div>
      </section>

      {/* Company Story */}
      <section className="section-padding bg-white">
        <div className="container-default">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="lg:w-1/2">
              <img 
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop" 
                alt="Mindbits Team" 
                className="rounded-lg shadow-xl"
              />
            </div>
            <div className="lg:w-1/2">
              <span className="text-[var(--color-accent)] font-bold tracking-wider uppercase text-sm mb-3 block">About MINDBITS</span>
              <h2 className="text-3xl md:text-4xl mb-6">Empowering Your Digital Journey</h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                MINDBITS TECHNOLOGIES (PTY) LTD is a premier IT solutions provider specializing in enterprise-grade software development, AI integration, and digital transformation consulting. 
              </p>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Since our inception, we have been committed to delivering high-quality, scalable solutions that solve complex business challenges. Our global team of experts brings decades of combined experience across various industries, ensuring that we understand not just the technology, but the business context in which it operates.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {['Innovation-Driven', 'Client-Centric Approach', 'Global Talent', 'Agile Methodologies'].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-gray-700 font-medium">
                    <CheckCircle2 className="text-[var(--color-secondary)]" size={20} />
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="section-padding bg-[var(--color-bg-alt)]">
        <div className="container-default">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-10 md:p-12 rounded-lg border-t-4 border-[var(--color-secondary)] shadow-sm">
              <Lightbulb className="text-[var(--color-secondary)] w-12 h-12 mb-6" />
              <h2 className="text-3xl mb-4">Our Vision</h2>
              <p className="text-gray-600 text-lg leading-relaxed">
                To become a trusted technology partner that helps businesses transform, automate, and grow through smart digital, AI, and data-driven solutions.
              </p>
            </div>

            <div className="bg-white p-10 md:p-12 rounded-lg border-t-4 border-[var(--color-accent)] shadow-sm">
              <Target className="text-[var(--color-accent)] w-12 h-12 mb-6" />
              <h2 className="text-3xl mb-4">Our Mission</h2>
              <p className="text-gray-600 text-lg leading-relaxed">
                To deliver high-quality, cost-effective, and scalable IT solutions that solve real business problems and create measurable value for our clients.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-white">
        <div className="container-default">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[var(--color-accent)] font-bold tracking-wider uppercase text-sm mb-3 block">Our Principles</span>
            <h2 className="text-3xl md:text-4xl">Our Core Values</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Users, title: "Client Centricity", desc: "Your success is our success. We put our clients at the heart of everything we do, building long-term partnerships." },
              { icon: Shield, title: "Integrity & Trust", desc: "We operate with the highest standards of transparency, security, and ethical behavior in all our engagements." },
              { icon: Rocket, title: "Continuous Innovation", desc: "We constantly explore emerging technologies to build better, more efficient solutions for tomorrow's challenges." }
            ].map((value, idx) => (
              <div key={idx} className="bg-[var(--color-bg-alt)] p-8 rounded-lg text-center border border-gray-100 hover:border-[var(--color-secondary)] transition-colors duration-300">
                <div className="w-16 h-16 mx-auto bg-white rounded-full flex items-center justify-center mb-6 shadow-sm">
                  <value.icon className="text-[var(--color-secondary)]" size={32} />
                </div>
                <h3 className="text-xl font-bold mb-4">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
