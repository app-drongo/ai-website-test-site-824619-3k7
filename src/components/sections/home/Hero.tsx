'use client';

import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowRight, Play, Star, Users, Zap } from 'lucide-react';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_HERO = {
  logoUrl:
    'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=120&h=40&fit=crop&auto=format',
  logoAlt: 'Company Logo',
  badge: 'New Release',
  title: 'Build the Future with Modern Tech',
  subtitle:
    'Streamline your development workflow with our cutting-edge platform. Deploy faster, scale effortlessly, and focus on what matters most.',
  primaryCta: 'Get Started Free',
  primaryCtaHref: '/signup',
  secondaryCta: 'Watch Demo',
  secondaryCtaHref: '/demo',
  heroImageUrl:
    'https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&h=600&fit=crop&auto=format',
  heroImageAlt: 'Modern tech workspace',
  stats: [
    { label: 'Active Users', value: '50K+', icon: 'Users' },
    { label: 'Uptime', value: '99.9%', icon: 'Zap' },
    { label: 'Rating', value: '4.9/5', icon: 'Star' },
  ],
  features: ['Zero-config deployment', 'Real-time collaboration', 'Enterprise security'],
} as const;

type HeroProps = Partial<typeof DEFAULT_HERO>;

export default function Hero(props: HeroProps) {
  const config = { ...DEFAULT_HERO, ...props };
  const navigate = useSmartNavigation();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handlePrimaryCta = () => {
    navigate(config.primaryCtaHref);
  };

  const handleSecondaryCta = () => {
    navigate(config.secondaryCtaHref);
  };

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Users':
        return <Users className="h-4 w-4" />;
      case 'Zap':
        return <Zap className="h-4 w-4" />;
      case 'Star':
        return <Star className="h-4 w-4" />;
      default:
        return <Zap className="h-4 w-4" />;
    }
  };

  return (
    <section id="hero" className="bg-background text-foreground py-20 lg:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <div className="flex justify-center mb-8">
          <Image
            src={config.logoUrl}
            alt={config.logoAlt}
            width={120}
            height={40}
            className="h-10 w-auto"
            data-editable-src="logoUrl"
            priority
          />
        </div>

        <div className="grid gap-12 lg:gap-20 lg:grid-cols-2 items-center">
          {/* Content */}
          <div
            className={`space-y-8 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            {/* Badge */}
            <div className="flex justify-center lg:justify-start">
              <Badge variant="secondary" className="bg-primary/10 text-primary hover:bg-primary/20">
                <span data-editable="badge">{config.badge}</span>
              </Badge>
            </div>

            {/* Title */}
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-center lg:text-left">
                <span data-editable="title">{config.title}</span>
              </h1>
              <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl text-center lg:text-left">
                <span data-editable="subtitle">{config.subtitle}</span>
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90"
                onClick={handlePrimaryCta}
                data-editable-href="primaryCtaHref"
                data-href={config.primaryCtaHref}
              >
                <span data-editable="primaryCta">{config.primaryCta}</span>
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={handleSecondaryCta}
                data-editable-href="secondaryCtaHref"
                data-href={config.secondaryCtaHref}
              >
                <Play className="mr-2 h-4 w-4" />
                <span data-editable="secondaryCta">{config.secondaryCta}</span>
              </Button>
            </div>

            {/* Features */}
            <div className="space-y-4">
              <ul className="space-y-2">
                {config.features.map((feature, idx) => (
                  <li
                    key={idx}
                    className="flex items-center justify-center lg:justify-start gap-2 text-muted-foreground"
                  >
                    <div className="h-1.5 w-1.5 bg-primary rounded-full" />
                    <span data-editable={`features[${idx}]`}>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Image & Stats */}
          <div
            className={`space-y-8 transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            {/* Hero Image */}
            <div className="relative">
              <Image
                src={config.heroImageUrl}
                alt={config.heroImageAlt}
                width={800}
                height={600}
                className="rounded-lg shadow-2xl"
                data-editable-src="heroImageUrl"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent rounded-lg" />
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              {config.stats.map((stat, idx) => (
                <Card key={idx} className="bg-card text-card-foreground border-border">
                  <CardContent className="p-4 text-center">
                    <div className="flex justify-center mb-2 text-primary">
                      {getIcon(stat.icon)}
                    </div>
                    <div className="font-bold text-lg" data-editable={`stats[${idx}].value`}>
                      {stat.value}
                    </div>
                    <div
                      className="text-xs text-muted-foreground"
                      data-editable={`stats[${idx}].label`}
                    >
                      {stat.label}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
