import { motion } from 'framer-motion';
import { useState } from 'react';
import ProductCard from '@/components/ProductCard';
import { Button } from '@/components/ui/button';
import signboardImage from '@assets/generated_images/Signboard_service_image_d6f07cd8.png';
import printingImage from '@assets/generated_images/Printing_services_image_fc73fd79.png';
import interiorImage from '@assets/generated_images/Interior_design_service_image_1ff878eb.png';
import claddingImage from '@assets/generated_images/Cladding_service_image_4a7ce52e.png';

//todo: remove mock functionality
const allProducts = [
  { name: 'LED Signboard Pro', category: 'Signage', price: '$599', image: signboardImage },
  { name: 'Acrylic Signage', category: 'Signage', price: '$399', image: signboardImage },
  { name: 'Premium Brochures', category: 'Printing', price: '$149', image: printingImage },
  { name: 'Business Cards Set', category: 'Printing', price: '$79', image: printingImage },
  { name: 'Large Format Banner', category: 'Printing', price: '$299', image: printingImage },
  { name: 'Designer Furniture Set', category: 'Interior', price: '$2,499', image: interiorImage },
  { name: 'Premium Lighting', category: 'Interior', price: '$449', image: interiorImage },
  { name: 'Modern Wall Panels', category: 'Cladding', price: '$899', image: claddingImage },
  { name: 'Composite Cladding', category: 'Cladding', price: '$1,299', image: claddingImage },
  { name: 'Metal Facade System', category: 'Cladding', price: '$1,899', image: claddingImage },
];

const categories = ['All', 'Signage', 'Printing', 'Interior', 'Cladding'];

export default function Products() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredProducts = selectedCategory === 'All'
    ? allProducts
    : allProducts.filter(product => product.category === selectedCategory);

  return (
    <div className="min-h-screen bg-background">
      <section className="bg-card py-16 border-b">
        <div className="container mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold font-mono mb-4">Our Products</h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Browse our premium selection of products for all your business needs
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-wrap gap-2 mb-12 justify-center"
          >
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? 'default' : 'outline'}
                onClick={() => setSelectedCategory(category)}
                data-testid={`button-filter-${category.toLowerCase()}`}
              >
                {category}
              </Button>
            ))}
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product, index) => (
              <ProductCard
                key={`${product.name}-${index}`}
                {...product}
                delay={index * 0.05}
              />
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-20">
              <p className="text-muted-foreground">No products found in this category.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
