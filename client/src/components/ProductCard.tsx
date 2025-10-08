import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface ProductCardProps {
  name: string;
  category: string;
  price: string;
  image: string;
  delay?: number;
}

export default function ProductCard({ name, category, price, image, delay = 0 }: ProductCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay }}
      whileHover={{ y: -8 }}
    >
      <Card className="overflow-hidden group cursor-pointer" data-testid={`card-product-${name.toLowerCase().replace(/\s+/g, '-')}`}>
        <div className="relative aspect-square overflow-hidden bg-muted">
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute top-3 right-3">
            <Badge className="bg-primary text-primary-foreground">{price}</Badge>
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="absolute bottom-0 left-0 right-0 p-4">
              <p className="text-white text-sm font-medium">{category}</p>
            </div>
          </div>
        </div>
        <div className="p-4">
          <h3 className="font-semibold text-lg" data-testid={`text-product-name-${name.toLowerCase().replace(/\s+/g, '-')}`}>{name}</h3>
          <p className="text-sm text-muted-foreground">{category}</p>
        </div>
      </Card>
    </motion.div>
  );
}
