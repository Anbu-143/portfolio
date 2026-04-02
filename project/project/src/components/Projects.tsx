import { Github, ExternalLink } from 'lucide-react';

export function Projects() {
  const projects = [
    {
      title: 'MemoAid – Legal AI Assistant',
      description: 'An AI-powered assistant designed for legal professionals to manage documents and terminology using NLP and machine learning.',
      technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'AI / NLP'],
      features: ['Document analysis', 'Legal term dictionary', 'AI Insights', 'Responsive UI'],
      githubUrl: 'https://github.com/Anbu-143',
      liveUrl: '#',
    },
    {
      title: 'Notes App',
      description: 'A full-stack note-taking application with real-time sync and category management.',
      technologies: ['React.js', 'CSS', 'Node.js', 'MongoDB'],
      features: ['CRUD operations', 'User authentication', 'Data persistence', 'Responsive layout'],
      githubUrl: 'https://github.com/Anbu-143',
      liveUrl: '#',
    },
    {
      title: 'Vehicle Monitoring System',
      description: 'A machine learning project using YOLO for real-time vehicle detection and monitoring.',
      technologies: ['Python', 'YOLO', 'Machine Learning', 'Computer Vision'],
      features: ['Object detection', 'Real-time monitoring', 'Traffic analysis', 'High accuracy'],
      githubUrl: 'https://github.com/Anbu-143',
      liveUrl: '#',
    },
  ];

  return (
    <div className="py-20 px-4 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Featured Projects</h2>
          <div className="h-1 w-20 bg-gradient-to-r from-blue-400 to-cyan-400 mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group bg-slate-800/50 border border-slate-700 rounded-xl overflow-hidden hover:border-blue-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/10 hover:-translate-y-2"
            >
              <div className="bg-gradient-to-br from-slate-700 to-slate-900 h-40 flex items-center justify-center group-hover:from-blue-500/20 group-hover:to-cyan-500/20 transition-all duration-300">
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto mb-3 rounded-lg bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border border-blue-500/30 flex items-center justify-center">
                    <svg className="w-10 h-10 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4m0 6l-4-4m-4 4l-4-4" />
                    </svg>
                  </div>
                  <p className="text-slate-400 text-sm">Project Demo</p>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
                <p className="text-slate-400 text-sm mb-4 line-clamp-2">{project.description}</p>

                <div className="mb-4">
                  <p className="text-xs text-slate-500 mb-2 font-semibold">TECH STACK</p>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-1 text-xs bg-blue-500/10 border border-blue-500/30 text-blue-300 rounded"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mb-4">
                  <p className="text-xs text-slate-500 mb-2 font-semibold">KEY FEATURES</p>
                  <ul className="text-xs text-slate-400 space-y-1">
                    {project.features.slice(0, 2).map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2">
                        <span className="w-1 h-1 bg-blue-400 rounded-full"></span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex gap-3 pt-4 border-t border-slate-700">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 bg-slate-700/50 hover:bg-slate-700 text-white rounded-lg transition-all duration-300"
                  >
                    <Github className="w-4 h-4" />
                    <span className="text-sm">Code</span>
                  </a>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 bg-blue-500/20 hover:bg-blue-500/30 border border-blue-500/30 text-blue-300 rounded-lg transition-all duration-300"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span className="text-sm">Live</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-300 hover:-translate-y-1"
          >
            <Github className="w-5 h-5" />
            View All Projects on GitHub
          </a>
        </div>
      </div>
    </div>
  );
}
