import { FileText, Download, Briefcase, GraduationCap, Code, Award } from "lucide-react";
import { cn } from "../lib/utils";

export default function Resume() {
  return (
    <div className="min-h-screen pt-28 pb-16 px-4">
      <div className="container mx-auto max-w-4xl">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
          <div>
            <h1 className="text-4xl md:text-5xl font-black mb-2 text-white">
              My <span className="neon-text-green text-neon-green">Resume</span>
            </h1>
            <p className="text-gray-400">A detailed look at my professional journey and skills.</p>
          </div>
          <a
            href="/swetha-resume.pdf"
            download
            className="flex items-center gap-2 px-6 py-3 rounded-xl bg-neon-green text-dark-900 font-bold hover:bg-white transition-all duration-300 shadow-[0_0_15px_rgba(0,255,0,0.4)] hover:shadow-[0_0_25px_rgba(255,255,255,0.6)]"
          >
            <Download className="w-5 h-5" />
            Download PDF
          </a>
        </div>

        <div className="space-y-12">
          {/* Experience Section */}
          <ResumeSection icon={Briefcase} title="Professional Experience" color="neon-purple">
            <ResumeItem
              title="Data Analyst Intern"
              organization="Data Analytics & Data Science, Vadapalani, Chennai"
              date="Jun 2025 to Jul 2025"
              description={<ul className="list-disc ml-5 space-y-1">
                <li>Analyzed complex datasets and created interactive dashboards, charts, and graphs using Power BI to highlight trends, KPIs, and performance metrics.</li>
                <li>Developed data models, DAX calculations, and visual analytics to support actionable business insights.</li>
                <li>Transformed raw data into clear visual representations including line charts, bar charts, scatter plots, and time-series graphs.</li>
                <li>Collaborated with stakeholders to interpret insights from dashboards and graphs, improving data-driven decision-making.</li>
                <li>Ensured data accuracy, consistency, and integrity across multiple sources for reliable reporting.</li>
              </ul>}
            />
            <ResumeItem
              title="Web Developer Intern"
              organization="Web Development, T Nagar, Chennai"
              date="Feb 2024 to Mar 2024"
              description={<ul className="list-disc ml-5 space-y-1">
                <li>Completed in-plant training in web development covering HTML5, CSS3, PHP and MySQL.</li>
                <li>Built responsive webpages and form driven applications, implementing CRUD operations and backend integration with MySQL.</li>
                <li>Improved cross-browser compatibility and mobile responsiveness through CSS optimizations.</li>
                <li>Collaborated with peers on a capstone project and earned the Corporate Training Test certification.</li>
              </ul>}
            />
          </ResumeSection>

          {/* Education Section */}
          <ResumeSection icon={GraduationCap} title="Education" color="neon-blue">
            <ResumeItem
              title="Higher Secondary Education"
              organization="Cluny Matric Higher Secondary School, Venkateshapuram, Katpadi, Vellore"
              date=""
              description="Completed 14 years of schooling till 12th standard with a strong academic foundation."
            />
          </ResumeSection>

          {/* Accomplishments Section */}
          <ResumeSection icon={Award} title="Accomplishments & Certifications" color="neon-purple">
            <div className="glass p-6 md:p-8 rounded-2xl border border-white/5 space-y-3">
              <ul className="list-disc ml-5 space-y-2 text-gray-400">
                <li><strong className="text-white">Certified Software Engineer</strong> on HackerRank, demonstrating strong programming and problem-solving abilities.</li>
                <li>Completed <strong className="text-white">In-Plant Training in Web Development</strong>, with hands-on experience in HTML, CSS, PHP, MySQL, and building dynamic websites.</li>
                <li>Experienced in <strong className="text-white">Power BI</strong>, creating interactive dashboards, graphs, and KPI reports for data-driven decision-making.</li>
                <li>Skilled in <strong className="text-white">Java programming</strong>, communication, and content development for technical and training purposes.</li>
                <li>Currently advancing expertise in <strong className="text-white">MERN stack</strong> (MongoDB, Express.js, React.js, Node.js) for modern full-stack development.</li>
              </ul>
            </div>
          </ResumeSection>

          {/* Core Skills Section */}
          <ResumeSection icon={Code} title="Technical Proficiencies" color="neon-green">
            <div className="glass p-6 rounded-2xl border border-white/5 flex flex-wrap gap-3">
              {["HTML/CSS", "PHP", "JavaScript", "MongoDB", "Java", "Python", "Power BI", "Data Analytics"].map((skill) => (
                <span key={skill} className="px-4 py-2 bg-dark-900 rounded-lg text-sm font-medium text-gray-300 border border-white/10 hover:border-white/30 transition-colors">
                  {skill}
                </span>
              ))}
            </div>
            
            <div className="glass p-6 rounded-2xl border border-white/5 mt-4">
              <h3 className="text-white font-bold mb-2">Languages</h3>
              <p className="text-gray-400 capitalize">Tamil, English</p>
            </div>
          </ResumeSection>
        </div>
      </div>
    </div>
  );
}

function ResumeSection({ icon: Icon, title, children, color }: { icon: any, title: string, children: React.ReactNode, color: string }) {
  return (
    <section>
      <div className="flex items-center gap-4 mb-6">
        <div className={cn(`p-3 rounded-xl bg-${color}/10`)}>
          <Icon className={`w-6 h-6 text-${color}`} />
        </div>
        <h2 className="text-2xl font-bold text-white">{title}</h2>
      </div>
      <div className="space-y-6">
        {children}
      </div>
    </section>
  );
}

function ResumeItem({ title, organization, date, description }: { title: string, organization: string, date: string, description: React.ReactNode }) {
  return (
    <div className="glass p-6 md:p-8 rounded-2xl border border-white/5 relative overflow-hidden group hover:border-white/20 transition-all">
      <div className="absolute left-0 top-0 w-1 h-full bg-gradient-to-b from-white/5 to-white/20 group-hover:from-neon-purple group-hover:to-neon-blue transition-colors duration-500" />
      <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 mb-4">
        <div>
          <h3 className="text-xl font-bold text-white mb-1 group-hover:text-neon-blue transition-colors duration-300">{title}</h3>
          <p className="text-neon-purple font-medium">{organization}</p>
        </div>
        {date && (
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-dark-900 border border-white/10 text-sm text-gray-400 whitespace-nowrap">
            {date}
          </div>
        )}
      </div>
      <div className="text-gray-400 leading-relaxed text-sm md:text-base">
        {description}
      </div>
    </div>
  );
}
