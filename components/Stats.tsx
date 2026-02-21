
import React from 'react';
import Counter from './Counter';

const stats = [
    { target: 50, suffix: '+', label: 'Deployed Projects', decimals: 0 },
    { target: 90, suffix: 'K+', label: 'Instagram Followers', decimals: 0 },
    { target: 15, suffix: '+', label: 'Locations', decimals: 0 },
    { target: 4.2, suffix: '/5', label: 'Trustpilot Rating', decimals: 1 },
];

const Stats: React.FC = () => {
    return (
        <section className="bg-blue-200 py-6 md:py-16 border-y-4 border-white">
            <div className="max-w-7xl mx-auto px-4 grid grid-cols-4 gap-2 sm:gap-4 md:gap-8 text-center">
                {stats.map((stat, index) => (
                    <div key={index}>
                        <h3 className="font-display text-2xl sm:text-3xl md:text-5xl font-extrabold text-gray-900">
                            <Counter 
                                target={stat.target} 
                                duration={2000} 
                                decimals={stat.decimals}
                                suffix={stat.suffix}
                            />
                        </h3>
                        <p className="text-[8px] sm:text-[10px] md:text-xs font-bold uppercase tracking-[0.1em] sm:tracking-[0.2em] mt-2 sm:mt-3 text-gray-800">{stat.label}</p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Stats;
