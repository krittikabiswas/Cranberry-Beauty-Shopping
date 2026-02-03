import { Product } from "@/data/products";
import { Star, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

const ProductCard = ({ product, onAddToCart }: ProductCardProps) => {
  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        className={`w-3.5 h-3.5 ${
          index < Math.floor(rating) ? 'star-filled fill-current' : 'star-empty'
        }`}
      />
    ));
  };

  return (
    <article className="product-card group">
      {/* Image Container */}
      <div className="relative overflow-hidden aspect-square bg-secondary">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
        />
        
        {/* Discount Badge */}
        {discount > 0 && (
          <div className="absolute top-3 left-3 bg-cranberry text-cranberry-foreground text-xs font-bold px-2.5 py-1 rounded-full">
            {discount}% OFF
          </div>
        )}

        {/* Quick Add Button - Visible on Hover */}
        <div className="absolute inset-x-3 bottom-3 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
          <Button
            onClick={() => onAddToCart(product)}
            className="w-full btn-primary rounded-full gap-2 py-5"
          >
            <ShoppingBag className="w-4 h-4" />
            Add to Bag
          </Button>
        </div>
      </div>

      {/* Product Details */}
      <div className="p-4 space-y-2">
        {/* Brand */}
        <p className="text-xs font-medium text-primary uppercase tracking-wider">
          {product.brand}
        </p>

        {/* Name */}
        <h3 className="font-medium text-foreground line-clamp-2 leading-snug min-h-[2.5rem]">
          {product.name}
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-2">
          <div className="flex">{renderStars(product.rating)}</div>
          <span className="text-xs text-muted-foreground">
            {product.rating} ({product.reviewCount.toLocaleString()})
          </span>
        </div>

        {/* Price */}
        <div className="flex items-center gap-2 pt-1">
          <span className="font-semibold text-lg text-foreground">
            ₹{product.price.toLocaleString()}
          </span>
          {product.originalPrice && (
            <span className="text-sm text-muted-foreground line-through">
              ₹{product.originalPrice.toLocaleString()}
            </span>
          )}
        </div>

        {/* Mobile Add Button */}
        <Button
          onClick={() => onAddToCart(product)}
          variant="outline"
          className="w-full mt-2 rounded-full border-primary text-primary hover:bg-primary hover:text-primary-foreground md:hidden"
        >
          <ShoppingBag className="w-4 h-4 mr-2" />
          Add to Bag
        </Button>
      </div>
    </article>
  );
};

export default ProductCard;
