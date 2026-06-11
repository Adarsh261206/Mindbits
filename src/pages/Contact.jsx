import { useState } from 'react';
import { Mail } from 'lucide-react';
import Button from '../components/Button';
import emailjs from '@emailjs/browser';

const emailJsConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID,
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
};

const isConfiguredValue = (value) => value && !value.startsWith('YOUR_');
const isEmailJsConfigured = Object.values(emailJsConfig).every(isConfiguredValue);

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '', company: '', email: '', phone: '', service: '', message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!isEmailJsConfigured) {
      setError('Contact form email is not configured yet. Please email us directly at info@mindbitstech.com.');
      return;
    }

    setLoading(true);

    try {
      const result = await emailjs.send(
        emailJsConfig.serviceId,
        emailJsConfig.templateId,
        formData,
        { publicKey: emailJsConfig.publicKey },
      );

      console.log('Email successfully sent!', result.text);
      setSubmitted(true);
      setFormData({ name: '', company: '', email: '', phone: '', service: '', message: '' });
      setTimeout(() => setSubmitted(false), 5000);
    } catch (sendError) {
      console.error('Failed to send email...', sendError);
      setError('Failed to send message. Please email us directly at info@mindbitstech.com.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setError('');
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="bg-[var(--color-primary)] text-white py-20 md:py-32">
        <div className="container-default text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-white">Contact Us</h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Let's discuss how MINDBITS can help accelerate your digital transformation journey.
          </p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-default max-w-6xl">
          <div className="flex flex-col lg:flex-row gap-16">
            {/* Contact Form */}
            <div className="lg:w-1/2">
              <h2 className="text-3xl mb-8">Send Us a Message</h2>

              {submitted && (
                <div className="mb-8 p-4 bg-green-50 border border-green-200 rounded text-green-700 font-medium">
                  Thank you! Your message has been sent successfully. Our team will contact you shortly.
                </div>
              )}

              {error && (
                <div className="mb-8 p-4 bg-red-50 border border-red-200 rounded text-red-700 font-medium">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name *</label>
                    <input required type="text" name="name" value={formData.name} onChange={handleChange} className="w-full bg-gray-50 border border-gray-200 rounded px-4 py-3 text-gray-900 focus:outline-none focus:border-[var(--color-secondary)] focus:ring-1 focus:ring-[var(--color-secondary)] transition-all" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Company Name</label>
                    <input type="text" name="company" value={formData.company} onChange={handleChange} className="w-full bg-gray-50 border border-gray-200 rounded px-4 py-3 text-gray-900 focus:outline-none focus:border-[var(--color-secondary)] focus:ring-1 focus:ring-[var(--color-secondary)] transition-all" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address *</label>
                    <input required type="email" name="email" value={formData.email} onChange={handleChange} className="w-full bg-gray-50 border border-gray-200 rounded px-4 py-3 text-gray-900 focus:outline-none focus:border-[var(--color-secondary)] focus:ring-1 focus:ring-[var(--color-secondary)] transition-all" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Phone Number</label>
                    <input type="tel" name="phone" value={formData.phone} onChange={handleChange} className="w-full bg-gray-50 border border-gray-200 rounded px-4 py-3 text-gray-900 focus:outline-none focus:border-[var(--color-secondary)] focus:ring-1 focus:ring-[var(--color-secondary)] transition-all" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Service Interest *</label>
                  <select required name="service" value={formData.service} onChange={handleChange} className="w-full bg-gray-50 border border-gray-200 rounded px-4 py-3 text-gray-900 focus:outline-none focus:border-[var(--color-secondary)] focus:ring-1 focus:ring-[var(--color-secondary)] transition-all">
                    <option value="" disabled>Select a service</option>
                    <option value="web">Web Development</option>
                    <option value="mobile">Mobile Apps</option>
                    <option value="ai">AI & Automation</option>
                    <option value="data">Data Analytics</option>
                    <option value="consulting">Digital Transformation</option>
                    <option value="other">Other Inquiry</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Message *</label>
                  <textarea required name="message" value={formData.message} onChange={handleChange} rows="5" className="w-full bg-gray-50 border border-gray-200 rounded px-4 py-3 text-gray-900 focus:outline-none focus:border-[var(--color-secondary)] focus:ring-1 focus:ring-[var(--color-secondary)] transition-all resize-none"></textarea>
                </div>

                <Button type="submit" variant="primary" className="w-full md:w-auto" disabled={loading}>
                  {loading ? 'Sending...' : 'Submit Request'}
                </Button>
              </form>
            </div>

            {/* Contact Info */}
            <div className="lg:w-1/2">
              <div className="bg-[var(--color-bg-alt)] p-10 md:p-12 rounded-lg h-full">
                <h3 className="text-2xl font-bold mb-8">Contact Information</h3>

                <div className="space-y-8">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shrink-0 shadow-sm border border-gray-100">
                      <Mail className="text-[var(--color-secondary)]" size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 mb-1">Email</h4>
                      <a href="mailto:info@mindbitstech.com" className="text-gray-600 hover:text-[var(--color-secondary)] transition-colors">info@mindbitstech.com</a>
                    </div>
                  </div>

                  {/*<div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shrink-0 shadow-sm border border-gray-100">
                      <MapPin className="text-[var(--color-secondary)]" size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 mb-1">Corporate Office</h4>
                      <p className="text-gray-600 leading-relaxed">
                        1111,<br />
                        Mumbai
                      </p>
                    </div>
                  </div>*/}
                </div>

                <div className="mt-12 pt-12 border-t border-gray-200">
                  <h4 className="font-bold text-gray-900 mb-4">Business Hours</h4>
                  <p className="text-gray-600">Monday - Friday: 9:00 AM - 6:00 PM</p>
                  <p className="text-gray-600 mt-2">Saturday & Sunday: Closed</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
