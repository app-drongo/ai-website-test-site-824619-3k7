'use client';

import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Github, Twitter, Linkedin } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_FOOTER = {
  // Product section
  productTitle: 'Product',
  productLinks: [
    { label: 'Testing Suite', href: '/testing' },
    { label: 'API Documentation', href: '/docs' },
    { label: 'Integration Guide', href: '/integration' },
  ],

  // Company section
  companyTitle: 'Company',
  companyLinks: [
    { label: 'About', href: '/about' },
    { label: 'Careers', href: '/careers' },
    { label: 'Contact', href: '/contact' },
  ],

  // Developer resources section
  resourcesTitle: 'Developer Resources',
  resourcesLinks: [
    { label: 'GitHub', href: 'https://github.com' },
    { label: 'CLI Tools', href: '/cli' },
    { label: 'SDK Reference', href: '/sdk' },
  ],

  // Contact section
  contactTitle: 'Contact',
  contactLinks: [
    { label: 'Support', href: '/support' },
    { label: 'Community', href: '/community' },
    { label: 'Status', href: '/status' },
  ],

  // Social links
  socialLinks: [
    { icon: 'github', href: 'https://github.com', label: 'GitHub' },
    { icon: 'twitter', href: 'https://twitter.com', label: 'Twitter' },
    { icon: 'linkedin', href: 'https://linkedin.com', label: 'LinkedIn' },
  ],

  // Bottom section
  copyright: '© 2024 Test Site. Built for developers.',
  tagline: 'Streamlined testing solutions for developers who value efficiency and precision.',

  // Legal links
  legalLinks: [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Service', href: '/terms' },
    { label: 'Security', href: '/security' },
  ],
} as const;

type FooterProps = Partial<typeof DEFAULT_FOOTER>;

export default function Footer(props: FooterProps) {
  const config = { ...DEFAULT_FOOTER, ...props };
  const navigate = useSmartNavigation();

  const handleLinkClick = (href: string) => {
    if (href.startsWith('http')) {
      window.open(href, '_blank', 'noopener,noreferrer');
    } else {
      navigate(href);
    }
  };

  const renderIcon = (iconName: string) => {
    switch (iconName) {
      case 'github':
        return <Github className="h-5 w-5" />;
      case 'twitter':
        return <Twitter className="h-5 w-5" />;
      case 'linkedin':
        return <Linkedin className="h-5 w-5" />;
      default:
        return null;
    }
  };

  return (
    <section id="footer" className="bg-background text-foreground border-t border-border">
      <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
        {/* Main footer content */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Product section */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-foreground">
              <span data-editable="productTitle">{config.productTitle}</span>
            </h3>
            <ul className="space-y-3">
              {config.productLinks.map((link, idx) => (
                <li key={idx}>
                  <Button
                    variant="ghost"
                    className="h-auto p-0 text-sm text-muted-foreground hover:text-foreground justify-start"
                    onClick={() => handleLinkClick(link.href)}
                    data-editable-href={`productLinks[${idx}].href`}
                    data-href={link.href}
                  >
                    <span data-editable={`productLinks[${idx}].label`}>{link.label}</span>
                  </Button>
                </li>
              ))}
            </ul>
          </div>

          {/* Company section */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-foreground">
              <span data-editable="companyTitle">{config.companyTitle}</span>
            </h3>
            <ul className="space-y-3">
              {config.companyLinks.map((link, idx) => (
                <li key={idx}>
                  <Button
                    variant="ghost"
                    className="h-auto p-0 text-sm text-muted-foreground hover:text-foreground justify-start"
                    onClick={() => handleLinkClick(link.href)}
                    data-editable-href={`companyLinks[${idx}].href`}
                    data-href={link.href}
                  >
                    <span data-editable={`companyLinks[${idx}].label`}>{link.label}</span>
                  </Button>
                </li>
              ))}
            </ul>
          </div>

          {/* Developer resources section */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-foreground">
              <span data-editable="resourcesTitle">{config.resourcesTitle}</span>
            </h3>
            <ul className="space-y-3">
              {config.resourcesLinks.map((link, idx) => (
                <li key={idx}>
                  <Button
                    variant="ghost"
                    className="h-auto p-0 text-sm text-muted-foreground hover:text-foreground justify-start"
                    onClick={() => handleLinkClick(link.href)}
                    data-editable-href={`resourcesLinks[${idx}].href`}
                    data-href={link.href}
                  >
                    <span data-editable={`resourcesLinks[${idx}].label`}>{link.label}</span>
                  </Button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact section */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-foreground">
              <span data-editable="contactTitle">{config.contactTitle}</span>
            </h3>
            <ul className="space-y-3">
              {config.contactLinks.map((link, idx) => (
                <li key={idx}>
                  <Button
                    variant="ghost"
                    className="h-auto p-0 text-sm text-muted-foreground hover:text-foreground justify-start"
                    onClick={() => handleLinkClick(link.href)}
                    data-editable-href={`contactLinks[${idx}].href`}
                    data-href={link.href}
                  >
                    <span data-editable={`contactLinks[${idx}].label`}>{link.label}</span>
                  </Button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Separator className="my-8" />

        {/* Bottom section */}
        <div className="flex flex-col space-y-4 sm:flex-row sm:items-center sm:justify-between sm:space-y-0">
          <div className="flex flex-col space-y-2">
            <p className="text-sm text-muted-foreground">
              <span data-editable="copyright">{config.copyright}</span>
            </p>
            <p className="text-xs text-muted-foreground max-w-md">
              <span data-editable="tagline">{config.tagline}</span>
            </p>
          </div>

          <div className="flex items-center space-x-6">
            {/* Social links */}
            <div className="flex space-x-4">
              {config.socialLinks.map((social, idx) => (
                <Button
                  key={idx}
                  variant="ghost"
                  size="sm"
                  className="h-9 w-9 p-0 text-muted-foreground hover:text-foreground"
                  onClick={() => handleLinkClick(social.href)}
                  data-editable-href={`socialLinks[${idx}].href`}
                  data-href={social.href}
                  aria-label={social.label}
                >
                  {renderIcon(social.icon)}
                </Button>
              ))}
            </div>

            {/* Legal links */}
            <div className="hidden sm:flex sm:space-x-4">
              {config.legalLinks.map((link, idx) => (
                <Button
                  key={idx}
                  variant="ghost"
                  className="h-auto p-0 text-xs text-muted-foreground hover:text-foreground"
                  onClick={() => handleLinkClick(link.href)}
                  data-editable-href={`legalLinks[${idx}].href`}
                  data-href={link.href}
                >
                  <span data-editable={`legalLinks[${idx}].label`}>{link.label}</span>
                </Button>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile legal links */}
        <div className="mt-4 flex flex-wrap gap-4 sm:hidden">
          {config.legalLinks.map((link, idx) => (
            <Button
              key={idx}
              variant="ghost"
              className="h-auto p-0 text-xs text-muted-foreground hover:text-foreground"
              onClick={() => handleLinkClick(link.href)}
              data-editable-href={`legalLinks[${idx}].href`}
              data-href={link.href}
            >
              <span data-editable={`legalLinks[${idx}].label`}>{link.label}</span>
            </Button>
          ))}
        </div>
      </div>
    </section>
  );
}
