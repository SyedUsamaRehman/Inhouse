import { Link } from 'wouter';
import { Building2, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t bg-card">
      <div className="container mx-auto max-w-7xl px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Building2 className="h-6 w-6 text-primary" />
              <h3 className="text-xl font-bold font-mono">Inhouse</h3>
            </div>
            <p className="text-muted-foreground text-sm">
              Your trusted partner for premium services and products. Transforming spaces with quality and expertise.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/services/signboard">
                  <a className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="footer-link-signboard">
                    Signboard
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/services/printing">
                  <a className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="footer-link-printing">
                    Printing Services
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/services/interior">
                  <a className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="footer-link-interior">
                    Interior Designing
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/services/construction">
                  <a className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="footer-link-construction">
                    Construction
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/services/cladding">
                  <a className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="footer-link-cladding">
                    Cladding Services
                  </a>
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/products">
                  <a className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="footer-link-products">
                    Products
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/contact">
                  <a className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="footer-link-contact">
                    Contact Us
                  </a>
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                <span>info@inhouse.com</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                <span>123 Business Ave, City</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Inhouse. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
