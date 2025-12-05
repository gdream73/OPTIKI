import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { X } from 'lucide-react';

const ProjectsGallery = () => {
  const navigate = useNavigate();
  const [projects, setProjects] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);
  const [loading, setLoading] = useState(true);

  const API_URL = process.env.REACT_APP_BACKEND_URL;

  useEffect(() => {
    fetchCategories();
    fetchProjects();
  }, []);

  useEffect(() => {
    fetchProjects(selectedCategory);
  }, [selectedCategory]);

  const fetchCategories = async () => {
    try {
      const response = await fetch(`${API_URL}/api/projects/categories/list/`);
      const data = await response.json();
      setCategories(data.categories || []);
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };

  const fetchProjects = async (category = 'all') => {
    setLoading(true);
    try {
      const url = category === 'all' 
        ? `${API_URL}/api/projects/` 
        : `${API_URL}/api/projects/?category=${encodeURIComponent(category)}`;
      
      const response = await fetch(url);
      const data = await response.json();
      setProjects(data);
    } catch (error) {
      console.error('Error fetching projects:', error);
    } finally {
      setLoading(false);
    }
  };

  const openLightbox = (project) => {
    setSelectedProject(project);
  };

  const closeLightbox = () => {
    setSelectedProject(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-slate-200">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-slate-900">Τα Έργα μας</h1>
              <p className="text-slate-600 mt-2">Εξερευνήστε το portfolio μας</p>
            </div>
            <Button onClick={() => navigate('/')} variant="outline">
              ← Επιστροφή
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12">
        {/* Category Filters */}
        <div className="mb-8 flex flex-wrap gap-3 justify-center">
          <Badge
            onClick={() => setSelectedCategory('all')}
            className={`cursor-pointer px-6 py-2 text-base transition-all duration-200 ${
              selectedCategory === 'all'
                ? 'bg-teal-600 text-white shadow-md'
                : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            Όλα
          </Badge>
          {categories.map((category) => (
            <Badge
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`cursor-pointer px-6 py-2 text-base transition-all duration-200 ${
                selectedCategory === category
                  ? 'bg-teal-600 text-white shadow-md'
                  : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {category}
            </Badge>
          ))}
        </div>

        {/* Projects Grid */}
        {loading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Card key={i} className="overflow-hidden animate-pulse">
                <div className="h-64 bg-gradient-to-br from-slate-200 to-slate-300"></div>
                <div className="p-6">
                  <div className="h-6 bg-slate-200 rounded mb-3 w-3/4"></div>
                  <div className="h-4 bg-slate-200 rounded mb-2 w-1/2"></div>
                  <div className="h-4 bg-slate-200 rounded w-full"></div>
                </div>
              </Card>
            ))}
          </div>
        ) : projects.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-slate-600 text-xl">Δεν βρέθηκαν έργα</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <Card
                key={project.id}
                className="group cursor-pointer overflow-hidden hover:shadow-2xl transition-all duration-300"
                onClick={() => openLightbox(project)}
              >
                <div className="relative h-64 bg-gradient-to-br from-slate-100 to-slate-200 overflow-hidden">
                  {project.images && project.images.length > 0 ? (
                    <img
                      src={project.images[0]}
                      alt={project.title}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.nextElementSibling.style.display = 'flex';
                      }}
                    />
                  ) : null}
                  <div className="w-full h-full flex items-center justify-center text-slate-400 text-6xl" style={{ display: project.images && project.images.length > 0 ? 'none' : 'flex' }}>
                    📸
                  </div>
                  <div className="absolute top-4 right-4 z-10">
                    <Badge className="bg-teal-600 text-white">
                      {project.category}
                    </Badge>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-slate-900 mb-2">
                    {project.title}
                  </h3>
                  {project.code && (
                    <p className="text-sm text-slate-500 mb-2">
                      Κωδικός: {project.code}
                    </p>
                  )}
                  <p className="text-slate-600 line-clamp-3">
                    {project.description}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        )}
      </main>

      {/* Lightbox Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4"
          onClick={closeLightbox}
        >
          <div
            className="relative max-w-5xl w-full bg-white rounded-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={closeLightbox}
              className="absolute top-4 right-4 z-10 bg-white rounded-full p-2 hover:bg-slate-100"
            >
              <X className="h-6 w-6" />
            </button>

            <div className="grid md:grid-cols-2 gap-0">
              {/* Images */}
              <div className="bg-slate-100 p-8">
                {selectedProject.images && selectedProject.images.length > 0 ? (
                  <img
                    src={selectedProject.images[0]}
                    alt={selectedProject.title}
                    className="w-full h-full object-contain rounded-lg"
                  />
                ) : (
                  <div className="w-full h-64 flex items-center justify-center text-slate-400 text-8xl">
                    📸
                  </div>
                )}
              </div>

              {/* Details */}
              <div className="p-8">
                <Badge className="bg-blue-600 text-white mb-4">
                  {selectedProject.category}
                </Badge>
                <h2 className="text-3xl font-bold text-slate-900 mb-4">
                  {selectedProject.title}
                </h2>
                {selectedProject.code && (
                  <p className="text-slate-500 mb-4">
                    <strong>Κωδικός:</strong> {selectedProject.code}
                  </p>
                )}
                <p className="text-slate-700 leading-relaxed mb-6">
                  {selectedProject.description}
                </p>
                <p className="text-sm text-slate-500">
                  {new Date(selectedProject.date_created).toLocaleDateString('el-GR')}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProjectsGallery;
