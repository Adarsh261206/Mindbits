import HeroSlider from '../components/HeroSlider';
//import ClientLogos from '../components/ClientLogos';
//import StatsSection from '../components/StatsSection';
import Button from '../components/Button';
import { Monitor, Smartphone, BrainCircuit, BarChart3, ArrowRight, ShieldAlert, Landmark, HeartPulse, ShoppingCart, Server, Database, Cpu } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
  const services = [
    { icon: Monitor, title: "Web Development", desc: "Modern, responsive, and high-performance web applications built for scale." },
    { icon: Smartphone, title: "Mobile Apps", desc: "Native and cross-platform mobile experiences for iOS and Android." },
    { icon: BrainCircuit, title: "AI & Automation", desc: "Intelligent systems that streamline your operations and drive efficiency." },
    { icon: BarChart3, title: "Data Analytics", desc: "Actionable insights from your business data to empower decision-making." }
  ];

  const products = [
    { icon: Server, name: "MindCore ERP", desc: "Comprehensive Enterprise Resource Planning system for seamless operations." },
    { icon: Database, name: "DataLake Pro", desc: "Advanced data warehousing and analytics platform for business intelligence." },
    { icon: Cpu, name: "AutomateAI", desc: "AI-powered RPA tool to eliminate repetitive manual tasks and costs." }
  ];

  const industries = [
    { name: "Insurance", icon: ShieldAlert, desc: "Modernizing claims and risk assessment with secure digital solutions." },
    { name: "Finance", icon: Landmark, desc: "Building robust FinTech applications and secure management platforms." },
    { name: "Healthcare", icon: HeartPulse, desc: "Developing compliant telemedicine and patient management systems." },
    { name: "Retail", icon: ShoppingCart, desc: "Creating immersive e-commerce and AI-driven recommendation engines." }
  ];

  const blogs = [
    { title: "The Future of AI in Enterprise Software", date: "Oct 12, 2026", img: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=600&auto=format&fit=crop" },
    { title: "Migrating Legacy Systems to the Cloud", date: "Sep 28, 2026", img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=600&auto=format&fit=crop" },
    { title: "Cybersecurity Best Practices for 2027", date: "Sep 15, 2026", img: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=600&auto=format&fit=crop" },
    { title: "Why Data Analytics is Crucial for Growth", date: "Aug 30, 2026", img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=600&auto=format&fit=crop" }
  ];

  return (
    <div className="w-full">
      <HeroSlider />
      
      {/* <ClientLogos /> */}

      {/* Services Section */}
      <section className="section-padding bg-[var(--color-bg-alt)]">
        <div className="container-default">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[var(--color-accent)] font-bold tracking-wider uppercase text-sm mb-3 block">Our Services</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl mb-6">Transforming Businesses with Innovation & Excellence</h2>
            <p className="text-gray-600 text-lg">We deliver comprehensive IT solutions tailored to meet the complex challenges of modern enterprises.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {services.map((service, idx) => (
              <div key={idx} className="bg-white p-8 rounded-lg border border-gray-100 card-hover group">
                <div className="w-12 h-12 bg-blue-50 text-[var(--color-secondary)] rounded-lg flex items-center justify-center mb-6 group-hover:bg-[var(--color-secondary)] group-hover:text-white transition-colors duration-300">
                  <service.icon size={24} />
                </div>
                <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                <p className="text-gray-600 mb-6 line-clamp-3">{service.desc}</p>
                <Link to="/services" className="text-[var(--color-secondary)] font-semibold inline-flex items-center hover:text-[#0052a3] transition-colors">
                  Learn More <ArrowRight size={16} className="ml-1" />
                </Link>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Button variant="secondary" to="/services">View All Services</Button>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="section-padding bg-white">
        <div className="container-default">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div className="max-w-2xl">
              <span className="text-[var(--color-accent)] font-bold tracking-wider uppercase text-sm mb-3 block">Our Products</span>
              <h2 className="text-3xl md:text-4xl">Proprietary Software Solutions</h2>
            </div>
            <div className="mt-4 md:mt-0">
              <Button variant="secondary" to="/products">Explore All Products</Button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {products.map((prod, idx) => (
              <div key={idx} className="bg-[var(--color-bg-alt)] p-8 rounded-lg border border-gray-100 card-hover group">
                <div className="w-14 h-14 bg-white rounded-lg flex items-center justify-center mb-6 shadow-sm group-hover:bg-[var(--color-secondary)] group-hover:text-white transition-all duration-300">
                  <prod.icon size={28} />
                </div>
                <h3 className="text-xl font-bold mb-3">{prod.name}</h3>
                <p className="text-gray-600 mb-6">{prod.desc}</p>
                <Link to="/products" className="text-[var(--color-secondary)] font-semibold inline-flex items-center hover:underline">
                  View Details <ArrowRight size={16} className="ml-1" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Partner With Us / Stats */}
      <section className="section-padding bg-white">
        <div className="container-default">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="lg:w-1/2">
              <span className="text-[var(--color-accent)] font-bold tracking-wider uppercase text-sm mb-3 block">Why Partner With Us</span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl mb-6">Reasons to Partner with Our Expertise</h2>
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                MINDBITS is recognized globally for its deep technical expertise and commitment to client success. We don't just build software; we build partnerships that drive digital transformation and create sustainable business value.
              </p>
              <ul className="space-y-4 mb-8">
                {['Proven methodology and agile delivery', 'Global talent pool of top-tier engineers', 'Commitment to security and compliance', 'Scalable solutions that grow with you'].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-gray-700">
                    <div className="mt-1 w-5 h-5 rounded-full bg-[var(--color-secondary)]/10 text-[var(--color-secondary)] flex items-center justify-center shrink-0">✓</div>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Button variant="primary" to="/about">More About Us</Button>
            </div>
            {/*<div className="lg:w-1/2 w-full">
              <div className="grid grid-cols-2 gap-6">
                {[
                  { number: "15+", label: "Industries Served" },
                  { number: "95%", label: "Client Retention" },
                  { number: "24/7", label: "Support Available" },
                  { number: "500+", label: "Projects Delivered" }
                ].map((stat, idx) => (
                  <div key={idx} className="bg-[var(--color-bg-alt)] p-8 rounded-lg text-center border border-gray-100">
                    <div className="text-4xl font-heading font-bold text-[var(--color-secondary)] mb-2">{stat.number}</div>
                    <div className="text-sm font-semibold text-gray-600">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>*/}
          </div>
        </div>
      </section>

      {/* <StatsSection /> */}

      {/* Industries Section */}
      <section className="section-padding bg-white">
        <div className="container-default">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[var(--color-accent)] font-bold tracking-wider uppercase text-sm mb-3 block">Industries We Serve</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl mb-6">Expertise Across Diverse Sectors</h2>
            <p className="text-gray-600 text-lg">We provide specialized technology solutions tailored to the unique demands of your industry.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {industries.map((ind, idx) => (
              <div key={idx} className="bg-[var(--color-bg-alt)] p-8 rounded-lg text-center border border-gray-100 hover:border-[var(--color-secondary)] transition-all group">
                <div className="w-16 h-16 mx-auto bg-white rounded-full flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform">
                  <ind.icon className="text-[var(--color-secondary)]" size={32} />
                </div>
                <h3 className="text-xl font-bold mb-3">{ind.name}</h3>
                <p className="text-gray-600 text-sm">{ind.desc}</p>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Button variant="secondary" to="/industries">View All Industries</Button>
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section className="section-padding bg-[var(--color-bg-alt)]">
        <div className="container-default">
          <div className="flex justify-between items-end mb-12">
            <div>
              <span className="text-[var(--color-accent)] font-bold tracking-wider uppercase text-sm mb-3 block">Our Blog</span>
              <h2 className="text-3xl md:text-4xl">Read Our Latest Insights</h2>
            </div>
            <div className="hidden md:block">
              <Button variant="secondary" to="/blog">View All Blogs</Button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {blogs.map((blog, idx) => (
              <div key={idx} className="bg-white rounded-lg overflow-hidden border border-gray-100 card-hover group flex flex-col">
                <div className="h-48 overflow-hidden">
                  <img src={blog.img} alt={blog.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <span className="text-xs text-gray-500 mb-2">{blog.date}</span>
                  <h3 className="text-lg font-bold mb-4 line-clamp-2 hover:text-[var(--color-secondary)] transition-colors">
                    <Link to="/blog">{blog.title}</Link>
                  </h3>
                  <div className="mt-auto">
                    <Link to="/blog" className="text-[var(--color-secondary)] font-semibold text-sm inline-flex items-center hover:text-[#0052a3]">
                      Read More <ArrowRight size={14} className="ml-1" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-8 text-center md:hidden">
            <Button variant="secondary" to="/blog">View All Blogs</Button>
          </div>
        </div>
      </section>
    </div>
  );
}
