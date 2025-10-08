import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';
import { Link } from 'wouter';
import printingImage from '@assets/generated_images/Printing_services_image_fc73fd79.png';

export default function Printing() {
  const subServices = [
    {
      title: 'Business Printing',
      description: 'Business cards, letterheads, envelopes, and corporate stationery',
    },
    {
      title: 'Marketing Materials',
      description: 'Brochures, flyers, posters, and promotional materials',
    },
    {
      title: 'Large Format',
      description: 'Banners, billboards, and exhibition displays',
    },
    {
      title: 'Specialty Printing',
      description: 'Custom packaging, labels, and specialty items',
    },
  ];

  return (
    <div>
      <section
        className="relative h-[60vh] flex items-center justify-center bg-cover bg-center"
        style={{ backgroundImage: `url(${printingImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 to-slate-900/60" />
        <div className="relative z-10 container mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Printing Services
            </h1>
            <p className="text-lg md:text-xl text-gray-200 max-w-2xl">
              High-quality printing solutions for all your business needs
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold font-mono mb-4">Our Printing Services</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              From small business cards to large-format displays, we deliver exceptional quality every time
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {subServices.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="p-6 h-full hover-elevate active-elevate-2">
                  <h3 className="text-xl font-semibold font-mono mb-3">{service.title}</h3>
                  <p className="text-muted-foreground">{service.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <Link href="/contact">
              <Button size="lg" className="gap-2 group" data-testid="button-get-quote">
                Get a Quote
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
