import Link from "next/link";
import { CyberLifeCoachLogo, SocialIcons } from "@/components/icons";

export default function Footer() {
  return (
    <footer className="bg-black text-slate-400">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-5 gap-8">
          <div className="md:col-span-4 lg:col-span-2 space-y-4">
            <Link href="/" className="inline-block">
                <CyberLifeCoachLogo className="text-white"/>
            </Link>
            <p className="max-w-md">
                A Veteran-Owned Business Committed to Your Digital Security.
            </p>
            <SocialIcons />
          </div>

          <div>
            <h3 className="font-semibold text-white mb-4">Navigation</h3>
            <ul className="space-y-2">
              <li><Link href="/about" className="hover:text-primary transition-colors">About Us</Link></li>
              <li><Link href="/courses" className="hover:text-primary transition-colors">Courses</Link></li>
              <li><Link href="/assessments" className="hover:text-primary transition-colors">Assessments</Link></li>
              <li><Link href="/contact" className="hover:text-primary transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-4">Legal</h3>
            <ul className="space-y-2">
              <li><Link href="/privacy-policy" className="hover:text-primary transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms-of-service" className="hover:text-primary transition-colors">Terms of Service</Link></li>
            </ul>
          </div>
          
          <div className="md:col-span-4 lg:col-span-1">
             <h3 className="font-semibold text-white mb-4">Stay Informed</h3>
             <div className="rounded-lg overflow-hidden">
                <iframe 
                    src="https://cyberlifecoach.substack.com/embed" 
                    width="100%" 
                    height="120" 
                    style={{border: "1px solid #1E293B", background: "#0F172A"}} 
                    frameBorder="0" 
                    scrolling="no"
                ></iframe>
             </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-800 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} CyberLifeCoach Pro. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
