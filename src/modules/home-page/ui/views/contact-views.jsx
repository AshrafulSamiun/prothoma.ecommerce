"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { 
    Mail, 
    Phone, 
    MapPin, 
    Clock, 
    Send,
    Facebook,
    Twitter,
    Instagram,
    Linkedin,
    CheckCircle
} from "lucide-react";

const contactInfo = [
    {
        icon: MapPin,
        title: "Visit Our Store",
        description: "123 Fashion Street, New York, NY 10001",
        details: "Mon-Sat: 9AM - 8PM",
    },
    {
        icon: Phone,
        title: "Call Us",
        description: "+1 (555) 123-4567",
        details: "24/7 Available",
    },
    {
        icon: Mail,
        title: "Email Us",
        description: "support@cloudstate.com",
        details: "We'll reply within 24 hours",
    },
    {
        icon: Clock,
        title: "Working Hours",
        description: "Monday - Saturday",
        details: "9:00 AM - 8:00 PM",
    },
];

const socialLinks = [
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Linkedin, href: "#", label: "LinkedIn" },
];

const faqs = [
    {
        question: "How can I track my order?",
        answer: "You can track your order by logging into your account and visiting the 'My Orders' section. You'll find real-time updates on your order status and tracking information.",
    },
    {
        question: "What is your return policy?",
        answer: "We offer a 30-day return policy for all unused items in original packaging. Simply initiate a return through your account or contact our support team.",
    },
    {
        question: "How do I contact customer support?",
        answer: "You can reach us via phone, email, or through this contact form. Our team is available 24/7 to assist you with any questions or concerns.",
    },
    {
        question: "Do you offer international shipping?",
        answer: "Yes! We ship to over 100 countries worldwide. Shipping costs and delivery times vary depending on the destination. Free shipping is available on orders over $100.",
    },
];

