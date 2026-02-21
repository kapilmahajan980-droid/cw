
import React from 'react';

const services = [
    { title: "Website Development", icon: "https://i.postimg.cc/Z5nyGnRx/www.png" },
    { title: "Android App", icon: "https://i.postimg.cc/HW3nTmF5/www-(1).png" },
    { title: "iOS App", icon: "https://i.postimg.cc/cHppSv0C/www-(2).png" },
    { title: "Flarelax Hosting", icon: "https://i.postimg.cc/qMkmCsbV/www-(3).png" },
    { title: "Students Projects", icon: "https://i.postimg.cc/DfWGp8SQ/www-(5).png" },
    { title: "Telegram Bot ", icon: "https://i.postimg.cc/KjXtD2rq/www-(6).pnghttps://i.postimg.cc/KjXtD2rq/www-(6).png"},
    { title: "UI/UX Design", icon: "https://i.postimg.cc/W3YHNhVy/www-(8).png" },
    { title: "AI Automation", icon: "https://i.postimg.cc/wBZwZnQP/www-(10).png" },
    { title: "collaborations on social", subtitle: "90K+ FOLLOWERS", icon: "https://i.postimg.cc/cLN0y5Xs/www-(12).png" },
    { title: "Deployments & Maintainance", subtitle: "(DevOps)", icon: "https://iili.io/qFougbp.png" }
];

const ServiceCard: React.FC<{ title: string; icon: string; subtitle?: string; }> = ({ title, icon }) => {
    return (
        <div className="flex flex-col items-center">
            <div className="relative w-full aspect-square bg-gray-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 group">
                <img alt={title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" src={icon} />
            </div>
            <p className="mt-2 text-center text-xs md:text-sm font-medium text-gray-800 line-clamp-2">
                {title}
            </p>
        </div>
    )
};

const Services: React.FC = () => {
    const [showAll, setShowAll] = React.useState(false);
    
    const visibleServices = showAll ? services : services.slice(0, 8);
    const desktopServices = services; // Show all services on desktop
    const hasMoreServices = services.length > 8;

    return (
        <section className="py-8 md:py-16 lg:py-20 bg-gray-100" id="services">
            <div className="px-4 md:px-10 lg:px-[280px]">
                <h2 className="font-display text-3xl md:text-5xl font-extrabold text-center mb-6 md:mb-12 uppercase tracking-tight text-gray-900">Our Services</h2>
                <div className="grid grid-cols-4 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                    {/* Mobile: Show limited services */}
                    {visibleServices.map((service, index) => (
                        <div key={index} className="block md:hidden">
                            <ServiceCard title={service.title} icon={service.icon} subtitle={service.subtitle} />
                        </div>
                    ))}
                    {/* Desktop: Show all services */}
                    {desktopServices.map((service, index) => (
                        <div key={index} className="hidden md:block">
                            <ServiceCard title={service.title} icon={service.icon} subtitle={service.subtitle} />
                        </div>
                    ))}
                </div>
                {hasMoreServices && !showAll && (
                    <div className="block md:hidden flex justify-center mt-6">
                        <button 
                            onClick={() => setShowAll(true)}
                            className="px-6 py-3 border-2 border-black bg-white text-black font-bold rounded-lg hover:bg-black hover:text-white transition-colors duration-300"
                        >
                            See All Services
                        </button>
                    </div>
                )}
            </div>
        </section>
    );
};

export default Services;
