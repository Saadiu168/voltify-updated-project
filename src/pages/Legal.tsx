import { ChevronLeft } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

export default function Legal() {
  const location = useLocation();
  const path = location.pathname;

  const content = {
    "/terms": {
      title: "Terms & Conditions",
      sections: [
        {
          title: "1. Acceptance of Terms",
          body: "By accessing and using Voltify, you agree to be bound by these Terms and Conditions. If you do not agree, please refrain from using our services."
        },
        {
          title: "2. User Responsibilities",
          body: "Users are responsible for providing accurate information and maintaining the security of their accounts. Any misuse of the platform may lead to suspension."
        },
        {
          title: "3. Platform Limitations",
          body: "Voltify acts as a marketplace connecting users with service providers. We do not directly employ workers and are not responsible for the quality of work performed, though we facilitate dispute resolution."
        },
        {
          title: "4. Payment Terms",
          body: "Payments are agreed upon between the user and the worker. Voltify may charge a service fee for facilitating the connection."
        }
      ]
    },
    "/privacy": {
      title: "Privacy Policy",
      sections: [
        {
          title: "1. Data Collection",
          body: "We collect personal information such as name, phone number, and location to provide and improve our services."
        },
        {
          title: "2. Use of Data",
          body: "Your data is used to connect you with workers, process payments, and send important updates regarding your bookings."
        },
        {
          title: "3. Data Security",
          body: "We implement industry-standard security measures to protect your data from unauthorized access or disclosure."
        }
      ]
    },
    "/cookies": {
      title: "Cookie Policy",
      sections: [
        {
          title: "1. What are Cookies?",
          body: "Cookies are small text files stored on your device that help us recognize you and remember your preferences."
        },
        {
          title: "2. How we use Cookies",
          body: "We use cookies for authentication, analytics, and to personalize your experience on Voltify."
        }
      ]
    }
  };

  const activeContent = content[path as keyof typeof content] || content["/terms"];

  return (
    <div className="px-4 py-6 space-y-6 bg-bg min-h-full">
      <header className="flex items-center gap-3">
        <Link to="/profile" className="p-2 bg-card rounded-xl shadow-geometric border border-white/5 text-text-main hover:bg-white/5 transition-colors">
          <ChevronLeft size={20} />
        </Link>
        <h1 className="text-xl font-black tracking-tight text-text-main">{activeContent.title}</h1>
      </header>

      <div className="bg-card rounded-2xl p-6 border border-white/5 space-y-8 shadow-geometric">
        {activeContent.sections.map((section, idx) => (
          <section key={idx} className="space-y-2">
            <h2 className="font-bold text-text-main text-base">{section.title}</h2>
            <p className="text-sm text-text-muted leading-relaxed">{section.body}</p>
          </section>
        ))}
        
        <div className="pt-4 border-t border-white/5">
          <p className="text-[10px] text-text-muted opacity-50">Last updated: April 2026</p>
        </div>
      </div>
    </div>
  );
}
