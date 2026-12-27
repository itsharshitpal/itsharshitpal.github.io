import { FaJava, FaAws, FaGithub, FaLinkedin } from "react-icons/fa6";
import { SiSpringboot, SiSpring, SiPython, SiApachekafka, SiPostgresql, SiRedis, SiLangchain, SiKubernetes, SiDocker, SiOpentelemetry, SiAndroid, SiReact } from "react-icons/si";
import { VscAzure } from "react-icons/vsc";
import { LuWorkflow, LuServer, LuBot, LuFileSearch, LuCloud, LuShieldCheck, LuUsers, LuWallet, LuGlobe, LuPlane, LuMail, LuUser, LuFolder, LuCode, LuDatabase, LuFileText, LuListChecks, LuVote, LuCpu, LuSparkles } from "react-icons/lu";

const icons = {
  "Java": FaJava, "Java 21": FaJava, "Spring Boot": SiSpringboot, "Python": SiPython,
  "Apache Kafka": SiApachekafka, "Kafka": SiApachekafka, "PostgreSQL": SiPostgresql, "pgvector": LuDatabase,
  "Redis": SiRedis, "LangChain": SiLangchain, "LangGraph": LuWorkflow, "LangGraph-style orchestration": LuWorkflow,
  "Retrieval agents": LuBot, "OpenTelemetry": SiOpentelemetry, "Kubernetes": SiKubernetes, "Docker": SiDocker,
  "AWS": FaAws, "Azure": VscAzure, "Android": SiAndroid, "React": SiReact,
  "Event-driven platforms": LuWorkflow, "Backend microservices": LuServer, "Agentic AI": LuBot,
  "RAG and document AI": LuFileSearch, "Cloud and reliability": LuCloud, "Evaluation and security": LuShieldCheck,
  "Workforce management": LuUsers, "Payroll": LuWallet, "Global travel": LuGlobe, "Airline reservations": LuPlane,
  "Forge": LuCpu, "Document Intelligence Platform": LuFileSearch, "Autonomous Report Generator": LuFileText,
  "SDLC Automation": LuListChecks, "Election Opinion Poll Platform": LuVote,
  "Expertise": LuSparkles, "About": LuUser, "Projects": LuFolder, "Contact": LuMail,
  "Email": LuMail, "GitHub": FaGithub, "LinkedIn": FaLinkedin
};

const colors = {"Java": "#f08c2e", "Java 21": "#f08c2e", "Cloud and reliability": "#f08c2e", "AWS": "#f08c2e", "Payroll": "#f08c2e", "About": "#f08c2e", "Spring Boot": "#6db33f", "Android": "#6db33f", "Backend microservices": "#6db33f", "SDLC Automation": "#6db33f", "Python": "#4b8bbe", "PostgreSQL": "#4b8bbe", "pgvector": "#4b8bbe", "Kubernetes": "#4b8bbe", "Docker": "#4b8bbe", "Azure": "#4b8bbe", "Global travel": "#4b8bbe", "Airline reservations": "#4b8bbe", "Expertise": "#4b8bbe", "Redis": "#e5484d", "Election Opinion Poll Platform": "#e5484d", "LangChain": "#2aa889", "LangGraph": "#2aa889", "LangGraph-style orchestration": "#2aa889", "RAG and document AI": "#2aa889", "Document Intelligence Platform": "#2aa889", "Evaluation and security": "#2aa889", "Agentic AI": "#9b7bf7", "Retrieval agents": "#9b7bf7", "Forge": "#9b7bf7", "Autonomous Report Generator": "#9b7bf7", "Event-driven platforms": "#d99a1e", "Apache Kafka": "#d99a1e", "Kafka": "#d99a1e", "OpenTelemetry": "#d99a1e", "Workforce management": "#d99a1e", "Projects": "#d99a1e", "React": "#149eca", "LinkedIn": "#3b82d6"};

export default function Icon({ name }) {
  const Svg = icons[name] || LuCode;
  return <Svg className="icon" style={{ color: colors[name] }} aria-hidden="true" />;
}