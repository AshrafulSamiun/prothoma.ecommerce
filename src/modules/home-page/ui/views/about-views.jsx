"use client";

import Image from "next/image";
import Link from "next/link";
import { 
    Truck, 
    RefreshCw, 
    Shield, 
    Headphones, 
    Award, 
    Users, 
    Heart, 
    Sparkles,
    ArrowRight,
    CheckCircle
} from "lucide-react";

const stats = [
    { label: "Happy Customers", value: "50K+" },
    { label: "Products", value: "10K+" },
    { label: "Orders Delivered", value: "100K+" },
    { label: "Years Experience", value: "10+" },
];

const features = [
    {
        icon: Truck,
        title: "Free Shipping",
        description: "Free shipping on all orders over $50",
    },
    {
        icon: RefreshCw,
        title: "Easy Returns",
        description: "30-day hassle-free return policy",
    },
    {
        icon: Shield,
        title: "Secure Payment",
        description: "100% secure payment methods",
    },
    {
        icon: Headphones,
        title: "24/7 Support",
        description: "Round-the-clock customer support",
    },
];

const teamMembers = [
    {
        name: "Sarah Johnson",
        role: "CEO & Founder",
        image: "/cst.jpg",
    },
    {
        name: "Michael Chen",
        role: "Head of Operations",
        image: "/avater.jpg",
    },
    {
        name: "Emily Davis",
        role: "Creative Director",
        image: "/girl.png",
    },
    {
        name: "James Wilson",
        role: "Marketing Head",
        image: "/fashion-girl.png",
    },
];

const values = [
    {
        icon: Heart,
        title: "Customer First",
        description: "We prioritize our customers' needs and strive to exceed their expectations in every interaction.",
    },
    {
        icon: Award,
        title: "Quality Excellence",
        description: "We are committed to offering only the highest quality products that stand the test of time.",
    },
    {
        icon: Sparkles,
        title: "Innovation",
        description: "We continuously innovate to bring you the latest trends and technologies in the industry.",
    },
    {
        icon: Users,
        title: "Community",
        description: "We build lasting relationships with our community through trust and transparency.",
    },
];

