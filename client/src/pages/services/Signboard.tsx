import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Check, ArrowRight } from 'lucide-react';
import { Link } from 'wouter';
import signboardImage from '@assets/generated_images/Signboard_service_image_d6f07cd8.png';

export default function Signboard() {
  const features = [
    'Custom design and fabrication',
    'LED and illuminated options',
    'Durable weather-resistant materials',
    'Professional installation',
    'Maintenance and support',
    'Indoor and outdoor solutions',
  ];

  return (
    <div>
      <section
        className="relative h-[60vh] flex items-center justify-center bg-cover bg-center"
        style={{ backgroundImage: `url(${signboardImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 to-slate-900/60" />
        <div className="relative z-10 container mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Professional Signboard Services
            </h1>
            <p className="text-lg md:text-xl text-gray-200 max-w-2xl">
              Make your business stand out with premium quality signage solutions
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
                Our signboard services combine cutting-edge design with durable materials to create eye-catching displays that effectively represent your brand. From concept to installation, we handle every aspect of your signage needs.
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
                <Button size="lg" className="gap-2 group" data-testid="button-request-quote">
                  Request a Quote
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
                    <h4 className="font-semibold mb-2">Expert Craftsmanship</h4>
                    <p className="text-sm text-muted-foreground">
                      Years of experience in creating stunning signage that captures attention and drives results.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Premium Materials</h4>
                    <p className="text-sm text-muted-foreground">
                      We use only the highest quality materials that withstand the elements and maintain their appearance.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Timely Delivery</h4>
                    <p className="text-sm text-muted-foreground">
                      Professional installation on schedule, ensuring your business is ready when you need it.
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
