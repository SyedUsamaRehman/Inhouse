import ServiceCard from '../ServiceCard';
import { Pencil } from 'lucide-react';

export default function ServiceCardExample() {
  return (
    <div className="p-8 max-w-sm">
      <ServiceCard
        title="Interior Designing"
        description="Create stunning spaces with our expert interior design services tailored to your style and needs."
        icon={Pencil}
        path="/services/interior"
      />
    </div>
  );
}
