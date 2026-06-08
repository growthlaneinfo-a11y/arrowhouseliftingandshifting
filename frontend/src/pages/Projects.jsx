import React, { useState } from 'react';
import BeforeAfterSlider from '../components/BeforeAfterSlider';
import { Badge } from '../components/ui/badge';
import { MapPin, Calendar, Play } from 'lucide-react';
import { projects, galleryPhotos, galleryVideos } from '../data/mock';

const Projects = () => {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <section className="py-32 gradient-luxury-orange text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-6xl md:text-7xl font-bold mb-6 text-premium">Our <span className="text-white">Projects</span></h1>
          <p className="text-2xl max-w-3xl mx-auto">Real transformations, real results. See our completed house lifting projects!</p>
        </div>
      </section>

      {/* Projects Gallery */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="space-y-24">
            {projects.map((project, index) => (
              <div key={project.id}>
                <div className="mb-8">
                  <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                    <h2 className="text-4xl font-bold text-premium">{project.title}</h2>
                    <Badge className="gradient-luxury-orange text-white px-6 py-3 text-base">{project.type}</Badge>
                  </div>
                  <div className="flex flex-wrap gap-6 text-gray-600">
                    <div className="flex items-center">
                      <MapPin className="h-5 w-5 mr-2 text-orange-600" />
                      <span className="font-semibold">{project.location}</span>
                    </div>
                    <div className="flex items-center">
                      <Calendar className="h-5 w-5 mr-2 text-orange-600" />
                      <span className="font-semibold">{project.year}</span>
                    </div>
                  </div>
                </div>

                <div className="grid lg:grid-cols-2 gap-12 items-start">
                  <div>
                    <BeforeAfterSlider
                      beforeImage={project.beforeImage}
                      afterImage={project.afterImage}
                    />
                  </div>

                  <div className="space-y-6">
                    <div className="glass-premium p-8 rounded-3xl">
                      <h3 className="text-2xl font-bold text-premium mb-4">Project Overview</h3>
                      <p className="text-gray-700 leading-relaxed text-lg mb-6">{project.description}</p>

                      <div className="space-y-4">
                        <div className="bg-orange-50 p-6 rounded-2xl">
                          <h4 className="font-bold text-gray-900 mb-2 text-lg">Challenge:</h4>
                          <p className="text-gray-700">{project.challenge}</p>
                        </div>

                        <div className="bg-green-50 p-6 rounded-2xl">
                          <h4 className="font-bold text-gray-900 mb-2 text-lg">Solution:</h4>
                          <p className="text-gray-700">{project.solution}</p>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-4">
                      <div className="glass-premium p-6 rounded-2xl text-center">
                        <div className="text-4xl font-bold text-luxury mb-2">100%</div>
                        <div className="text-sm text-gray-600">Success</div>
                      </div>
                      <div className="glass-premium p-6 rounded-2xl text-center">
                        <div className="text-4xl font-bold text-luxury mb-2">0</div>
                        <div className="text-sm text-gray-600">Damage</div>
                      </div>
                      <div className="glass-premium p-6 rounded-2xl text-center">
                        <div className="text-4xl font-bold text-luxury mb-2">{project.year}</div>
                        <div className="text-sm text-gray-600">Year</div>
                      </div>
                    </div>
                  </div>
                </div>

                {index < projects.length - 1 && <div className="mt-20 border-t border-gray-200"></div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Photo Gallery Section - Horizontal with Center Image Large */}
      <section className="py-24 bg-gradient-to-b from-gray-50 to-white overflow-hidden">
        <div className="container mx-auto px-4 mb-12">
          <h2 className="text-5xl font-bold text-center text-luxury mb-4">Project Gallery</h2>
          <p className="text-center text-gray-600 text-lg">Explore our completed projects</p>
        </div>
        
        <div className="relative h-[500px] flex items-center overflow-hidden">
          <div className="flex gap-8 animate-scroll-horizontal-photos items-center">
            {[...galleryPhotos, ...galleryPhotos, ...galleryPhotos].map((photo, index) => (
              <div
                key={index}
                className="flex-shrink-0 relative group transition-all duration-500 center-scale"
                style={{
                  width: '400px',
                  height: '320px'
                }}
              >
                <img
                  src={photo}
                  alt={`Project ${index + 1}`}
                  className="w-full h-full object-cover rounded-3xl shadow-2xl"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-3xl"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Video Gallery Section - Auto Sliding Carousel */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="container mx-auto px-4">
          <h2 className="text-5xl font-bold text-center text-luxury mb-4">Project Videos</h2>
          <p className="text-center text-gray-600 text-lg mb-12">Watch our work in action</p>
          
          <div className="relative h-[500px] overflow-hidden">
            <div className="flex gap-8 animate-slide-videos">
              {[...galleryVideos, ...galleryVideos].map((video, index) => (
                <div
                  key={`${video.id}-${index}`}
                  className="flex-shrink-0 w-[600px] relative group overflow-hidden rounded-2xl shadow-luxury"
                >
                  <video
                    className="w-full h-[450px] object-cover"
                    controls
                    poster={galleryPhotos[index % galleryPhotos.length]}
                  >
                    <source src={video.url} type="video/mp4" />
                  </video>
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent p-6">
                    <h3 className="text-white font-bold text-2xl">{video.title}</h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-24 bg-gradient-to-b from-orange-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-premium mb-6">
              Our Track <span className="text-luxury">Record</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { num: '500+', text: 'Total Projects' },
              { num: '100%', text: 'Success Rate' },
              { num: '15+', text: 'Years Experience' },
              { num: '98%', text: 'Client Satisfaction' }
            ].map((stat, idx) => (
              <div key={idx} className="glass-premium p-10 text-center rounded-3xl hover-lift-luxury">
                <div className="text-6xl font-bold text-luxury mb-4">{stat.num}</div>
                <p className="text-xl font-semibold text-gray-700">{stat.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Projects;
