import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Check, ArrowRight } from 'lucide-react';
import { Link } from 'wouter';
import constructionImage from '@assets/generated_images/Construction_service_image_e928a4a6.png';

export default function Construction() {
  const features = [
    'Residential Construction',
    'Commercial Buildings',
    'Renovations & Remodeling',
    'Project Management',
    'Quality Assurance',
    'On-time Delivery',
  ];

  return (
    <div>
      <section
        className="relative h-[60vh] flex items-center justify-center bg-cover bg-center"
        style={{ backgroundImage: `url(${constructionImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 to-slate-900/60" />
        <div className="relative z-10 container mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Construction Services
            </h1>
            <p className="text-lg md:text-xl text-gray-200 max-w-2xl">
              Building your vision with quality, safety, and precision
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
              <h2 className="text-3xl font-bold font-mono mb-6">Professional Construction</h2>
              <p className="text-muted-foreground mb-6">
                With years of experience in the construction industry, we deliver projects that exceed expectations. Our team of skilled professionals ensures quality workmanship and adherence to safety standards.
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
                <Button size="lg" className="gap-2 group" data-testid="button-start-project">
                  Start Your Project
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
                <h3 className="text-2xl font-semibold font-mono mb-4">Our Commitment</h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold mb-2">Safety First</h4>
                    <p className="text-sm text-muted-foreground">
                      All projects follow strict safety protocols and industry regulations.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Quality Materials</h4>
                    <p className="text-sm text-muted-foreground">
                      We source premium materials to ensure durability and longevity.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Expert Team</h4>
                    <p className="text-sm text-muted-foreground">
                      Skilled professionals with extensive experience in all aspects of construction.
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
