'use client';

import { useState, useRef, useEffect } from 'react';

// Knowledge base about Benson Gitau Mungai - Data Analyst (from resume)
const knowledgeBase = {
  personal: {
    name: "Benson Gitau Mungai",
    title: "Data Analyst",
    location: "Brisbane, QLD, Australia",
    relocate: "Willing to relocate",
    phone: "0426187157",
    email: "bensongitau22@gmail.com",
    linkedin: "https://www.linkedin.com/in/benson-gitau-mungai-a296a3208/",
    github: "https://github.com/bensongitau22-hue",
    summary: "Data Analyst with strong technical foundation in data processing, visualization, and database management. Experienced in working with large datasets using SQL (PostgreSQL, MySQL), Python, and modern analytics tools. Proven ability to extract insights from complex data sources, build interactive dashboards, and communicate findings to stakeholders. Background in full-stack development provides unique expertise in building data pipelines, API integrations, and automated reporting systems. Skilled in translating business requirements into actionable data solutions. Strong problem-solver with excellent attention to detail and ability to collaborate effectively in cross-functional team environments."
  },
  education: {
    degree: "Master of Information Technology",
    institution: "Asia Pacific International College (APIC)",
    campus: "Brisbane Campus",
    location: "QLD, Australia",
    full: "Master of Information Technology from Asia Pacific International College (APIC), Brisbane Campus, QLD, Australia"
  },
  skills: {
    dataAnalysis: ["Python (Pandas, NumPy)", "Data Cleaning & Transformation", "Statistical Analysis", "Dashboard Development", "Reporting & Insights", "Excel/Spreadsheets"],
    database: ["PostgreSQL", "MySQL", "MongoDB", "DynamoDB", "Supabase", "Query Optimization", "Schema Design", "Indexing Strategies", "Data Modelling"],
    programming: ["Python", "SQL", "TypeScript", "JavaScript"],
    dataTools: ["Jupyter Notebooks", "Vector Databases (ChromaDB, Upstash)", "REST APIs", "GraphQL", "ETL Processes"],
    cloud: ["AWS (S3, Lambda, DynamoDB)", "Vercel", "Supabase", "Docker", "CI/CD Pipelines"],
    visualization: ["Admin Dashboards", "Real-Time Data Synchronization", "Analytics Interfaces", "Data Documentation"],
    collaboration: ["Git", "GitHub", "Bitbucket", "Jira", "Confluence", "Code Reviews"],
    soft: ["Problem-Solving", "Attention to Detail", "Cross-Functional Communication", "Stakeholder Collaboration", "Analytical Thinking", "Independent Work"]
  },
  experience: [
    {
      role: "AI Data Analyst",
      company: "Ausbiz Consulting",
      period: "September 2025 – December 2025",
      type: "Fully Remote",
      description: "Worked as a Data Analyst, delivering data-driven solutions and analytics platforms for clients across healthcare, finance, and education sectors.",
      achievements: [
        "Designed and implemented PostgreSQL database schemas with optimized indexing strategies and query optimization for efficient data retrieval and analysis",
        "Built analytics dashboards and reporting interfaces for real-time data visualization and business intelligence",
        "Extracted, transformed, and loaded (ETL) data from multiple sources using Python and SQL for comprehensive analysis",
        "Integrated third-party APIs (Google Calendar, Gmail API, Twilio) to aggregate and analyse operational data across platforms",
        "Developed automated reporting systems and data pipelines to streamline recurring analysis tasks",
        "Collaborated with cross-functional stakeholders to gather requirements, identify KPIs, and deliver actionable insights meeting business needs",
        "Created comprehensive data documentation and technical reports following best practices for knowledge transfer",
        "Troubleshot data quality issues and implemented validation processes to ensure accuracy and reliability of analytics outputs"
      ]
    },
    {
      role: "Data Analyst (Internship)",
      company: "Ausbiz Consulting",
      period: "January 2025 – August 2025",
      description: "Completed intensive program focused on data analysis, business intelligence, and building production-ready analytics solutions.",
      achievements: [
        "Participated in all phases of data projects, from requirements gathering and data exploration to insight delivery and presentation",
        "Designed and implemented PostgreSQL database schemas with optimized indexing and query performance for analytical workloads",
        "Created admin dashboards for system monitoring and analytics with real-time data synchronization and visualization",
        "Applied statistical analysis and data transformation techniques to extract meaningful insights from complex datasets",
        "Developed efficient pagination patterns and query optimization strategies for handling large-scale data retrieval",
        "Collaborated with technical mentors to analyse business requirements and deliver data-driven solutions meeting objectives",
        "Documented analytical methodologies, data dictionaries, and technical solutions following industry standards"
      ]
    }
  ],
  projects: [
    {
      name: "Food RAG System – Data Analytics Platform for Restaurant Operations",
      year: "2024",
      type: "Client Project",
      description: "Developed a data-driven platform providing intelligent access to menu information, recipes, and operational analytics for a restaurant client.",
      technologies: ["Python", "PostgreSQL", "Next.js", "React", "Tailwind CSS"],
      achievements: [
        "Integrated multiple data sources through efficient API design and ETL processes",
        "Delivered actionable insights enabling data-driven business decisions",
        "Implemented comprehensive data validation and documentation"
      ]
    },
    {
      name: "AI Receptionist – Automated Business Analytics Platform",
      year: "2025",
      type: "Client Project",
      description: "Built an automated platform integrating multiple data sources for appointment analytics and business operations reporting.",
      technologies: ["Python", "Twilio", "Google Calendar API", "Gmail API", "Cloud Database"],
      achievements: [
        "Aggregated data from multiple third-party sources for unified business reporting",
        "Built automated data pipelines with comprehensive error handling and logging",
        "Delivered operational analytics enabling improved business decision-making"
      ]
    },
    {
      name: "Digital Twin Portfolio – Interactive Analytics Dashboard",
      year: "2025",
      type: "Personal Project",
      description: "Built a production-grade web application demonstrating data visualization and interactive analytics capabilities.",
      technologies: ["React 19", "TypeScript", "Vector Database (Upstash)", "RESTful API", "GraphQL"],
      achievements: [
        "Designed scalable data architecture for efficient querying and retrieval",
        "Implemented robust data handling with comprehensive error management",
        "Created well-documented, maintainable codebase following best practices"
      ]
    },
    {
      name: "Voyager AI – Travel Data Analytics Platform",
      year: "2025",
      type: "Personal Project",
      description: "Developed a sophisticated application demonstrating data analysis and AI integration capabilities.",
      technologies: ["PostgreSQL (Supabase)", "Google Gemini AI", "User Analytics"],
      achievements: [
        "Optimized schema design for user behaviour and preference analytics",
        "Third-party API integration for intelligent data processing",
        "User authentication tracking and data persistence for behavioural analysis"
      ]
    },
    // Portfolio projects
    {
      name: "Sales Performance Dashboard - TechGear Co.",
      type: "Portfolio Project",
      description: "Comprehensive sales dashboard analyzing trends, revenue metrics, and customer behavior patterns.",
      technologies: ["Power BI", "SQL", "Excel"],
      highlights: ["Real-time revenue tracking", "Monthly trend analysis", "Product performance metrics"],
      link: "/dashboard/sales"
    },
    {
      name: "Customer Segmentation Analysis - BeanStream Coffee Co.",
      type: "Portfolio Project",
      description: "Advanced RFM analysis for subscription coffee service with 12,847 customers.",
      technologies: ["Python", "Pandas", "Scikit-learn"],
      highlights: ["7 customer segments", "87.5% retention rate", "LTV:CAC ratio 10.8x"],
      link: "/dashboard/customers"
    },
    {
      name: "Predictive Analytics Model - GreenLeaf Organics",
      type: "Portfolio Project",
      description: "SARIMA model for demand forecasting with 87.3% accuracy.",
      technologies: ["SARIMA", "Python", "Time Series Analysis"],
      highlights: ["87.3% accuracy", "23.7% waste reduction", "$289K revenue opportunity"],
      link: "/dashboard/predictions"
    }
  ],
  certifications: [
    {
      name: "AWS Cloud Foundations Training Badge",
      issuer: "AWS",
      description: "Completed AWS certification covering cloud fundamentals, core services, and hands-on labs. Proficiency in AWS architecture, data storage services (S3, DynamoDB), and cloud deployment. Member of AWS Emerging Talent Community."
    },
    {
      name: "Data Analysis with AI",
      issuer: "Ausbiz Consulting",
      period: "August 2025 – October 2025",
      description: "10-week industry-led program with hands-on technical projects. Focus on data analytics, statistical analysis, and business problem-solving. Applied AI tools for data analysis and insight generation."
    }
  ],
  references: [
    {
      name: "Callum Bir",
      title: "Managing Director, Ausbiz Consulting",
      relationship: "Technical Mentor & Program Supervisor",
      availability: "Available upon request"
    },
    {
      name: "Rosalyne Maina",
      company: "Technology One",
      phone: "0406727569"
    }
  ]
};

