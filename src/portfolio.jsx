import React, { useState, useEffect } from 'react';
import { 
  User, Mail, Phone, MapPin, Briefcase, GraduationCap, 
  Award, Globe, CheckCircle2, Send, 
  Menu, X, Shield, Target, Users, Heart, ArrowRight,
  ExternalLink, Download, Calendar, Building2
} from 'lucide-react';

const Portfolio = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleRequestResume = () => {
    window.location.href = 'mailto:hamissiba@gmail.com?subject=Resume Request - Hamissi Banyuzuriyeho&body=Dear Hamissi,%0D%0A%0D%0AI would like to request your full resume/CV. Please send it at your earliest convenience.%0D%0A%0D%0AThank you,%0D%0A';
  };

  const education = [
    {
      year: "2023",
      degree: "Master of Development Studies",
      institution: "Kigali Independent University",
      status: "Completed"
    },
    {
      year: "2007",
      degree: "Bachelor Degree in Social Sciences (Sociology)",
      institution: "National University of Rwanda",
      status: "Completed"
    },
    {
      year: "2000",
      degree: "Certificate in Law and Administration",
      institution: "Groupe Scolaire IMENA APEEDUC",
      status: "Completed"
    }
  ];

  const experience = [
    {
      years: "2019 - 2024",
      role: "Ideas Box Officer",
      org: "Humanity & Inclusion, Rwanda",
      location: "Nyabiheke Refugee Camp",
      desc: "Project focused on strengthening inclusion and participation of persons with specific needs in humanitarian interventions.",
      tags: ["Refugee Support", "Inclusion", "Humanitarian Logistics"]
    },
    {
      years: "2017 - 2019",
      role: "Ideas Box Officer",
      org: "Humanity & Inclusion, Rwanda",
      location: "Mahama Refugee Camp",
      desc: "Strengthening access to services for persons with specific needs, mental health, and psycho-social support needs.",
      tags: ["Mental Health", "Service Access", "Psycho-social Support"]
    },
    {
      years: "2016 - 2017",
      role: "Project Assistant",
      org: "LIPRODHOR-Rwanda",
      location: "Kigali, Rwanda",
      desc: "Supported the Rwandan Ligue for the defense and promotion of human rights.",
      tags: ["Human Rights", "Advocacy", "Legal Defense"]
    },
    {
      years: "2014 - 2015",
      role: "Research & Documentation Officer",
      org: "Peace Tree Network (PTN-Kenya)",
      location: "Nairobi, Kenya",
      desc: "Managed research and documentation on peacebuilding and conflict resolution across the Great Lakes region.",
      tags: ["Research", "Documentation", "Peacebuilding"]
    },
    {
      years: "2009 - 2014",
      role: "Headteacher / School Management",
      org: "Rusizi District Schools",
      location: "Kamembe & Nkombo Sectors",
      desc: "Directed school operations, managed staff, and implemented educational standards in the Rusizi District.",
      tags: ["Leadership", "Education Management", "Administration"]
    }
  ];

  const certifications = [
    { year: "2024", title: "Training on Stress Management", provider: "GIZ Rwanda" },
    { year: "2023", title: "PSEA and Safeguarding Training", provider: "Humanity & Inclusion" },
    { year: "2018", title: "Prevention of Sexual Exploitation and Abuse (PSEA)", provider: "UNHCR Rwanda" },
    { year: "2015", title: "Conflict Resolution, Peace Building & Reconciliation", provider: "HEKIMA Institute, Nairobi" },
    { year: "2015", title: "Human Development and Human Rights", provider: "HEKIMA Institute, Nairobi" },
    { year: "2013", title: "UNESCO Clubs Management", provider: "UNESCO, Kigali" }
  ];

  return (
    <div className="bg-white text-gray-900 font-sans antialiased">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/95 backdrop-blur-lg shadow-sm' : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-3">
              <div className="relative">
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-emerald-600 to-emerald-700 flex items-center justify-center shadow-lg shadow-emerald-500/30">
                  <span className="text-white font-bold text-lg">HB</span>
                </div>
                <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-emerald-400 rounded-full border-2 border-white"></div>
              </div>
              <div className="hidden sm:block">
                <div className="text-sm font-bold text-gray-900">Hamissi Banyuzuriyeho</div>
                <div className="text-xs text-gray-500">Humanitarian Leader</div>
              </div>
            </div>
            
            <div className="hidden lg:flex items-center space-x-1">
              {['About', 'Experience', 'Education', 'Contact'].map((item) => (
                <a 
                  key={item} 
                  href={`#${item.toLowerCase()}`} 
                  className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-all"
                >
                  {item}
                </a>
              ))}
            </div>

            <button 
              onClick={handleRequestResume}
              className="hidden lg:flex items-center space-x-2 px-5 py-2.5 bg-gradient-to-r from-emerald-600 to-emerald-700 text-white text-sm font-medium rounded-lg hover:shadow-lg hover:shadow-emerald-500/30 transition-all"
            >
              <Download size={16} />
              <span>Request Resume</span>
            </button>

            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)} 
              className="lg:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="lg:hidden border-t border-gray-100 py-4">
              <div className="space-y-1">
                {['About', 'Experience', 'Education', 'Contact'].map((item) => (
                  <a
                    key={item}
                    href={`#${item.toLowerCase()}`}
                    onClick={() => setIsMenuOpen(false)}
                    className="block px-4 py-3 text-base font-medium text-gray-700 hover:bg-emerald-50 hover:text-emerald-600 rounded-lg transition-colors"
                  >
                    {item}
                  </a>
                ))}
                <button
                  onClick={handleRequestResume}
                  className="w-full mt-2 px-4 py-3 bg-gradient-to-r from-emerald-600 to-emerald-700 text-white text-sm font-medium rounded-lg"
                >
                  Request Resume
                </button>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20">
        {/* Background Pattern */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-br from-emerald-50 to-transparent rounded-full blur-3xl opacity-50"></div>
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-gradient-to-tr from-emerald-100 to-transparent rounded-full blur-3xl opacity-30"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-8">
              <div className="inline-flex items-center space-x-2 px-4 py-2 bg-emerald-50 border border-emerald-200 rounded-full">
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                <span className="text-sm font-medium text-emerald-700">Available for Projects</span>
              </div>

              <div className="space-y-6">
                <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight">
                  <span className="text-gray-900">Hamissi</span>
                  <br />
                  <span className="bg-gradient-to-r from-emerald-600 to-emerald-700 bg-clip-text text-transparent">
                    Banyuzuriyeho
                  </span>
                </h1>
                
                <div className="flex items-center space-x-4">
                  <div className="h-1 w-12 bg-gradient-to-r from-emerald-600 to-emerald-400 rounded-full"></div>
                  <p className="text-xl text-gray-600 font-medium">
                    Humanitarian Professional
                  </p>
                </div>
              </div>

              <p className="text-lg text-gray-600 leading-relaxed max-w-xl">
                Dedicated humanitarian worker with <span className="font-semibold text-emerald-600">15+ years</span> of experience in refugee camp management, 
                inclusion programs, and human rights advocacy across the Great Lakes Region.
              </p>

              <div className="flex flex-wrap gap-4">
                <a
                  href="#contact"
                  className="group inline-flex items-center space-x-2 px-6 py-3.5 bg-gradient-to-r from-emerald-600 to-emerald-700 text-white font-medium rounded-lg hover:shadow-lg hover:shadow-emerald-500/30 transition-all"
                >
                  <span>Get in Touch</span>
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </a>
                <a
                  href="#experience"
                  className="inline-flex items-center space-x-2 px-6 py-3.5 bg-white border-2 border-gray-200 text-gray-700 font-medium rounded-lg hover:border-emerald-600 hover:text-emerald-600 transition-all"
                >
                  <span>View Experience</span>
                </a>
              </div>

              <div className="flex items-center space-x-4 pt-4">
                <a
                  href="mailto:hamissiba@gmail.com"
                  className="w-11 h-11 flex items-center justify-center bg-gray-100 hover:bg-emerald-50 text-gray-600 hover:text-emerald-600 rounded-lg transition-all"
                >
                  <Mail size={20} />
                </a>
                <a
                  href="tel:+250788540469"
                  className="w-11 h-11 flex items-center justify-center bg-gray-100 hover:bg-emerald-50 text-gray-600 hover:text-emerald-600 rounded-lg transition-all"
                >
                  <Phone size={20} />
                </a>
              </div>
            </div>

            {/* Right - Profile Card */}
            <div className="lg:ml-auto max-w-md w-full">
              <div className="relative">
                {/* Decorative Element */}
                <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-3xl blur-2xl opacity-20"></div>
                
                <div className="relative bg-white rounded-3xl shadow-xl shadow-gray-200/50 border border-gray-100 overflow-hidden">
                  {/* Profile Image */}
                  <div className="relative h-80 bg-gradient-to-br from-gray-100 to-gray-50">
                    <img 
                      src="/his_image.jpg" 
                      alt="Hamissi Banyuzuriyeho" 
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent"></div>
                  </div>

                  {/* Stats */}
                  <div className="p-6 space-y-4">
                    {[
                      { icon: Briefcase, label: 'Experience', value: '15+ Years', color: 'emerald' },
                      { icon: Target, label: 'Education', value: "Master's Degree", color: 'blue' },
                      { icon: MapPin, label: 'Location', value: 'Rwanda', color: 'rose' }
                    ].map((item, idx) => (
                      <div key={idx} className="flex items-center space-x-4">
                        <div className={`w-12 h-12 flex items-center justify-center bg-${item.color}-50 rounded-xl`}>
                          <item.icon className={`w-5 h-5 text-${item.color}-600`} />
                        </div>
                        <div className="flex-1">
                          <p className="text-xs text-gray-500 font-medium">{item.label}</p>
                          <p className="text-sm font-semibold text-gray-900">{item.value}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gradient-to-r from-emerald-600 to-emerald-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: 'Years Experience', value: '15+' },
              { label: 'Projects Managed', value: '12+' },
              { label: 'Countries Worked', value: '3+' },
              { label: 'Communities Served', value: '1000s' }
            ].map((stat, idx) => (
              <div key={idx} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-white mb-2">{stat.value}</div>
                <div className="text-sm text-emerald-100 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div className="space-y-8">
              <div className="space-y-4">
                <div className="inline-block px-4 py-1.5 bg-emerald-50 text-emerald-700 text-xs font-semibold rounded-full uppercase tracking-wider">
                  Profile
                </div>
                <h2 className="text-4xl lg:text-5xl font-bold text-gray-900">
                  About Me
                </h2>
                <div className="h-1 w-20 bg-gradient-to-r from-emerald-600 to-emerald-400 rounded-full"></div>
              </div>

              <div className="space-y-6 text-lg leading-relaxed text-gray-600">
                <p>
                  I am a dedicated humanitarian worker with extensive experience in managing humanitarian 
                  interventions, particularly focused on <span className="font-semibold text-gray-900">inclusion and access to services</span> for persons with 
                  specific needs.
                </p>
                <p>
                  My work with organizations like <span className="font-semibold text-gray-900">Humanity & Inclusion</span> has centered on strengthening 
                  participation of refugees and vulnerable populations in Rwanda. My expertise spans project 
                  management, conflict resolution, peacebuilding, human rights advocacy, and community development.
                </p>
                <p>
                  I am passionate about creating sustainable solutions that empower communities and promote 
                  social inclusion across the Great Lakes Region.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-4">
                <div className="group p-6 bg-gradient-to-br from-emerald-50 to-white rounded-2xl border border-emerald-100 hover:shadow-lg transition-all">
                  <Heart className="w-8 h-8 mb-3 text-emerald-600" />
                  <h3 className="text-base font-bold text-gray-900 mb-1">Passion</h3>
                  <p className="text-sm text-gray-600">Community Empowerment</p>
                </div>

                <div className="group p-6 bg-gradient-to-br from-blue-50 to-white rounded-2xl border border-blue-100 hover:shadow-lg transition-all">
                  <Users className="w-8 h-8 mb-3 text-blue-600" />
                  <h3 className="text-base font-bold text-gray-900 mb-1">Focus</h3>
                  <p className="text-sm text-gray-600">Refugee Support</p>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-white rounded-2xl shadow-lg shadow-gray-200/50 border border-gray-100 p-8">
                <h3 className="text-xl font-bold mb-6 text-gray-900 flex items-center">
                  <User className="w-5 h-5 mr-2 text-emerald-600" />
                  Personal Details
                </h3>
                <div className="space-y-5">
                  {[
                    { icon: Calendar, label: 'Date of Birth', value: '21st April 1979' },
                    { icon: Phone, label: 'Phone', value: '+250 788 540 469' },
                    { icon: Mail, label: 'Email', value: 'hamissiba@gmail.com' },
                    { icon: Globe, label: 'Nationality', value: 'Rwandan' },
                    { icon: Heart, label: 'Status', value: 'Married' }
                  ].map((detail, idx) => (
                    <div key={idx} className="flex items-start space-x-3 pb-5 border-b border-gray-100 last:border-0 last:pb-0">
                      <detail.icon className="w-5 h-5 text-gray-400 mt-0.5" />
                      <div className="flex-1">
                        <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
                          {detail.label}
                        </h4>
                        <p className="font-medium text-gray-900">{detail.value}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-24 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16 space-y-4">
            <div className="inline-block px-4 py-1.5 bg-emerald-50 text-emerald-700 text-xs font-semibold rounded-full uppercase tracking-wider">
              Career Journey
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900">
              Professional Experience
            </h2>
            <div className="h-1 w-20 bg-gradient-to-r from-emerald-600 to-emerald-400 rounded-full"></div>
          </div>
          
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-emerald-600 via-emerald-400 to-emerald-200 hidden md:block"></div>

            <div className="space-y-12">
              {experience.map((exp, idx) => (
                <div 
                  key={idx} 
                  className="relative md:pl-20"
                >
                  {/* Timeline Dot */}
                  <div className="absolute left-6 top-0 w-5 h-5 bg-white border-4 border-emerald-600 rounded-full hidden md:block shadow-lg"></div>
                  
                  <div className="bg-white rounded-2xl shadow-lg shadow-gray-200/50 border border-gray-100 p-8 hover:shadow-xl transition-all">
                    <div className="space-y-4">
                      <div className="flex items-start justify-between flex-wrap gap-4">
                        <div className="space-y-3">
                          <span className="inline-block px-3 py-1 bg-emerald-50 text-emerald-700 text-xs font-bold rounded-lg">
                            {exp.years}
                          </span>
                          <h3 className="text-2xl font-bold text-gray-900">{exp.role}</h3>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-4 text-gray-600">
                        <div className="flex items-center space-x-2">
                          <Building2 className="w-4 h-4 text-emerald-600" />
                          <span className="font-medium">{exp.org}</span>
                        </div>
                        <span className="text-gray-300">•</span>
                        <div className="flex items-center space-x-2">
                          <MapPin className="w-4 h-4 text-emerald-600" />
                          <span>{exp.location}</span>
                        </div>
                      </div>

                      <p className="text-gray-600 leading-relaxed">
                        {exp.desc}
                      </p>

                      <div className="flex flex-wrap gap-2 pt-2">
                        {exp.tags.map(tag => (
                          <span 
                            key={tag} 
                            className="px-3 py-1.5 bg-gray-50 text-gray-700 text-xs font-medium rounded-lg border border-gray-200"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16 space-y-4">
            <div className="inline-block px-4 py-1.5 bg-emerald-50 text-emerald-700 text-xs font-semibold rounded-full uppercase tracking-wider">
              Academic Background
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900">
              Education
            </h2>
            <div className="h-1 w-20 bg-gradient-to-r from-emerald-600 to-emerald-400 rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {education.map((edu, idx) => (
              <div 
                key={idx} 
                className="group bg-white rounded-2xl shadow-lg shadow-gray-200/50 border border-gray-100 p-8 hover:shadow-xl hover:border-emerald-200 transition-all"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <GraduationCap className="text-emerald-600" size={28} />
                </div>
                
                <div className="text-sm font-bold text-emerald-600 mb-3">{edu.year}</div>
                <h3 className="text-lg font-bold text-gray-900 mb-3 leading-tight">
                  {edu.degree}
                </h3>
                <p className="text-gray-600 font-medium text-sm mb-4 leading-relaxed">{edu.institution}</p>
                <div className="flex items-center space-x-2 text-xs font-medium text-gray-500">
                  <CheckCircle2 size={14} className="text-emerald-600" />
                  <span>{edu.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16 space-y-4">
            <div className="inline-block px-4 py-1.5 bg-emerald-50 text-emerald-700 text-xs font-semibold rounded-full uppercase tracking-wider">
              Professional Development
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900">
              Certifications & Training
            </h2>
            <div className="h-1 w-20 bg-gradient-to-r from-emerald-600 to-emerald-400 rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {certifications.map((cert, idx) => (
              <div 
                key={idx} 
                className="group flex items-start space-x-4 p-6 bg-white rounded-xl border border-gray-100 hover:shadow-lg hover:border-emerald-200 transition-all"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-emerald-600 to-emerald-700 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform shadow-lg shadow-emerald-500/30">
                  <Award size={20} className="text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-bold text-gray-900 text-sm leading-tight mb-1">
                    {cert.title}
                  </h4>
                  <p className="text-xs text-gray-500">
                    {cert.provider} • {cert.year}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-900 via-gray-800 to-emerald-900">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <div className="mb-12 space-y-4">
                <div className="inline-block px-4 py-1.5 bg-emerald-500/20 text-emerald-300 text-xs font-semibold rounded-full uppercase tracking-wider">
                  Expertise
                </div>
                <h2 className="text-4xl font-bold text-white">Core Competencies</h2>
                <div className="h-1 w-20 bg-gradient-to-r from-emerald-400 to-emerald-600 rounded-full"></div>
              </div>
              
              <div className="space-y-8">
                {[
                  { name: 'Humanitarian Project Management', level: 95 },
                  { name: 'Refugee Camp Operations', level: 92 },
                  { name: 'Inclusion & Safeguarding', level: 90 },
                  { name: 'Human Rights Advocacy', level: 88 },
                  { name: 'Conflict Resolution', level: 85 }
                ].map((skill, idx) => (
                  <div key={idx}>
                    <div className="flex justify-between items-center mb-3">
                      <span className="font-medium text-gray-200">{skill.name}</span>
                      <span className="text-emerald-400 font-bold text-sm">{skill.level}%</span>
                    </div>
                    <div className="h-2 w-full bg-gray-700/50 rounded-full overflow-hidden backdrop-blur">
                      <div 
                        className="h-full bg-gradient-to-r from-emerald-400 to-emerald-600 rounded-full transition-all duration-1000 shadow-lg shadow-emerald-500/50" 
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-8">
              <div className="flex items-center space-x-3 mb-8">
                <div className="w-12 h-12 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-xl flex items-center justify-center">
                  <Globe className="text-white" size={24} />
                </div>
                <h3 className="text-2xl font-bold text-white">Languages</h3>
              </div>
              <div className="space-y-4">
                {[
                  { name: 'English', level: 'Fluent / Professional' },
                  { name: 'French', level: 'Fluent / Professional' },
                  { name: 'Kinyarwanda', level: 'Native Language' }
                ].map((lang, idx) => (
                  <div 
                    key={idx} 
                    className="group flex justify-between items-center p-5 bg-white/5 hover:bg-white/10 rounded-xl border border-white/10 hover:border-emerald-400/30 transition-all"
                  >
                    <span className="font-bold text-white">{lang.name}</span>
                    <span className="text-xs font-medium text-emerald-300 px-3 py-1.5 bg-emerald-500/20 rounded-lg">
                      {lang.level}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="text-center space-y-6 mb-16">
            <div className="inline-block px-4 py-1.5 bg-emerald-50 text-emerald-700 text-xs font-semibold rounded-full uppercase tracking-wider">
              Get In Touch
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900">
              Let's Connect
            </h2>
            <div className="h-1 w-20 bg-gradient-to-r from-emerald-600 to-emerald-400 rounded-full mx-auto"></div>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Open to discussing new humanitarian missions, social development projects, 
              and collaborative opportunities.
            </p>
          </div>

          <div className="grid sm:grid-cols-3 gap-6 mb-12">
            {[
              { icon: Phone, label: 'Phone', value: '+250 788 540 469', href: 'tel:+250788540469', color: 'emerald' },
              { icon: Mail, label: 'Email', value: 'hamissiba@gmail.com', href: 'mailto:hamissiba@gmail.com', color: 'blue' },
              { icon: MapPin, label: 'Location', value: 'Rwanda', color: 'rose' }
            ].map((contact, idx) => (
              <a
                key={idx}
                href={contact.href || '#'}
                className={`group p-8 text-center bg-white rounded-2xl shadow-lg shadow-gray-200/50 border border-gray-100 hover:shadow-xl hover:border-${contact.color}-200 transition-all ${!contact.href && 'pointer-events-none'}`}
              >
                <div className={`w-14 h-14 mx-auto mb-4 bg-${contact.color}-50 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform`}>
                  <contact.icon className={`w-6 h-6 text-${contact.color}-600`} />
                </div>
                <h3 className="font-semibold mb-2 text-gray-900">{contact.label}</h3>
                <p className="text-sm text-gray-600 break-all">{contact.value}</p>
              </a>
            ))}
          </div>

          <div className="relative overflow-hidden bg-gradient-to-r from-emerald-600 to-emerald-700 rounded-3xl p-12 text-center shadow-xl shadow-emerald-500/30">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32 blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full -ml-32 -mb-32 blur-3xl"></div>
            
            <div className="relative z-10">
              <h3 className="text-3xl font-bold mb-4 text-white">Ready to Collaborate?</h3>
              <p className="mb-8 max-w-xl mx-auto text-lg text-emerald-50">
                I'm open to discussing new opportunities in humanitarian work and social development. 
                Let's make a difference together.
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <a
                  href="mailto:hamissiba@gmail.com"
                  className="inline-flex items-center space-x-2 px-6 py-3.5 bg-white text-emerald-700 font-semibold rounded-lg hover:bg-emerald-50 shadow-lg transition-all"
                >
                  <Send className="w-5 h-5" />
                  <span>Send Email</span>
                </a>
                <button
                  onClick={handleRequestResume}
                  className="inline-flex items-center space-x-2 px-6 py-3.5 bg-transparent border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-emerald-700 transition-all"
                >
                  <Download className="w-5 h-5" />
                  <span>Request Resume</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 sm:px-6 lg:px-8 bg-gray-50 border-t border-gray-200">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start space-x-3 mb-2">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-emerald-600 to-emerald-700 flex items-center justify-center shadow-lg shadow-emerald-500/30">
                  <span className="text-white font-bold">HB</span>
                </div>
                <p className="font-bold text-lg text-gray-900">Hamissi Banyuzuriyeho</p>
              </div>
              <p className="text-sm text-gray-600">
                Humanitarian Professional • Development Studies
              </p>
            </div>

            <div className="flex items-center space-x-4">
              <a
                href="mailto:hamissiba@gmail.com"
                className="w-10 h-10 flex items-center justify-center bg-white border border-gray-200 hover:border-emerald-600 text-gray-600 hover:text-emerald-600 rounded-lg transition-all"
              >
                <Mail size={18} />
              </a>
              <a
                href="tel:+250788540469"
                className="w-10 h-10 flex items-center justify-center bg-white border border-gray-200 hover:border-emerald-600 text-gray-600 hover:text-emerald-600 rounded-lg transition-all"
              >
                <Phone size={18} />
              </a>
            </div>
          </div>

          <div className="pt-8 mt-8 border-t border-gray-200 text-center text-sm text-gray-600">
            <p>
              © {new Date().getFullYear()} Hamissi Banyuzuriyeho. All rights reserved. 
              <span className="mx-2">•</span>
              Developed by{' '}
              <a 
                className="text-emerald-600 font-semibold hover:underline" 
                href="https://happy-rw-dev.netlify.app"
                target="_blank"
                rel="noopener noreferrer"
              >
                Iradukunda Happy
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Portfolio;