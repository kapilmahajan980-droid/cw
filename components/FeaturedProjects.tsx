import React, { useState, useEffect } from 'react';
import { projectsData } from '../data/projectsData';

const ProjectCard: React.FC<{ project: any }> = ({ project }) => {
    return (
        <div className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 overflow-hidden">
            <div className="aspect-video w-full overflow-hidden">
                <img 
                    src={project.screenshots[0]} 
                    alt={project.title}
                    className="w-full h-full object-cover"
                />
            </div>
            <div className="p-5">
                <h3 className="font-display font-bold text-lg text-gray-900 mb-1">{project.title}</h3>
                <p className="text-gray-600 text-sm mb-3 line-clamp-1">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                    {project.techStack.map((tech, index) => (
                        <span 
                            key={index}
                            className="text-xs font-medium text-gray-700 bg-gray-100 px-2 py-1 rounded-full"
                        >
                            {tech}
                        </span>
                    ))}
                </div>
                <a 
                    href={`/projects/${project.slug}`}
                    className="inline-block bg-black text-white rounded-full px-5 py-2 text-sm font-medium hover:bg-gray-800 transition-colors duration-300"
                >
                    View Live →
                </a>
            </div>
        </div>
    );
};

const FeaturedProjects: React.FC = () => {
    const [showAll, setShowAll] = useState(false);
    const [isDesktop, setIsDesktop] = useState(false);
    
    const mobileProjectCount = 4;
    const desktopProjectCount = 8;
    
    useEffect(() => {
        const checkScreenSize = () => {
            setIsDesktop(window.innerWidth >= 1024);
        };
        
        checkScreenSize();
        window.addEventListener('resize', checkScreenSize);
        
        return () => window.removeEventListener('resize', checkScreenSize);
    }, []);
    
    const currentProjectCount = isDesktop ? desktopProjectCount : mobileProjectCount;
    const displayedProjects = showAll ? projectsData : projectsData.slice(0, currentProjectCount);
    const shouldShowButton = projectsData.length > currentProjectCount;

    return (
        <section className="pt-6 md:pt-16 lg:pt-20 pb-12 md:pb-16 lg:pb-20 bg-gray-50" id="projects">
            <div className="px-4 md:px-10 lg:px-[280px]">
                {/* Main heading */}
                <h2 className="font-display text-3xl md:text-5xl font-extrabold text-center uppercase tracking-tight mb-4 md:mb-6 text-gray-900">
                    Client Projects
                </h2>
                {/* Description */}
                <p className="max-w-3xl mx-auto text-center text-gray-600 mb-8 md:mb-12 text-sm md:text-base">
                    Here are some of the projects we've built for startups and businesses.
                </p>
                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
                    {displayedProjects.map((project, index) => (
                        <ProjectCard key={index} project={project} />
                    ))}
                </div>
                
                {/* All Projects Button */}
                {shouldShowButton && (
                    <div className="text-center">
                        <button
                            onClick={() => setShowAll(!showAll)}
                            className="inline-flex items-center gap-2 px-6 py-3 bg-black text-white font-medium rounded-full hover:bg-gray-800 transition-all duration-300 transform hover:scale-105"
                        >
                            <span>{showAll ? 'Show Less' : 'All Projects'}</span>
                            <svg 
                                className={`w-4 h-4 transition-transform duration-300 ${showAll ? 'rotate-180' : ''}`} 
                                fill="none" 
                                viewBox="0 0 24 24" 
                                stroke="currentColor"
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                            </svg>
                        </button>
                    </div>
                )}
            </div>
        </section>
    );
};

export default FeaturedProjects;
