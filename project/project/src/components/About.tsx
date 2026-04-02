import { Code2, Zap, Target, Trophy } from 'lucide-react';

export function About() {
  const values = [
    {
      icon: Code2,
      title: 'Clean Code',
      description: 'Writing maintainable and scalable code following industry best practices',
    },
    {
      icon: Zap,
      title: 'Performance',
      description: 'Optimizing applications for speed and efficiency across all layers',
    },
    {
      icon: Target,
      title: 'User-Focused',
      description: 'Creating intuitive interfaces that solve real-world problems',
    },
    {
      icon: Trophy,
      title: 'Excellence',
      description: 'Committed to continuous learning and professional growth',
    },
  ];

  return (
    <div className="py-20 px-4 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">About Me</h2>
          <div className="h-1 w-20 bg-gradient-to-r from-blue-400 to-cyan-400 mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h3 className="text-2xl font-bold mb-4 text-white">Full Stack & AI Enthusiast</h3>
            <p className="text-slate-300 text-lg leading-relaxed mb-6">
              I am a passionate Information Technology student at Sri Ramakrishna Engineering College with strong skills in full stack development, frontend technologies, and AI-based projects.
            </p>
            <p className="text-slate-300 text-lg leading-relaxed mb-6">
              I enjoy building real-world applications that solve practical problems, including web applications and intelligent systems. My focus is on creating scalable, user-centric solutions.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <div
                  key={index}
                  className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 hover:border-blue-500/50 transition-all duration-300 hover:bg-slate-800/80 hover:-translate-y-2"
                >
                  <Icon className="w-8 h-8 text-blue-400 mb-3" />
                  <h4 className="font-bold text-white mb-2">{value.title}</h4>
                  <p className="text-sm text-slate-400">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-500/10 to-cyan-500/10 border border-blue-500/20 rounded-xl p-8 text-center">
          <p className="text-lg text-slate-300">
            "I believe in writing code that's not just functional, but beautiful and maintainable. Every project is an opportunity to learn and create something meaningful."
          </p>
        </div>
      </div>
    </div>
  );
}
