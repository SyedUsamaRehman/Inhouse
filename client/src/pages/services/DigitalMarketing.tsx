import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Check, ArrowRight } from 'lucide-react';
import { Link } from 'wouter';

export default function DigitalMarketing() {
  const features = [
    'Social media marketing & management',
    'Search engine optimization (SEO)',
    'Pay-per-click (PPC) advertising',
    'Content marketing strategy',
    'Email marketing campaigns',
    'Analytics and performance tracking',
  ];

  return (
    <div>
      <section className="relative h-[60vh] flex items-center justify-center bg-gradient-to-r from-primary/20 to-primary/5">
        <div className="relative z-10 container mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Digital Marketing Services
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl">
              Grow your business with strategic digital marketing solutions
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl font-bold font-mono mb-6">What We Offer</h2>
              <p className="text-muted-foreground mb-6">
                Our digital marketing services help you reach your target audience, increase engagement, and drive conversions. We create data-driven strategies tailored to your business goals.
              </p>
              <ul className="space-y-3 mb-8">
                {features.map((feature, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <div className="flex-shrink-0 w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center">
                      <Check className="h-3 w-3 text-primary" />
                    </div>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <Link href="/contact">
                <Button size="lg" className="gap-2 group" data-testid="button-request-consultation">
                  Request Consultation
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Card className="p-8">
                <h3 className="text-2xl font-semibold font-mono mb-4">Why Choose Us?</h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold mb-2">Results-Driven</h4>
                    <p className="text-sm text-muted-foreground">
                      We focus on measurable outcomes that contribute to your business growth.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Expert Team</h4>
                    <p className="text-sm text-muted-foreground">
                      Our marketing specialists stay updated with the latest trends and best practices.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Custom Strategies</h4>
                    <p className="text-sm text-muted-foreground">
                      Every campaign is tailored to your unique business needs and target audience.
                    </p>
                  </div>
                </div>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
