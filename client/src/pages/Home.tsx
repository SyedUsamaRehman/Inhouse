import { motion } from 'framer-motion';
import Hero from '@/components/Hero';
import ServiceCard from '@/components/ServiceCard';
import ProductCard from '@/components/ProductCard';
import { Video, TrendingUp, Megaphone, Printer, Pencil, HardHat, Building2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { Link } from 'wouter';
import signboardImage from '@assets/generated_images/Signboard_service_image_d6f07cd8.png';
import printingImage from '@assets/generated_images/Printing_services_image_fc73fd79.png';
import interiorImage from '@assets/generated_images/Interior_design_service_image_1ff878eb.png';
import constructionImage from '@assets/generated_images/Construction_service_image_e928a4a6.png';
import claddingImage from '@assets/generated_images/Cladding_service_image_4a7ce52e.png';

const digitalServices = [
  {
    title: 'Video Editing',
    description: 'Professional video editing and post-production services that bring your stories to life.',
    icon: Video,
    path: '/services/video-editing',
  },
  {
    title: 'Digital Marketing',
    description: 'Strategic digital marketing solutions to grow your business and reach your target audience.',
    icon: TrendingUp,
    path: '/services/digital-marketing',
  },
];

const physicalServices = [
  {
    title: 'Signboard',
    description: 'Professional signage solutions that make your business stand out with premium quality materials.',
    icon: Megaphone,
    path: '/services/signboard',
  },
  {
    title: 'Printing Services',
    description: 'High-quality printing for all your business needs, from brochures to large-format materials.',
    icon: Printer,
    path: '/services/printing',
  },
  {
    title: 'Interior Designing',
    description: 'Create stunning spaces with our expert interior design services tailored to your style and needs.',
    icon: Pencil,
    path: '/services/interior',
  },
  {
    title: 'Construction Service',
    description: 'Reliable construction services for residential and commercial projects of any scale.',
    icon: HardHat,
    path: '/services/construction',
  },
  {
    title: 'Cladding Services',
    description: 'Modern cladding solutions that enhance your building\'s aesthetics and protection.',
    icon: Building2,
    path: '/services/cladding',
  },
];

//todo: remove mock functionality
const products = [
  { name: 'LED Signboard Pro', category: 'Signage', price: '$599', image: signboardImage },
  { name: 'Premium Brochures', category: 'Printing', price: '$149', image: printingImage },
  { name: 'Designer Furniture Set', category: 'Interior', price: '$2,499', image: interiorImage },
  { name: 'Modern Wall Panels', category: 'Cladding', price: '$899', image: claddingImage },
];

export default function Home() {
  return (
    <div>
      <Hero />

      <section className="py-20 bg-background">
        <div className="container mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold font-mono mb-4">Digital Services</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Modern digital solutions to elevate your online presence
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-20">
            {digitalServices.map((service, index) => (
              <ServiceCard
                key={service.path}
                {...service}
                delay={index * 0.1}
              />
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold font-mono mb-4">Physical Services</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Professional physical services for your business infrastructure
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {physicalServices.map((service, index) => (
              <ServiceCard
                key={service.path}
                {...service}
                delay={index * 0.1}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-card">
        <div className="container mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold font-mono mb-4">Featured Products</h2>
              <p className="text-muted-foreground">
                Discover our premium selection of products
              </p>
            </motion.div>
            <Link href="/products">
              <Button variant="ghost" className="gap-2 group hidden md:flex" data-testid="button-view-all-products">
                View All
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product, index) => (
              <ProductCard
                key={product.name}
                {...product}
                delay={index * 0.1}
              />
            ))}
          </div>

          <Link href="/products">
            <Button variant="ghost" className="gap-2 group w-full mt-8 md:hidden" data-testid="button-view-all-products-mobile">
              View All Products
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
        </div>
      </section>

      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto max-w-7xl px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold font-mono mb-4">Ready to Get Started?</h2>
            <p className="text-primary-foreground/90 max-w-2xl mx-auto mb-8">
              Let's bring your vision to life with our expert services and quality products
            </p>
            <Link href="/contact">
              <Button
                size="lg"
                variant="outline"
                className="gap-2 group bg-primary-foreground text-primary hover:bg-primary-foreground/90"
                data-testid="button-contact-us-cta"
              >
                Contact Us Today
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
