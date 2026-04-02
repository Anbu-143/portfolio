import { Download, Mail, Github, Linkedin, ArrowRight } from 'lucide-react';

interface HeroProps {
  onContactClick: () => void;
}

export function Hero({ onContactClick }: HeroProps) {
  const resumeUrl = '#'; // Update with actual URL if available

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden px-4">
      <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-cyan-500/5 opacity-50"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="animate-in fade-in slide-in-from-left-8 duration-700">
            <div className="mb-6 inline-block">
              <span className="px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-sm font-medium">
                Welcome to my portfolio
              </span>
            </div>

            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Hi, I'm{' '}
              <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-400 bg-clip-text text-transparent">
                ANBALAGAN B
              </span>
            </h1>

            <div className="text-xl md:text-2xl font-semibold mb-4 text-slate-300">
              Full Stack Developer | Frontend Developer | AI Project Enthusiast
            </div>

            <p className="text-lg text-slate-400 mb-4 leading-relaxed italic">
              "Building scalable web applications and AI-powered solutions with modern technologies"
            </p>

            <p className="text-blue-400 font-medium mb-8">
              Frontend Developer Intern at Benchmark | Former Intern at Nitroware Technologies
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <a
                href={resumeUrl}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-300 hover:-translate-y-1"
              >
                <Download className="w-5 h-5" />
                Download Resume
              </a>

              <button
                onClick={onContactClick}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-slate-500 text-white font-semibold rounded-lg hover:bg-slate-800/50 transition-all duration-300 hover:-translate-y-1"
              >
                Get in Touch
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>

            <div className="flex gap-4 pt-4 border-t border-slate-700">
              <a
                href="https://github.com/Anbu-143"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 hover:bg-slate-800/50 rounded-lg text-slate-400 hover:text-white transition-all duration-300"
              >
                <Github className="w-6 h-6" />
              </a>
              <a
                href="https://linkedin.com/in/anbalagan"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 hover:bg-slate-800/50 rounded-lg text-slate-400 hover:text-white transition-all duration-300"
              >
                <Linkedin className="w-6 h-6" />
              </a>
              <a
                href="mailto:anbalagan.2205008@srec.ac.in"
                className="p-3 hover:bg-slate-800/50 rounded-lg text-slate-400 hover:text-white transition-all duration-300"
              >
                <Mail className="w-6 h-6" />
              </a>
            </div>
          </div>

          <div className="relative animate-in fade-in slide-in-from-right-8 duration-700">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl blur-2xl opacity-30 animate-pulse"></div>
              <div className="relative bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-1">
                <div className="bg-slate-900 rounded-2xl p-8 flex items-center justify-center min-h-96">
                  <div className="text-center">
                    <div className="w-32 h-32 mx-auto mb-4 rounded-full bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border-2 border-blue-500/30 flex items-center justify-center">
                      <svg className="w-24 h-24 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                    </div>
                    <p className="text-slate-400">Professional Photo</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-8 -left-8 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl opacity-50"></div>
            <div className="absolute -top-8 -right-8 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl opacity-50"></div>
          </div>
        </div>

        <div className="mt-20 grid grid-cols-3 gap-8 pt-12 border-t border-slate-800">
          <div className="text-center hover:bg-slate-800/30 p-6 rounded-lg transition-all duration-300">
            <div className="text-3xl font-bold text-blue-400 mb-2">3+</div>
            <p className="text-slate-400">Featured Projects</p>
          </div>
          <div className="text-center hover:bg-slate-800/30 p-6 rounded-lg transition-all duration-300">
            <div className="text-3xl font-bold text-cyan-400 mb-2">2+</div>
            <p className="text-slate-400">Internships Completed</p>
          </div>
          <div className="text-center hover:bg-slate-800/30 p-6 rounded-lg transition-all duration-300">
            <div className="text-3xl font-bold text-blue-400 mb-2">180+</div>
            <p className="text-slate-400">Coding Problems Solved</p>
          </div>
        </div>
      </div>
    </div>
  );
}
