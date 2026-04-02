import { GraduationCap, Award, BookOpen, Trophy } from 'lucide-react';

export function Education() {
  const education = [
    {
      degree: 'Bachelor of Information Technology',
      field: 'Information Technology',
      institution: 'Sri Ramakrishna Engineering College, Coimbatore',
      year: '2022 - 2026',
      gpa: '7*', // User specified 7*
      achievements: [
        'Active participant in technical symposiums',
        'Strong focus on Full Stack and AI projects',
      ],
    },
  ];

  const certifications = [
    {
      name: 'E-Box Problem Solving with C',
      issuer: 'E-Box',
      year: '2023',
      credential: 'Certificate of Achievement',
    },
    {
      name: 'Front End Development',
      issuer: 'Simplilearn',
      year: '2024',
      credential: 'Certificate of Completion',
    },
    {
      name: 'MongoDB University Certifications',
      issuer: 'MongoDB Academy',
      year: '2024',
      credential: 'Professional Certification',
    },
  ];

  const achievementsListing = [
    {
      title: 'Third Place – Anna University Zonal Tournament 2024',
      description: 'Awarded for exceptional performance in university level sports tournament.',
    },
    {
      title: 'First Place – Annual Intra Mural Sports 2025',
      description: 'Ranked first in the college level sports competition.',
    },
  ];

  return (
    <div className="py-20 px-4 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Education & Excellence</h2>
          <div className="h-1 w-20 bg-gradient-to-r from-blue-400 to-cyan-400 mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <div className="space-y-8">
            <h3 className="text-3xl font-bold text-white mb-8 flex items-center gap-3">
              <GraduationCap className="w-8 h-8 text-blue-400" />
              Education
            </h3>
            {education.map((edu, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 rounded-xl p-8 hover:border-blue-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/10"
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-white">{edu.degree}</h3>
                    <p className="text-blue-400 font-semibold">{edu.institution}</p>
                  </div>
                </div>

                <div className="flex justify-between items-center mb-4 pb-4 border-b border-slate-700">
                  <span className="text-slate-400 text-sm">{edu.year}</span>
                  <span className="px-3 py-1 bg-cyan-500/20 border border-cyan-500/30 text-cyan-300 text-sm rounded-full">
                    CGPA: {edu.gpa}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div>
            <h3 className="text-3xl font-bold text-white mb-8 flex items-center gap-3">
              <Trophy className="w-8 h-8 text-yellow-500" />
              Achievements
            </h3>
            <div className="space-y-4">
              {achievementsListing.map((item, index) => (
                <div
                  key={index}
                  className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 hover:border-yellow-500/50 transition-all duration-300"
                >
                  <h4 className="font-bold text-white mb-2">{item.title}</h4>
                  <p className="text-sm text-slate-400">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-3xl font-bold text-white mb-8 flex items-center gap-3">
            <Award className="w-8 h-8 text-yellow-400" />
            Certifications
          </h3>

          <div className="grid md:grid-cols-3 gap-6">
            {certifications.map((cert, index) => (
              <div
                key={index}
                className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 hover:border-yellow-500/50 transition-all duration-300"
              >
                <div className="flex items-start gap-3 mb-3">
                  <BookOpen className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-1" />
                  <div className="flex-1">
                    <h4 className="font-bold text-white">{cert.name}</h4>
                    <p className="text-sm text-slate-400">{cert.issuer}</p>
                  </div>
                </div>

                <div className="flex justify-between items-center pt-3 border-t border-slate-700">
                  <span className="text-xs text-slate-400">{cert.year}</span>
                  <span className="text-xs px-2 py-1 bg-yellow-500/20 border border-yellow-500/30 text-yellow-300 rounded">
                    {cert.credential}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 bg-gradient-to-r from-blue-500/10 to-cyan-500/10 border border-blue-500/20 rounded-xl p-8 text-center">
          <h4 className="text-2xl font-bold text-white mb-4">Continuous Learner</h4>
          <p className="text-slate-300 max-w-2xl mx-auto">
            I'm committed to continuous learning and staying updated with the latest technologies. I regularly participate in online courses, webinars, and developer communities to expand my skillset.
          </p>
        </div>
      </div>
    </div>
  );
}
