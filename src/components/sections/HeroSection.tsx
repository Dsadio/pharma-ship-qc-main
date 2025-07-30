import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Truck, Shield, Clock, MapPin } from "lucide-react";
import pharmacyHero from "@/assets/pharmacy-hero.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-hero">
      {/* Background Image Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20"
        style={{ backgroundImage: `url(${pharmacyHero})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-secondary/20" />
      
      <div className="container mx-auto px-6 py-24 relative z-10">
        <div className="max-w-6xl mx-auto text-center">
          {/* Badge */}
          <Badge variant="secondary" className="mb-6 text-lg px-6 py-2 animate-fade-in">
            <Shield className="w-4 h-4 mr-2" />
            Conforme Réglementation Québécoise
          </Badge>

          {/* Main Heading */}
          <h1 className="text-5xl md:text-7xl font-bold text-primary-foreground mb-8 animate-fade-in">
            Livraison Pharmaceutique
            <span className="block text-secondary">Professionnelle</span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-primary-foreground/90 mb-12 max-w-4xl mx-auto leading-relaxed animate-slide-in">
            Transport sécurisé de médicaments au Québec avec camions réfrigérés, 
            suivi GPS temps réel et conformité totale aux normes SAAQ.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-16 animate-fade-in">
            <Button variant="hero" size="hero" className="shadow-hover">
              <Truck className="w-6 h-6 mr-3" />
              Commander Maintenant
            </Button>
            <Button variant="outline" size="hero" className="bg-card/10 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
              <MapPin className="w-6 h-6 mr-3" />
              Suivre Livraison
            </Button>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto animate-fade-in">
            <div className="bg-card/10 backdrop-blur-sm rounded-2xl p-6 border border-primary-foreground/20 hover:bg-card/20 transition-all duration-300">
              <div className="w-16 h-16 bg-primary rounded-xl flex items-center justify-center mx-auto mb-4">
                <Truck className="w-8 h-8 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-semibold text-primary-foreground mb-2">
                Camions Réfrigérés
              </h3>
              <p className="text-primary-foreground/80">
                Maintien de la chaîne du froid selon les normes pharmaceutiques
              </p>
            </div>

            <div className="bg-card/10 backdrop-blur-sm rounded-2xl p-6 border border-primary-foreground/20 hover:bg-card/20 transition-all duration-300">
              <div className="w-16 h-16 bg-secondary rounded-xl flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-secondary-foreground" />
              </div>
              <h3 className="text-xl font-semibold text-primary-foreground mb-2">
                Livraison Express
              </h3>
              <p className="text-primary-foreground/80">
                Délais garantis avec suivi en temps réel
              </p>
            </div>

            <div className="bg-card/10 backdrop-blur-sm rounded-2xl p-6 border border-primary-foreground/20 hover:bg-card/20 transition-all duration-300">
              <div className="w-16 h-16 bg-success rounded-xl flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-success-foreground" />
              </div>
              <h3 className="text-xl font-semibold text-primary-foreground mb-2">
                Conformité Légale
              </h3>
              <p className="text-primary-foreground/80">
                Respect total des exigences réglementaires québécoises
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 w-full h-24 bg-background transform rotate-1 origin-bottom-left"></div>
    </section>
  );
};

export default HeroSection;