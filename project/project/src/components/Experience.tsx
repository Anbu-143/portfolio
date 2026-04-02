import { Briefcase, Calendar, MapPin } from 'lucide-react';

export function Experience() {
  const experiences = [
    {
      type: 'Internship',
      title: 'Frontend Developer Intern',
      company: 'Benchmark',
      period: 'January 2026 – Present',
      location: 'Remote/Coimbatore',
      description:
        'Developing responsive frontend interfaces and integrating APIs while focusing on UI design and responsiveness.',
      achievements: [
        'Developed responsive frontend interfaces',
        'Worked on UI design and responsiveness',
        'Integrated APIs',
        'Fixed UI bugs',
        'Improved performance',
      ],
    },
    {
      type: 'Internship',
      title: 'Frontend Developer Intern',
      company: 'Nitroware Technologies',
      period: 'June 2024 – July 2024',
      location: 'Remote',
      description:
        'Worked on frontend components and improved UI responsiveness for various client projects.',
      achievements: [
        'Developed frontend components',
        'Improved UI responsiveness',
        'Worked with team on project delivery',
      ],
    },
  ];

  return (
    <div className="py-20 px-4 bg-slate-950">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Experience & Projects</h2>
          <div className="h-1 w-20 bg-gradient-to-r from-blue-400 to-cyan-400 mx-auto rounded-full"></div>
        </div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="relative group"
            >
              <div className="absolute -left-5 top-0 w-10 h-10 bg-gradient-to-br from-blue-400 to-cyan-400 rounded-full border-4 border-slate-950 flex items-center justify-center hidden md:flex">
                <Briefcase className="w-5 h-5 text-slate-950" />
              </div>

              <div className="ml-0 md:ml-8 bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 rounded-xl p-8 hover:border-blue-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/10">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                  <div>
                    <div className="inline-block mb-3">
                      <span className="px-3 py-1 rounded-full bg-blue-500/20 border border-blue-500/30 text-blue-300 text-xs font-semibold">
                        {exp.type}
                      </span>
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-1">{exp.title}</h3>
                    <p className="text-lg text-blue-400 font-semibold">{exp.company}</p>
                  </div>
                </div>

                <div className="flex flex-col md:flex-row md:items-center gap-4 mb-6 pb-6 border-b border-slate-700">
                  <div className="flex items-center gap-2 text-slate-400">
                    <Calendar className="w-4 h-4" />
                    <span className="text-sm">{exp.period}</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-400">
                    <MapPin className="w-4 h-4" />
                    <span className="text-sm">{exp.location}</span>
                  </div>
                </div>

                <p className="text-slate-300 mb-4">{exp.description}</p>

                <div>
                  <p className="text-sm font-semibold text-white mb-3">Key Achievements:</p>
                  <ul className="space-y-2">
                    {exp.achievements.map((achievement, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-slate-300">
                        <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full mt-2 flex-shrink-0"></span>
                        <span className="text-sm">{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 grid md:grid-cols-3 gap-6">
          {[
            { label: 'Internships', value: '1+' },
            { label: 'Projects Completed', value: '5+' },
            { label: 'Technologies', value: '15+' },
          ].map((stat, index) => (
            <div
              key={index}
              className="text-center p-6 bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 rounded-xl hover:border-blue-500/50 transition-all duration-300"
            >
              <div className="text-3xl font-bold text-transparent bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text mb-2">
                {stat.value}
              </div>
              <p className="text-slate-400">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
