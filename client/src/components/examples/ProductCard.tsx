import ProductCard from '../ProductCard';
import signboardImage from '@assets/generated_images/Signboard_service_image_d6f07cd8.png';

export default function ProductCardExample() {
  return (
    <div className="p-8 max-w-sm">
      <ProductCard
        name="LED Signboard Pro"
        category="Signage"
        price="$599"
        image={signboardImage}
      />
    </div>
  );
}
