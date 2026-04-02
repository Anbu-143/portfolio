export function Skills() {
  const skillCategories = [
    {
      category: 'Programming Languages',
      skills: ['Java', 'C', 'JavaScript'],
    },
    {
      category: 'Frontend Development',
      skills: ['HTML', 'CSS', 'React.js', 'Tailwind CSS', 'JavaScript'],
    },
    {
      category: 'Backend & Database',
      skills: ['Node.js', 'Express.js', 'MongoDB', 'SQL'],
    },
    {
      category: 'Tools & Platforms',
      skills: ['GitHub', 'VS Code', 'Figma', 'Postman', 'LeetCode (130+)', 'HackerRank (50+)'],
    },
  ];

  return (
    <div className="py-20 px-4 bg-slate-950">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Skills & Expertise</h2>
          <div className="h-1 w-20 bg-gradient-to-r from-blue-400 to-cyan-400 mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-8 border border-slate-700 hover:border-blue-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/10"
            >
              <h3 className="text-2xl font-bold mb-6 text-transparent bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text">
                {category.category}
              </h3>

              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill, idx) => (
                  <div
                    key={idx}
                    className="px-4 py-2 bg-blue-500/10 border border-blue-500/30 text-blue-300 rounded-lg text-sm font-medium hover:bg-blue-500/20 hover:border-blue-400 transition-all duration-300 cursor-pointer"
                  >
                    {skill}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-r from-blue-500/5 to-cyan-500/5 border border-blue-500/20 rounded-xl p-8">
          <h3 className="text-xl font-bold mb-6 text-white">Technical Proficiency</h3>
          <div className="space-y-4">
            {[
              { skill: 'Frontend Development', percentage: 90 },
              { skill: 'Backend Development', percentage: 85 },
              { skill: 'Database Design', percentage: 80 },
              { skill: 'Full Stack Integration', percentage: 88 },
            ].map((item, index) => (
              <div key={index}>
                <div className="flex justify-between mb-2">
                  <span className="font-medium text-white">{item.skill}</span>
                  <span className="text-blue-400">{item.percentage}%</span>
                </div>
                <div className="w-full bg-slate-700 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-blue-400 to-cyan-400 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${item.percentage}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