// Simple RAG - retrieves relevant context based on query
function retrieveContext(query: string): string {
  const lowerQuery = query.toLowerCase();
  let context = "";

  // Check for personal information queries
  if (lowerQuery.includes("name") || lowerQuery.includes("who") || lowerQuery.includes("introduce")) {
    context += `Name: ${knowledgeBase.personal.name}\n`;
    context += `Title: ${knowledgeBase.personal.title}\n`;
    context += `Location: ${knowledgeBase.personal.location}\n`;
    context += `Summary: ${knowledgeBase.personal.summary}\n\n`;
  }

  // Check for education queries
  if (lowerQuery.includes("education") || lowerQuery.includes("degree") || lowerQuery.includes("study") || lowerQuery.includes("university") || lowerQuery.includes("master") || lowerQuery.includes("qualification")) {
    context += `Education:\n`;
    context += `${knowledgeBase.education.full}\n\n`;
  }

  // Check for contact information
  if (lowerQuery.includes("contact") || lowerQuery.includes("email") || lowerQuery.includes("reach") || lowerQuery.includes("phone")) {
    context += `Contact Information:\n`;
    context += `Phone: ${knowledgeBase.personal.phone}\n`;
    context += `Email: ${knowledgeBase.personal.email}\n`;
    context += `LinkedIn: ${knowledgeBase.personal.linkedin}\n`;
    context += `GitHub: ${knowledgeBase.personal.github}\n\n`;
  }

  // Check for skills queries
  if (lowerQuery.includes("skill") || lowerQuery.includes("technology") || lowerQuery.includes("tool") || lowerQuery.includes("know")) {
    context += `Technical Skills:\n`;
    context += `Data Analysis: ${knowledgeBase.skills.dataAnalysis.join(", ")}\n`;
    context += `Database: ${knowledgeBase.skills.database.join(", ")}\n`;
    context += `Programming: ${knowledgeBase.skills.programming.join(", ")}\n`;
    context += `Cloud: ${knowledgeBase.skills.cloud.join(", ")}\n`;
    context += `Visualization: ${knowledgeBase.skills.visualization.join(", ")}\n\n`;
  }

  // Check for experience queries
  if (lowerQuery.includes("experience") || lowerQuery.includes("work") || lowerQuery.includes("job") || lowerQuery.includes("company") || lowerQuery.includes("role")) {
    context += `Professional Experience:\n`;
    knowledgeBase.experience.forEach(exp => {
      context += `\n${exp.role} at ${exp.company} (${exp.period}):\n`;
      context += `${exp.description}\n`;
      context += `Key Achievements: ${exp.achievements.slice(0, 3).join("; ")}\n`;
    });
    context += `\n`;
  }

  // Check for project queries
  if (lowerQuery.includes("project") || lowerQuery.includes("portfolio") || lowerQuery.includes("built") || lowerQuery.includes("developed")) {
    context += `Projects:\n`;
    knowledgeBase.projects.slice(0, 5).forEach(project => {
      context += `\n${project.name}:\n`;
      context += `- ${project.description}\n`;
      context += `- Technologies: ${project.technologies.join(", ")}\n`;
    });
    context += `\n`;
  }

  // Check for certifications
  if (lowerQuery.includes("certification") || lowerQuery.includes("certificate") || lowerQuery.includes("aws") || lowerQuery.includes("qualified")) {
    context += `Certifications:\n`;
    knowledgeBase.certifications.forEach(cert => {
      context += `${cert.name} (${cert.issuer}): ${cert.description}\n`;
    });
    context += `\n`;
  }

  // If no specific context matched, provide general overview
  if (!context) {
    context = `${knowledgeBase.personal.name} is a ${knowledgeBase.personal.title}. ${knowledgeBase.personal.summary}\n`;
    context += `Education: ${knowledgeBase.education.full}\n`;
    context += `Key Skills: ${knowledgeBase.skills.dataAnalysis.slice(0, 3).join(", ")}\n`;
  }

  return context;
}

