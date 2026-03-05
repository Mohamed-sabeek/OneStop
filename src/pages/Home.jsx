import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import FeaturesSection from '../components/FeaturesSection';
import HowItWorks from '../components/HowItWorks';
import CareerSimulation from '../components/CareerSimulation';
import JobMarketTrends from '../components/JobMarketTrends';
import CallToAction from '../components/CallToAction';
import Footer from '../components/Footer';

function Home() {
    return (
        <div className="font-sans antialiased text-gray-900 bg-white selection:bg-primary selection:text-white">
            <Navbar />
            <Hero />
            <FeaturesSection />
            <HowItWorks />
            <CareerSimulation />
            <JobMarketTrends />
            <CallToAction />
            <Footer />
        </div>
    );
}

export default Home;
