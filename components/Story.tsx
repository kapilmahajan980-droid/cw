
import React from 'react';

const ProfileCard: React.FC<{ name: string; title: string; image: string; }> = ({ name, title, image }) => (
    <div className="flex flex-col items-center">
        <div className="w-full h-48 sm:h-56 md:h-auto md:max-w-sm lg:max-w-md bg-blue-100 overflow-hidden mb-4 sm:mb-6 relative">
            <img src={image} alt={name} className="w-full h-full sm:h-full md:w-auto md:h-auto object-cover sm:object-cover md:object-contain" />
        </div>
        <h4 className="font-display font-black text-sm sm:text-xl text-gray-900 uppercase text-center">{name}</h4>
        <p className="text-xs sm:text-sm font-bold text-gray-800 uppercase tracking-widest mt-1 text-center">{title}</p>
    </div>
);

const Story: React.FC = () => {
    return (
        <section className="py-12 md:py-24 bg-gray-100">
            <div className="max-w-5xl mx-auto px-4">
                <h2 className="font-display text-3xl md:text-5xl font-extrabold text-center uppercase tracking-tight mb-8 md:mb-20 text-gray-900">Our Story</h2>
                <div className="grid grid-cols-2 gap-4 md:gap-16 mb-8 md:mb-16 justify-items-center">
                    <ProfileCard name="Dev. Kapil Mahajan" title="Founder" image="https://i.postimg.cc/N0Qg79W8/kapil.jpg" />
                    <ProfileCard name="Dev. Sainath Padwal" title="Co-Founder" image="https://i.postimg.cc/LXNhZB58/1769764258774.jpg" />
                </div>
                <div className="max-w-4xl mx-auto text-center">
                    <p className="hidden md:block text-gray-600 text-base md:text-lg leading-relaxed font-light">
                        We are from Pune, Maharashtra, trying to change the way we learn. We are doing software projects, app development for Android and iOS devices. We have 90K+ fanbase of coding students on Instagram.
                    </p>
                    <p className="md:hidden text-gray-600 text-base md:text-lg leading-relaxed font-light">
                        We are doing software projects, app development for Android and iOS devices. Also diff domains projects we provide.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default Story;