export const AboutViews = () => {
    return (
        <div className="min-h-screen bg-white">
            {/* Hero Section */}
            <div className="relative bg-gradient-to-r from-stone-900 via-stone-800 to-stone-900 text-white overflow-hidden">
                <div className="absolute inset-0 opacity-20">
                    <div className="absolute inset-0 bg-[url('/pattern.png')] bg-repeat"></div>
                </div>
                <div className="container mx-auto px-4 lg:px-8 py-20 lg:py-32 relative z-10">
                    <div className="max-w-3xl mx-auto text-center">
                        <span className="inline-block px-4 py-1.5 bg-orange-500 text-white text-sm font-medium rounded-full mb-6">
                            Welcome to Cloud State
                        </span>
                        <h1 className="text-4xl lg:text-6xl font-bold mb-6 leading-tight">
                            Crafting Excellence in{" "}
                            <span className="text-orange-400">Fashion</span> & Lifestyle
                        </h1>
                        <p className="text-lg lg:text-xl text-white/80 mb-8 leading-relaxed">
                            We believe in the power of thoughtful design and quality craftsmanship. 
                            Our journey began with a simple mission: to bring you the finest selection 
                            of products that elevate your everyday experience.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link 
                                href="/shop" 
                                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-lg transition-all duration-300"
                            >
                                Shop Now
                                <ArrowRight className="w-5 h-5" />
                            </Link>
                            <Link 
                                href="/contact" 
                                className="inline-flex items-center justify-center px-8 py-4 border-2 border-white/30 hover:border-white/60 text-white font-semibold rounded-lg transition-all duration-300"
                            >
                                Contact Us
                            </Link>
                        </div>
                    </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-white to-transparent"></div>
            </div>

            {/* Stats Section */}
            <div className="py-16 bg-stone-50">
                <div className="container mx-auto px-4 lg:px-8">
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                        {stats.map((stat, index) => (
                            <div key={index} className="text-center">
                                <div className="text-4xl lg:text-5xl font-bold text-stone-900 mb-2">
                                    {stat.value}
                                </div>
                                <div className="text-stone-600 font-medium">
                                    {stat.label}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Story Section */}
            <div className="py-20 lg:py-28">
                <div className="container mx-auto px-4 lg:px-8">
                    <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                        <div className="relative">
                            <div className="relative h-[400px] lg:h-[500px] rounded-2xl overflow-hidden shadow-2xl">
                                <Image
                                    src="/fashion-girl.png"
                                    alt="Our Story"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                            <div className="absolute -bottom-8 -right-8 lg:-right-12 bg-orange-500 text-white p-6 lg:p-8 rounded-xl shadow-xl hidden lg:block">
                                <div className="text-4xl lg:text-5xl font-bold">10+</div>
                                <div className="text-sm lg:text-base">Years of Excellence</div>
                            </div>
                        </div>
                        <div>
                            <span className="text-orange-500 font-semibold text-sm uppercase tracking-wider mb-3 block">
                                Our Story
                            </span>
                            <h2 className="text-3xl lg:text-4xl font-bold text-stone-900 mb-6">
                                From Vision to Reality
                            </h2>
                            <p className="text-stone-600 text-lg leading-relaxed mb-6">
                                Founded in 2014, Cloud State began as a small boutique with a big dream: 
                                to make premium fashion accessible to everyone. What started as a local 
                                shop has transformed into a trusted online destination for quality 
                                products across various categories.
                            </p>
                            <p className="text-stone-600 text-lg leading-relaxed mb-8">
                                Today, we serve customers worldwide, offering carefully curated collections 
                                that blend timeless elegance with contemporary trends. Our commitment to 
                                quality, authenticity, and customer satisfaction remains at the heart of 
                                everything we do.
                            </p>
                            <div className="space-y-4">
                                {[
                                    "Premium quality guaranteed",
                                    "Authentic branded products",
                                    "Secure and fast shipping",
                                    "Dedicated customer support"
                                ].map((item, i) => (
                                    <div key={i} className="flex items-center gap-3">
                                        <CheckCircle className="w-5 h-5 text-orange-500 flex-shrink-0" />
                                        <span className="text-stone-700 font-medium">{item}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Features Section */}
            <div className="py-20 lg:py-28 bg-stone-900">
                <div className="container mx-auto px-4 lg:px-8">
                    <div className="text-center mb-16">
                        <span className="text-orange-400 font-semibold text-sm uppercase tracking-wider mb-3 block">
                            Why Choose Us
                        </span>
                        <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
                            We Go Above & Beyond
                        </h2>
                        <p className="text-white/60 text-lg max-w-2xl mx-auto">
                            Experience the difference with our unmatched service and quality guarantees
                        </p>
                    </div>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {features.map((feature, index) => (
                            <div 
                                key={index}
                                className="bg-stone-800/50 p-8 rounded-2xl border border-stone-700 hover:border-orange-500 transition-all duration-300 group"
                            >
                                <div className="w-14 h-14 bg-orange-500/20 rounded-xl flex items-center justify-center mb-6 group-hover:bg-orange-500 transition-colors">
                                    <feature.icon className="w-7 h-7 text-orange-400 group-hover:text-white transition-colors" />
                                </div>
                                <h3 className="text-xl font-bold text-white mb-3">
                                    {feature.title}
                                </h3>
                                <p className="text-white/60 leading-relaxed">
                                    {feature.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Values Section */}
            <div className="py-20 lg:py-28">
                <div className="container mx-auto px-4 lg:px-8">
                    <div className="text-center mb-16">
                        <span className="text-orange-500 font-semibold text-sm uppercase tracking-wider mb-3 block">
                            Our Values
                        </span>
                        <h2 className="text-3xl lg:text-4xl font-bold text-stone-900 mb-4">
                            What Drives Us Forward
                        </h2>
                        <p className="text-stone-600 text-lg max-w-2xl mx-auto">
                            Our core values shape every decision we make and every interaction we have
                        </p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {values.map((value, index) => (
                            <div 
                                key={index}
                                className="text-center p-8 rounded-2xl border border-stone-200 hover:border-orange-300 hover:shadow-xl transition-all duration-300"
                            >
                                <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6">
                                    <value.icon className="w-8 h-8 text-orange-500" />
                                </div>
                                <h3 className="text-xl font-bold text-stone-900 mb-3">
                                    {value.title}
                                </h3>
                                <p className="text-stone-600 leading-relaxed">
                                    {value.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Team Section */}
            <div className="py-20 lg:py-28 bg-stone-50">
                <div className="container mx-auto px-4 lg:px-8">
                    <div className="text-center mb-16">
                        <span className="text-orange-500 font-semibold text-sm uppercase tracking-wider mb-3 block">
                            Our Team
                        </span>
                        <h2 className="text-3xl lg:text-4xl font-bold text-stone-900 mb-4">
                            Meet The Minds Behind
                        </h2>
                        <p className="text-stone-600 text-lg max-w-2xl mx-auto">
                            Our talented team works tirelessly to bring you the best shopping experience
                        </p>
                    </div>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {teamMembers.map((member, index) => (
                            <div 
                                key={index}
                                className="group"
                            >
                                <div className="relative h-[300px] rounded-2xl overflow-hidden mb-6 shadow-lg">
                                    <div className="absolute inset-0 bg-gradient-to-t from-stone-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                    <Image
                                        src={member.image || "/placeholder-user.jpg"}
                                        alt={member.name}
                                        fill
                                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                                    />
                                </div>
                                <div className="text-center">
                                    <h3 className="text-xl font-bold text-stone-900 mb-1">
                                        {member.name}
                                    </h3>
                                    <p className="text-stone-500 font-medium">
                                        {member.role}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* CTA Section */}
            <div className="py-20 lg:py-28 bg-gradient-to-r from-orange-500 to-orange-600">
                <div className="container mx-auto px-4 lg:px-8">
                    <div className="text-center">
                        <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
                            Ready to Explore?
                        </h2>
                        <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
                            Discover our amazing collection of products and find exactly what you're looking for
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link 
                                href="/shop" 
                                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-orange-500 hover:bg-stone-100 font-semibold rounded-lg transition-all duration-300"
                            >
                                Browse Collection
                                <ArrowRight className="w-5 h-5" />
                            </Link>
                            <Link 
                                href="/contact" 
                                className="inline-flex items-center justify-center px-8 py-4 border-2 border-white/30 hover:border-white text-white font-semibold rounded-lg transition-all duration-300"
                            >
                                Get In Touch
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};