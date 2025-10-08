import { Link } from 'wouter';
import { Building2, Mail, Phone, MapPin } from 'lucide-react';
import logoImage from '@assets/WhatsApp Image 2025-10-08 at 5.27.05 PM_1759926462584.jpeg';

export default function Footer() {
  return (
    <footer className="border-t bg-card">
      <div className="container mx-auto max-w-7xl px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <img src={logoImage} alt="Inhouse.pk" className="h-8 w-auto" />
            </div>
            <p className="text-muted-foreground text-sm">
              Your trusted partner for digital and physical services. Transforming businesses with quality and expertise.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Digital Services</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/services/video-editing" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="footer-link-video-editing">
                  Video Editing
                </Link>
              </li>
              <li>
                <Link href="/services/digital-marketing" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="footer-link-digital-marketing">
                  Digital Marketing
                </Link>
              </li>
            </ul>
            <h4 className="font-semibold mb-4 mt-6">Physical Services</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/services/signboard" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="footer-link-signboard">
                  Signboard
                </Link>
              </li>
              <li>
                <Link href="/services/printing" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="footer-link-printing">
                  Printing Services
                </Link>
              </li>
              <li>
                <Link href="/services/interior" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="footer-link-interior">
                  Interior Design
                </Link>
              </li>
              <li>
                <Link href="/services/construction" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="footer-link-construction">
                  Construction
                </Link>
              </li>
              <li>
                <Link href="/services/cladding" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="footer-link-cladding">
                  Cladding
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/products" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="footer-link-products">
                  Products
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="footer-link-contact">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                <span>+92 (XXX) XXX-XXXX</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                <span>info@inhouse.pk</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                <span>Pakistan</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Inhouse.pk. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
