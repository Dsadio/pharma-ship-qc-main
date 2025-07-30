import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Truck, Phone, Mail, MapPin, Shield, FileText, Globe } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-foreground text-primary-foreground">
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-6">
            <div className="flex items-center space-x-3">
              <div className="flex items-center justify-center w-12 h-12 bg-gradient-primary rounded-xl">
                <Truck className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h3 className="text-xl font-bold">PharmaDelivery</h3>
                <p className="text-sm text-primary-foreground/70">Québec Professionnel</p>
              </div>
            </div>
            <p className="text-primary-foreground/80 leading-relaxed">
              Leader québécois en transport pharmaceutique sécurisé. 
              Conformité totale aux réglementations provinciales et service d'excellence.
            </p>
            <div className="space-y-2">
              <p className="text-sm text-primary-foreground/70">NEQ: 1234567890 QC</p>
              <p className="text-sm text-primary-foreground/70">Permis SAAQ: PTM-2024-001</p>
            </div>
          </div>

          {/* Services */}
          <div className="space-y-6">
            <h4 className="text-lg font-semibold">Services</h4>
            <ul className="space-y-3">
              <li>
                <Link to="/pharmacies" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Interface Pharmacies
                </Link>
              </li>
              <li>
                <Link to="/auth" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Dashboard Admin
                </Link>
              </li>
              <li>
                <Link to="/suivi" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Suivi Livraison
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal & Compliance */}
          <div className="space-y-6">
            <h4 className="text-lg font-semibold">
              <Shield className="w-4 h-4 inline mr-2" />
              Conformité Légale
            </h4>
            <ul className="space-y-3">
              <li>
                <Link to="/certifications" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Permis & Licences
                </Link>
              </li>
              <li>
                <Link to="/reglementation" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Normes SAAQ
                </Link>
              </li>
              <li>
                <Link to="/legal" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Politique Confidentialité
                </Link>
              </li>
              <li>
                <Link to="/legal" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Conditions d'Utilisation
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-6">
            <h4 className="text-lg font-semibold">Contact</h4>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-primary" />
                <span className="text-primary-foreground/80">1-800-PHARMA-QC</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-primary" />
                <span className="text-primary-foreground/80">support@pharmadelivery.qc.ca</span>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="w-4 h-4 text-primary mt-0.5" />
                <span className="text-primary-foreground/80">
                  1234 Rue Pharmaceutique<br />
                  Montréal, QC H3X 2Y7
                </span>
              </div>
            </div>

            {/* Language Toggle */}
            <div className="flex items-center space-x-2">
              <Globe className="w-4 h-4 text-primary" />
              <Button variant="ghost" size="sm" className="text-primary-foreground/80 hover:text-primary-foreground p-0 h-auto">
                Français
              </Button>
              <span className="text-primary-foreground/60">|</span>
              <Button variant="ghost" size="sm" className="text-primary-foreground/60 hover:text-primary-foreground p-0 h-auto">
                English
              </Button>
            </div>
          </div>
        </div>

        <Separator className="my-12 bg-primary-foreground/20" />

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="text-center md:text-left">
            <p className="text-primary-foreground/70">
              © 2024 PharmaDelivery Québec. Tous droits réservés.
            </p>
            <p className="text-sm text-primary-foreground/60 mt-1">
              Entreprise québécoise certifiée • Transport pharmaceutique professionnel
            </p>
          </div>

          <div className="flex items-center space-x-6">
            <a href="#accessibility" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors text-sm">
              Accessibilité
            </a>
            <a href="#sitemap" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors text-sm">
              Plan du Site
            </a>
            <div className="flex items-center space-x-2">
              <FileText className="w-4 h-4 text-primary" />
              <span className="text-sm text-primary-foreground/70">WCAG 2.1 AA</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;