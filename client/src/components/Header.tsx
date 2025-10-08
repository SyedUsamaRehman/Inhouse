import { useState } from 'react';
import { Link, useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Menu, X, ChevronDown } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuLabel,
} from "@/components/ui/dropdown-menu";
import logoImage from '@assets/WhatsApp Image 2025-10-08 at 5.27.05 PM_1759926462584.jpeg';

const digitalServices = [
  { name: 'Video Editing', path: '/services/video-editing' },
  { name: 'Digital Marketing', path: '/services/digital-marketing' },
];

const physicalServices = [
  { name: 'Signboard', path: '/services/signboard' },
  { name: 'Printing Services', path: '/services/printing' },
  { name: 'Interior Designing', path: '/services/interior' },
  { name: 'Construction', path: '/services/construction' },
  { name: 'Cladding Services', path: '/services/cladding' },
];

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [location] = useLocation();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" data-testid="link-home">
            <div className="flex items-center space-x-3 cursor-pointer hover-elevate active-elevate-2 px-3 py-2 rounded-md -ml-3">
              <img src={logoImage} alt="Inhouse" className="h-10 w-auto" />
            </div>
          </Link>

          <nav className="hidden md:flex items-center space-x-1">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="gap-1" data-testid="button-services-menu">
                  Services
                  <ChevronDown className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="center" className="w-64">
                <DropdownMenuLabel>Digital Services</DropdownMenuLabel>
                {digitalServices.map((service) => (
                  <DropdownMenuItem key={service.path} asChild>
                    <Link href={service.path} data-testid={`link-service-${service.name.toLowerCase().replace(/\s+/g, '-')}`}>
                      <span className="cursor-pointer w-full">{service.name}</span>
                    </Link>
                  </DropdownMenuItem>
                ))}
                <DropdownMenuSeparator />
                <DropdownMenuLabel>Physical Services</DropdownMenuLabel>
                {physicalServices.map((service) => (
                  <DropdownMenuItem key={service.path} asChild>
                    <Link href={service.path} data-testid={`link-service-${service.name.toLowerCase().replace(/\s+/g, '-')}`}>
                      <span className="cursor-pointer w-full">{service.name}</span>
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <Link href="/products">
              <Button variant="ghost" data-testid="link-products">Products</Button>
            </Link>

            <Link href="/contact">
              <Button variant="default" className="ml-2" data-testid="button-contact">
                Contact Us
              </Button>
            </Link>
          </nav>

          <button
            className="md:hidden p-2 hover-elevate active-elevate-2 rounded-md"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            data-testid="button-mobile-menu"
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden border-t bg-background" data-testid="mobile-menu">
          <div className="container mx-auto px-6 py-4 space-y-2">
            <div className="space-y-1">
              <p className="text-sm font-semibold text-foreground px-3 py-2">Digital Services</p>
              {digitalServices.map((service) => (
                <Link key={service.path} href={service.path}>
                  <button
                    className="w-full text-left px-3 py-2 rounded-md hover-elevate active-elevate-2"
                    onClick={() => setIsMobileMenuOpen(false)}
                    data-testid={`mobile-link-${service.name.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {service.name}
                  </button>
                </Link>
              ))}
            </div>
            <div className="space-y-1 pt-2 border-t">
              <p className="text-sm font-semibold text-foreground px-3 py-2">Physical Services</p>
              {physicalServices.map((service) => (
                <Link key={service.path} href={service.path}>
                  <button
                    className="w-full text-left px-3 py-2 rounded-md hover-elevate active-elevate-2"
                    onClick={() => setIsMobileMenuOpen(false)}
                    data-testid={`mobile-link-${service.name.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {service.name}
                  </button>
                </Link>
              ))}
            </div>
            <Link href="/products">
              <button
                className="w-full text-left px-3 py-2 rounded-md hover-elevate active-elevate-2"
                onClick={() => setIsMobileMenuOpen(false)}
                data-testid="mobile-link-products"
              >
                Products
              </button>
            </Link>
            <Link href="/contact">
              <Button className="w-full" onClick={() => setIsMobileMenuOpen(false)} data-testid="mobile-button-contact">
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
