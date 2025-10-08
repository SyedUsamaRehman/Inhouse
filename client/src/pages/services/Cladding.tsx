import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Check, ArrowRight } from 'lucide-react';
import { Link } from 'wouter';
import claddingImage from '@assets/generated_images/Cladding_service_image_4a7ce52e.png';

export default function Cladding() {
  const features = [
    'Modern Facade Solutions',
    'Weather Protection',
    'Energy Efficiency',
    'Aesthetic Enhancement',
    'Multiple Material Options',
    'Professional Installation',
  ];

  return (
    <div>
      <section
        className="relative h-[60vh] flex items-center justify-center bg-cover bg-center"
        style={{ backgroundImage: `url(${claddingImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 to-slate-900/60" />
        <div className="relative z-10 container mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Cladding Services
            </h1>
            <p className="text-lg md:text-xl text-gray-200 max-w-2xl">
              Enhance and protect your building with modern cladding solutions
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
              <h2 className="text-3xl font-bold font-mono mb-6">Premium Cladding</h2>
              <p className="text-muted-foreground mb-6">
                Our cladding services offer the perfect combination of aesthetics and functionality. We provide modern facade solutions that enhance your building's appearance while providing superior protection against the elements.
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
                <Button size="lg" className="gap-2 group" data-testid="button-get-estimate">
                  Get an Estimate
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
                <h3 className="text-2xl font-semibold font-mono mb-4">Benefits</h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold mb-2">Enhanced Protection</h4>
                    <p className="text-sm text-muted-foreground">
                      Superior weather resistance and thermal insulation for your building.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Modern Aesthetics</h4>
                    <p className="text-sm text-muted-foreground">
                      Transform your building's appearance with contemporary design options.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Long-lasting Value</h4>
                    <p className="text-sm text-muted-foreground">
                      Durable materials that maintain their quality and appearance for years.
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
