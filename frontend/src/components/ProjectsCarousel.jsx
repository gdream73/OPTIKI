import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from './ui/button';

const ProjectsCarousel = () => {
  const [projects, setProjects] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [loading, setLoading] = useState(true);

  const API_URL = process.env.REACT_APP_BACKEND_URL;

  useEffect(() => {
    fetchProjects();
  }, []);

  // Auto-play functionality
  useEffect(() => {
    if (!isAutoPlaying || projects.length === 0) return;

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => 
        prevIndex === projects.length - 1 ? 0 : prevIndex + 1
      );
    }, 4000); // Change slide every 4 seconds

    return () => clearInterval(interval);
  }, [isAutoPlaying, projects.length, currentIndex]);

  const fetchProjects = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/api/projects/`);
      const data = await response.json();
      // Sort by order if available, otherwise by date
      const sortedProjects = data.sort((a, b) => {
        if (a.order !== undefined && b.order !== undefined) {
          return a.order - b.order;
        }
        return new Date(b.date_created) - new Date(a.date_created);
      });
      setProjects(sortedProjects);
    } catch (error) {
      console.error('Error fetching projects:', error);
    } finally {
      setLoading(false);
    }
  };

  const goToPrevious = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? projects.length - 1 : prevIndex - 1
    );
    setTimeout(() => setIsAutoPlaying(true), 5000);
  };

  const goToNext = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prevIndex) => 
      prevIndex === projects.length - 1 ? 0 : prevIndex + 1
    );
    setTimeout(() => setIsAutoPlaying(true), 5000);
  };

  const goToSlide = (index) => {
    setIsAutoPlaying(false);
    setCurrentIndex(index);
    setTimeout(() => setIsAutoPlaying(true), 5000);
  };

  if (loading) {
    return (
      <div className="w-full h-96 bg-gradient-to-r from-teal-100 to-cyan-100 rounded-2xl flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-teal-600 border-t-transparent"></div>
      </div>
    );
  }

  if (projects.length === 0) {
    return (
      <div className="w-full h-96 bg-gradient-to-r from-teal-100 to-cyan-100 rounded-2xl flex items-center justify-center">
        <p className="text-teal-800 text-lg" style={{ fontFamily: "'Poppins', sans-serif" }}>
          Δεν υπάρχουν έργα προς εμφάνιση
        </p>
      </div>
    );
  }

  const currentProject = projects[currentIndex];

  return (
    <div className="w-full">
      {/* Section Title */}
      <div className="text-center mb-8">
        <h2 className="text-3xl md:text-4xl font-bold text-teal-900 mb-3" style={{ fontFamily: "'Poppins', sans-serif" }}>
          Τα Έργα μας
        </h2>
        <p className="text-lg text-slate-600" style={{ fontFamily: "'Poppins', sans-serif" }}>
          Ανακαλύψτε τις τελευταίες μας υλοποιήσεις
        </p>
      </div>

      {/* Carousel Container */}
      <div className="relative bg-white rounded-2xl shadow-2xl overflow-hidden border-2 border-cyan-100">
        {/* Main Image */}
        <div className="relative h-96 md:h-[500px] bg-gradient-to-br from-teal-50 to-cyan-50">
          {currentProject.images && currentProject.images.length > 0 ? (
            <img
              src={currentProject.images[0]}
              alt={currentProject.title}
              className="w-full h-full object-cover transition-opacity duration-500"
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.nextElementSibling.style.display = 'flex';
              }}
            />
          ) : null}
          
          {/* Fallback if no image */}
          <div 
            className="absolute inset-0 bg-gradient-to-br from-teal-600 to-cyan-700 hidden items-center justify-center"
            style={{ display: !currentProject.images || currentProject.images.length === 0 ? 'flex' : 'none' }}
          >
            <div className="text-center text-white p-8">
              <h3 className="text-3xl font-bold mb-2" style={{ fontFamily: "'Poppins', sans-serif" }}>
                {currentProject.title}
              </h3>
              <p className="text-cyan-100" style={{ fontFamily: "'Poppins', sans-serif" }}>
                {currentProject.project_code}
              </p>
            </div>
          </div>

          {/* Enhanced Gradient Overlay for better text readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

          {/* Project Info Overlay - Enhanced visibility */}
          <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 text-white z-10">
            <div className="flex items-center gap-3 mb-3">
              {currentProject.category && (
                <span className="bg-teal-600 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-bold shadow-lg border-2 border-white/30" style={{ fontFamily: "'Poppins', sans-serif" }}>
                  {currentProject.category}
                </span>
              )}
              {currentProject.code && (
                <span className="bg-cyan-600 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-bold shadow-lg border-2 border-white/30" style={{ fontFamily: "'Poppins', sans-serif" }}>
                  {currentProject.code}
                </span>
              )}
            </div>
            <h3 className="text-3xl md:text-4xl font-black mb-3 drop-shadow-lg" style={{ fontFamily: "'Poppins', sans-serif" }}>
              {currentProject.title}
            </h3>
            {currentProject.description && (
              <p className="text-white text-base md:text-lg line-clamp-2 drop-shadow-md font-medium" style={{ fontFamily: "'Poppins', sans-serif" }}>
                {currentProject.description}
              </p>
            )}
          </div>

          {/* Navigation Buttons - Improved visibility */}
          <button
            onClick={goToPrevious}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-white hover:bg-teal-600 text-teal-700 hover:text-white rounded-full p-4 shadow-2xl transition-all duration-200 hover:scale-110 border-2 border-white z-20"
            aria-label="Previous slide"
          >
            <ChevronLeft className="h-7 w-7 stroke-[3]" />
          </button>
          
          <button
            onClick={goToNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-white hover:bg-teal-600 text-teal-700 hover:text-white rounded-full p-4 shadow-2xl transition-all duration-200 hover:scale-110 border-2 border-white z-20"
            aria-label="Next slide"
          >
            <ChevronRight className="h-7 w-7 stroke-[3]" />
          </button>
        </div>

        {/* Dots Indicator - Enhanced visibility */}
        <div className="absolute bottom-24 left-1/2 -translate-x-1/2 flex gap-3 bg-black/60 backdrop-blur-md px-5 py-3 rounded-full shadow-2xl border-2 border-white/20 z-10">
          {projects.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`transition-all duration-300 rounded-full ${
                index === currentIndex
                  ? 'w-10 h-4 bg-white shadow-lg'
                  : 'w-4 h-4 bg-white/60 hover:bg-white/90 hover:scale-110'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        {/* Project Counter - Enhanced visibility */}
        <div className="absolute top-4 right-4 bg-teal-600 backdrop-blur-sm text-white px-5 py-2.5 rounded-full font-bold text-base shadow-2xl border-2 border-white/30 z-10" style={{ fontFamily: "'Poppins', sans-serif" }}>
          {currentIndex + 1} / {projects.length}
        </div>
      </div>

      {/* View All Projects Button */}
      <div className="text-center mt-8">
        <Button
          onClick={() => window.location.href = '/projects'}
          className="bg-gradient-to-r from-teal-600 to-cyan-700 hover:from-cyan-500 hover:to-teal-600 text-white font-semibold px-8 py-4 text-base shadow-md hover:shadow-xl transition-all duration-300 rounded-lg border-2 border-cyan-600"
          style={{ fontFamily: "'Poppins', sans-serif" }}
        >
          Δείτε όλα τα Έργα μας →
        </Button>
      </div>
    </div>
  );
};

export default ProjectsCarousel;