export const ContactViews = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
    });
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Form submitted:", formData);
        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 3000);
        setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
    };

    return (
        <div className="min-h-screen bg-white">
            {/* Hero Section */}
            <div className="relative bg-gradient-to-r from-stone-900 via-stone-800 to-stone-900 text-white overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute inset-0 bg-[url('/pattern.png')] bg-repeat"></div>
                </div>
                <div className="container mx-auto px-4 lg:px-8 py-16 lg:py-24 relative z-10">
                    <div className="max-w-3xl mx-auto text-center">
                        <span className="inline-block px-4 py-1.5 bg-orange-500 text-white text-sm font-medium rounded-full mb-4">
                            Get In Touch
                        </span>
                        <h1 className="text-4xl lg:text-5xl font-bold mb-4">
                            We&apos;d Love to Hear From You
                        </h1>
                        <p className="text-lg text-white/70">
                            Have questions or feedback? We&apos;re here to help. Reach out and our team will respond as soon as possible.
                        </p>
                    </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white to-transparent"></div>
            </div>

            {/* Contact Info Cards */}
            <div className="py-12 lg:py-16 -mt-8 relative z-20">
                <div className="container mx-auto px-4 lg:px-8">
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {contactInfo.map((info, index) => (
                            <div 
                                key={index}
                                className="bg-white rounded-2xl p-6 shadow-xl border border-stone-100 hover:shadow-2xl hover:border-orange-200 transition-all duration-300"
                            >
                                <div className="w-14 h-14 bg-orange-100 rounded-xl flex items-center justify-center mb-4">
                                    <info.icon className="w-7 h-7 text-orange-500" />
                                </div>
                                <h3 className="text-lg font-bold text-stone-900 mb-2">
                                    {info.title}
                                </h3>
                                <p className="text-stone-600 font-medium mb-1">
                                    {info.description}
                                </p>
                                <p className="text-stone-500 text-sm">
                                    {info.details}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Contact Form & Map Section */}
            <div className="py-16 lg:py-20">
                <div className="container mx-auto px-4 lg:px-8">
                    <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
                        {/* Contact Form */}
                        <div className="bg-stone-50 rounded-2xl p-8 lg:p-10">
                            <h2 className="text-2xl lg:text-3xl font-bold text-stone-900 mb-2">
                                Send Us a Message
                            </h2>
                            <p className="text-stone-600 mb-8">
                                Fill out the form below and we&apos;ll get back to you within 24 hours.
                            </p>

                            {submitted && (
                                <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-lg mb-6 flex items-center gap-2">
                                    <CheckCircle className="w-5 h-5" />
                                    <span>Message sent successfully! We&apos;ll be in touch soon.</span>
                                </div>
                            )}

                            <form onSubmit={handleSubmit} className="space-y-5">
                                <div className="grid sm:grid-cols-2 gap-5">
                                    <div>
                                        <label className="block text-sm font-medium text-stone-700 mb-2">
                                            Your Name *
                                        </label>
                                        <input
                                            type="text"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            required
                                            className="w-full px-4 py-3 rounded-lg border border-stone-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all"
                                            placeholder="John Doe"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-stone-700 mb-2">
                                            Email Address *
                                        </label>
                                        <input
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                            className="w-full px-4 py-3 rounded-lg border border-stone-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all"
                                            placeholder="john@example.com"
                                        />
                                    </div>
                                </div>
                                <div className="grid sm:grid-cols-2 gap-5">
                                    <div>
                                        <label className="block text-sm font-medium text-stone-700 mb-2">
                                            Phone Number
                                        </label>
                                        <input
                                            type="tel"
                                            name="phone"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            className="w-full px-4 py-3 rounded-lg border border-stone-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all"
                                            placeholder="+1 (555) 000-0000"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-stone-700 mb-2">
                                            Subject *
                                        </label>
                                        <select
                                            name="subject"
                                            value={formData.subject}
                                            onChange={handleChange}
                                            required
                                            className="w-full px-4 py-3 rounded-lg border border-stone-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all"
                                        >
                                            <option value="">Select a subject</option>
                                            <option value="general">General Inquiry</option>
                                            <option value="order">Order Related</option>
                                            <option value="support">Technical Support</option>
                                            <option value="feedback">Feedback</option>
                                            <option value="partnership">Partnership</option>
                                        </select>
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-stone-700 mb-2">
                                        Your Message *
                                    </label>
                                    <textarea
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        required
                                        rows={5}
                                        className="w-full px-4 py-3 rounded-lg border border-stone-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all resize-none"
                                        placeholder="Tell us how we can help you..."
                                    ></textarea>
                                </div>
                                <button
                                    type="submit"
                                    className="w-full inline-flex items-center justify-center gap-2 px-8 py-4 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-lg transition-all duration-300 hover:shadow-lg"
                                >
                                    <Send className="w-5 h-5" />
                                    Send Message
                                </button>
                            </form>
                        </div>

                        {/* Map Section */}
                        <div className="space-y-8">
                            <div className="relative h-[300px] lg:h-[400px] rounded-2xl overflow-hidden shadow-xl">
                                <iframe
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.1422937950147!2d-73.98513108459391!3d40.74881737932813!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259a9b3117469%3A0xd134e199a405a163!2sEmpire%20State%20Building!5e0!3m2!1sen!2sus!4v1620000000000!5m2!1sen!2sus"
                                    width="100%"
                                    height="100%"
                                    style={{ border: 0 }}
                                    allowFullScreen=""
                                    loading="lazy"
                                    className="absolute inset-0"
                                ></iframe>
                            </div>

                            {/* Social Links */}
                            <div className="bg-stone-900 rounded-2xl p-8 text-center">
                                <h3 className="text-xl font-bold text-white mb-4">
                                    Follow Us on Social Media
                                </h3>
                                <p className="text-white/60 mb-6">
                                    Stay connected for the latest updates, promotions, and news.
                                </p>
                                <div className="flex justify-center gap-4">
                                    {socialLinks.map((social, index) => (
                                        <a
                                            key={index}
                                            href={social.href}
                                            aria-label={social.label}
                                            className="w-12 h-12 bg-stone-800 hover:bg-orange-500 rounded-full flex items-center justify-center transition-all duration-300"
                                        >
                                            <social.icon className="w-5 h-5 text-white" />
                                        </a>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* FAQ Section */}
            <div className="py-16 lg:py-20 bg-stone-50">
                <div className="container mx-auto px-4 lg:px-8">
                    <div className="text-center mb-12">
                        <span className="text-orange-500 font-semibold text-sm uppercase tracking-wider mb-3 block">
                            Need Help?
                        </span>
                        <h2 className="text-3xl lg:text-4xl font-bold text-stone-900 mb-4">
                            Frequently Asked Questions
                        </h2>
                        <p className="text-stone-600 text-lg max-w-2xl mx-auto">
                            Quick answers to common questions. Can&apos;t find what you&apos;re looking for? Contact us directly.
                        </p>
                    </div>
                    <div className="max-w-3xl mx-auto space-y-4">
                        {faqs.map((faq, index) => (
                            <details 
                                key={index}
                                className="group bg-white rounded-xl overflow-hidden"
                            >
                                <summary className="flex items-center justify-between p-6 cursor-pointer list-none hover:bg-stone-50 transition-colors">
                                    <span className="text-lg font-semibold text-stone-900">
                                        {faq.question}
                                    </span>
                                    <span className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center ml-4 group-open:rotate-180 transition-transform">
                                        <svg className="w-4 h-4 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                        </svg>
                                    </span>
                                </summary>
                                <div className="px-6 pb-6 text-stone-600">
                                    {faq.answer}
                                </div>
                            </details>
                        ))}
                    </div>
                    <div className="text-center mt-10">
                        <p className="text-stone-600 mb-4">
                            Still have questions?
                        </p>
                        <Link 
                            href="/faq" 
                            className="inline-flex items-center gap-2 text-orange-500 font-semibold hover:text-orange-600 transition-colors"
                        >
                            View All FAQs
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};