import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, LucideIcon } from 'lucide-react';
import { Link } from 'wouter';

interface ServiceCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  path: string;
  delay?: number;
}

export default function ServiceCard({ title, description, icon: Icon, path, delay = 0 }: ServiceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
    >
      <Card className="p-6 hover-elevate active-elevate-2 transition-all duration-300 h-full flex flex-col">
        <div className="mb-4">
          <div className="w-16 h-16 rounded-md bg-primary/10 flex items-center justify-center">
            <Icon className="h-8 w-8 text-primary" />
          </div>
        </div>
        <h3 className="text-2xl font-semibold font-mono mb-3">{title}</h3>
        <p className="text-muted-foreground flex-grow mb-4">{description}</p>
        <Link href={path}>
          <Button variant="ghost" className="gap-2 group w-full justify-start p-0" data-testid={`button-learn-more-${title.toLowerCase().replace(/\s+/g, '-')}`}>
            Learn More
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Button>
        </Link>
      </Card>
    </motion.div>
  );
}
