import type { SVGProps } from "react";

export const CyberLifeCoachLogo = (props: SVGProps<SVGSVGElement>) => (
  <div className="flex items-center font-bold text-xl font-headline tracking-wider" >
    <svg 
      width="24" 
      height="24" 
      viewBox="0 0 24 24" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className="inline-block mr-2 text-primary"
      {...props}
    >
      <path d="M12 2L2 7V17L12 22L22 17V7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
      <path d="M2 7L12 12M22 7L12 12M12 22V12M17 4.5L7 9.5" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
    </svg>
    <span className="text-foreground">CyberLifeCoach</span>
  </div>
);

export const SocialIcons = () => {
    return (
        <div className="flex items-center space-x-4">
            {/* Add actual links */}
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-5 w-5"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" fill="currentColor"></path><path d="M2 9h4v12H2z" fill="currentColor"></path><circle cx="4" cy="4" r="2" fill="currentColor"></circle></svg>
                <span className="sr-only">LinkedIn</span>
            </a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-5 w-5"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1 2.25h4.918l4.421 5.865L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117l12.007 15.644z" fill="currentColor"></path></svg>
                <span className="sr-only">Twitter/X</span>
            </a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                 <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-5 w-5"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" fill="currentColor"></path></svg>
                <span className="sr-only">Facebook</span>
            </a>
        </div>
    )
}
