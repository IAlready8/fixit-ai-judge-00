import { Button } from "@/components/ui/button";

export const Footer = () => {
  const footerSections = [
    {
      title: "Product",
      links: [
        { name: "How it Works", href: "#" },
        { name: "Judge Personas", href: "#" },
        { name: "Content Types", href: "#" },
        { name: "API Access", href: "#" },
        { name: "Integrations", href: "#" }
      ]
    },
    {
      title: "Pricing",
      links: [
        { name: "Free Trial", href: "#" },
        { name: "Pro Plan", href: "#" },
        { name: "Team Plan", href: "#" },
        { name: "Enterprise", href: "#" },
        { name: "Academic", href: "#" }
      ]
    },
    {
      title: "Support",
      links: [
        { name: "Help Center", href: "#" },
        { name: "Documentation", href: "#" },
        { name: "Community", href: "#" },
        { name: "Contact Us", href: "#" },
        { name: "Status", href: "#" }
      ]
    },
    {
      title: "Company",
      links: [
        { name: "About", href: "#" },
        { name: "Blog", href: "#" },
        { name: "Careers", href: "#" },
        { name: "Press Kit", href: "#" },
        { name: "Privacy", href: "#" }
      ]
    }
  ];

  return (
    <footer className="bg-muted/20 border-t border-border">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-5 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="mb-6">
              <h3 className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                FixIt
              </h3>
              <p className="text-sm text-muted-foreground mt-2">
                The AI Perfection Judge
              </p>
            </div>
            <div className="space-y-4">
              <p className="text-sm text-muted-foreground">
                Transform any content into perfection with AI-powered expert feedback.
              </p>
              <Button variant="outline" size="sm">
                Try for Free
              </Button>
            </div>
          </div>
          
          {/* Links */}
          {footerSections.map((section) => (
            <div key={section.title}>
              <h4 className="font-semibold mb-4">{section.title}</h4>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <a 
                      href={link.href} 
                      className="text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        
        <div className="border-t border-border mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-sm text-muted-foreground">
              © 2024 FixIt. All rights reserved.
            </div>
            <div className="flex items-center space-x-6 text-sm text-muted-foreground">
              <a href="#" className="hover:text-primary transition-colors">Terms</a>
              <a href="#" className="hover:text-primary transition-colors">Privacy</a>
              <a href="#" className="hover:text-primary transition-colors">Security</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};