// Generate AI response based on context
function generateResponse(query: string, context: string): string {
  const lowerQuery = query.toLowerCase();

  // Greetings
  if (lowerQuery.match(/^(hi|hello|hey|greetings)/)) {
    return `Hello! I'm here to help you learn about ${knowledgeBase.personal.name}, a talented Data Analyst. What would you like to know? You can ask about his education, skills, projects, experience, certifications, or contact information.`;
  }

  // Personal introduction
  if (lowerQuery.includes("who") || lowerQuery.includes("introduce") || lowerQuery.includes("tell me about")) {
    return `${knowledgeBase.personal.name} is a ${knowledgeBase.personal.title} based in ${knowledgeBase.personal.location}. He is ${knowledgeBase.personal.relocate.toLowerCase()} for the right opportunity.\n\n${knowledgeBase.personal.summary}\n\nHe holds a ${knowledgeBase.education.degree} from ${knowledgeBase.education.institution} and is actively seeking Data Analyst roles.`;
  }

  // Education queries
  if (lowerQuery.includes("education") || lowerQuery.includes("degree") || lowerQuery.includes("study") || lowerQuery.includes("university") || lowerQuery.includes("master") || lowerQuery.includes("qualification")) {
    return `**Education**\n\n${knowledgeBase.personal.name} holds a ${knowledgeBase.education.full}.\n\nThis advanced degree provided him with comprehensive knowledge in information technology, data management, and analytical methods - forming the foundation for his career in data analytics.`;
  }

  // Contact information
  if (lowerQuery.includes("contact") || lowerQuery.includes("email") || lowerQuery.includes("reach") || lowerQuery.includes("phone") || lowerQuery.includes("hire")) {
    return `You can contact ${knowledgeBase.personal.name} through:\n\n📧 Email: ${knowledgeBase.personal.email}\n📱 Phone: ${knowledgeBase.personal.phone}\n💼 LinkedIn: ${knowledgeBase.personal.linkedin}\n💻 GitHub: ${knowledgeBase.personal.github}\n📍 Location: ${knowledgeBase.personal.location} (${knowledgeBase.personal.relocate})\n\nFeel free to reach out for Data Analyst opportunities, collaborations, or consultations!`;
  }

  // Skills
  if (lowerQuery.includes("skill") || lowerQuery.includes("technology") || lowerQuery.includes("tool")) {
    return `${knowledgeBase.personal.name} has comprehensive technical skills:\n\n📊 **Data Analysis:** ${knowledgeBase.skills.dataAnalysis.join(", ")}\n\n🗄️ **Database:** ${knowledgeBase.skills.database.join(", ")}\n\n💻 **Programming:** ${knowledgeBase.skills.programming.join(", ")}\n\n☁️ **Cloud:** ${knowledgeBase.skills.cloud.join(", ")}\n\n📈 **Visualization:** ${knowledgeBase.skills.visualization.join(", ")}\n\n🤝 **Collaboration:** ${knowledgeBase.skills.collaboration.join(", ")}`;
  }

  // Experience
  if (lowerQuery.includes("experience") || lowerQuery.includes("work history") || lowerQuery.includes("job") || lowerQuery.includes("company")) {
    let response = `**Professional Experience**\n\n`;
    knowledgeBase.experience.forEach((exp, i) => {
      response += `${i + 1}. **${exp.role}** at ${exp.company}\n`;
      response += `   Period: ${exp.period}\n`;
      response += `   ${exp.description}\n\n`;
      response += `   Key Achievements:\n`;
      exp.achievements.slice(0, 3).forEach(achievement => {
        response += `   • ${achievement}\n`;
      });
      response += `\n`;
    });
    return response;
  }

  // Projects
  if (lowerQuery.includes("project") || lowerQuery.includes("portfolio") || lowerQuery.includes("work sample") || lowerQuery.includes("built")) {
    let response = `**Recent Projects**\n\n`;
    knowledgeBase.projects.slice(0, 5).forEach((project, i) => {
      response += `${i + 1}. **${project.name}**\n`;
      response += `   ${project.description}\n`;
      response += `   Technologies: ${project.technologies.join(", ")}\n\n`;
    });
    response += `You can explore these projects in detail on the portfolio website!`;
    return response;
  }

  // Certifications
  if (lowerQuery.includes("certification") || lowerQuery.includes("certificate") || lowerQuery.includes("aws") || lowerQuery.includes("qualified")) {
    let response = `**Certifications**\n\n`;
    knowledgeBase.certifications.forEach((cert, i) => {
      response += `${i + 1}. **${cert.name}**\n`;
      response += `   Issuer: ${cert.issuer}\n`;
      response += `   ${cert.description}\n\n`;
    });
    return response;
  }

  // Python specific
  if (lowerQuery.includes("python")) {
    return `Yes! ${knowledgeBase.personal.name} is proficient in Python for data analysis. He uses Python with libraries like Pandas, NumPy for data processing and analysis. His Python skills are evident across multiple projects including the Food RAG System, AI Receptionist platform, and portfolio analytics dashboards.`;
  }

  // SQL specific
  if (lowerQuery.includes("sql")) {
    return `Absolutely! ${knowledgeBase.personal.name} has strong SQL expertise with ${knowledgeBase.skills.database.slice(0, 4).join(", ")}. He specializes in query optimization, schema design, indexing strategies, and data modelling. SQL is a core skill he uses daily in his work.`;
  }

  // AWS specific
  if (lowerQuery.includes("aws") || lowerQuery.includes("cloud")) {
    return `Yes! ${knowledgeBase.personal.name} is AWS certified with expertise in ${knowledgeBase.skills.cloud.join(", ")}. He holds an AWS Cloud Foundations Training Badge and is a member of the AWS Emerging Talent Community. His cloud skills include data storage services (S3, DynamoDB) and cloud deployment.`;
  }

  // Location/Relocation
  if (lowerQuery.includes("location") || lowerQuery.includes("where") || lowerQuery.includes("based") || lowerQuery.includes("relocate")) {
    return `${knowledgeBase.personal.name} is currently based in ${knowledgeBase.personal.location}.\n\n${knowledgeBase.personal.relocate} for the right Data Analyst opportunity. He has extensive experience working remotely and is open to both remote and on-site opportunities across Australia and internationally.`;
  }

  // Availability
  if (lowerQuery.includes("available") || lowerQuery.includes("looking") || lowerQuery.includes("hiring") || lowerQuery.includes("open to")) {
    return `${knowledgeBase.personal.name} has recently completed his role as an AI Data Analyst at Ausbiz Consulting (September 2025 – December 2025) and is actively seeking new Data Analyst opportunities!\n\n**Seeking:**\n• Full-time Data Analyst roles\n• Junior to Mid-level Data Analyst positions\n• Contract/Freelance data projects\n• Data consulting engagements\n\n**Location:** Currently based in ${knowledgeBase.personal.location}\n**Relocation:** ${knowledgeBase.personal.relocate}\n**Work Arrangement:** Open to remote, hybrid, or on-site\n\nContact him at ${knowledgeBase.personal.email} or ${knowledgeBase.personal.phone} to discuss Data Analyst opportunities!`;
  }

  // References
  if (lowerQuery.includes("reference") || lowerQuery.includes("recommendation") || lowerQuery.includes("referral")) {
    let response = `**Professional References**\n\n`;
    knowledgeBase.references.forEach((ref, i) => {
      response += `${i + 1}. ${ref.name}`;
      if (ref.title) response += ` - ${ref.title}`;
      if (ref.company) response += ` at ${ref.company}`;
      response += `\n`;
      if (ref.phone) response += `   Phone: ${ref.phone}\n`;
      if (ref.availability) response += `   ${ref.availability}\n`;
      response += `\n`;
    });
    return response;
  }

  // Default response using retrieved context
  if (context) {
    return `Based on your question, here's relevant information:\n\n${context}\n\nWould you like to know more about any specific aspect?`;
  }

  return `I'd be happy to help you learn more about ${knowledgeBase.personal.name}! I can answer questions about:\n\n• Education and qualifications\n• Skills and technical expertise\n• Professional experience\n• Portfolio projects and achievements\n• Certifications (AWS, Data Analysis with AI)\n• Contact information and availability\n\nWhat would you like to know?`;
}

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: `Hi! I'm Benson's AI assistant. I can answer questions about his skills, projects, experience, and more. What would you like to know?`
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage: Message = { role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    // Simulate typing delay
    setTimeout(() => {
      const context = retrieveContext(input);
      const response = generateResponse(input, context);

      const assistantMessage: Message = { role: 'assistant', content: response };
      setMessages(prev => [...prev, assistantMessage]);
      setIsTyping(false);
    }, 500);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const quickQuestions = [
    "What are your skills?",
    "Tell me about your projects",
    "How can I contact you?",
    "What's your experience?"
  ];

  return (
    <>
      {/* Chatbot Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center group hover:scale-110"
      >
        {isOpen ? (
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
          </svg>
        )}
      </button>

      {/* Chatbot Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 z-50 w-96 h-[600px] bg-white dark:bg-zinc-900 rounded-2xl shadow-2xl flex flex-col border border-zinc-200 dark:border-zinc-800 overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-4 text-white">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold">Ask About Benson</h3>
                  <p className="text-xs opacity-90">Data Analyst Assistant</p>
                </div>
              </div>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-zinc-50 dark:bg-zinc-950">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] p-3 rounded-lg ${
                    message.role === 'user'
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'
                      : 'bg-white dark:bg-zinc-800 text-black dark:text-white border border-zinc-200 dark:border-zinc-700'
                  }`}
                >
                  <p className="text-sm whitespace-pre-line">{message.content}</p>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white dark:bg-zinc-800 text-black dark:text-white border border-zinc-200 dark:border-zinc-700 p-3 rounded-lg">
                  <div className="flex gap-1">
                    <span className="w-2 h-2 bg-zinc-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                    <span className="w-2 h-2 bg-zinc-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                    <span className="w-2 h-2 bg-zinc-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Questions */}
          {messages.length <= 1 && (
            <div className="p-3 border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900">
              <p className="text-xs text-zinc-600 dark:text-zinc-400 mb-2">Quick questions:</p>
              <div className="flex flex-wrap gap-2">
                {quickQuestions.map((question, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      setInput(question);
                      setTimeout(() => handleSend(), 100);
                    }}
                    className="text-xs px-3 py-1 bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 rounded-full hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors"
                  >
                    {question}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input */}
          <div className="p-4 border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900">
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask me anything..."
                className="flex-1 px-4 py-2 bg-zinc-100 dark:bg-zinc-800 text-black dark:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 text-sm"
              />
              <button
                onClick={handleSend}
                disabled={!input.trim()}
                className="px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:shadow-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
