import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Building2, Users, BarChart3, Truck, Clock, Shield, MapPin, CreditCard, FileText } from "lucide-react";
import deliveryTruck from "@/assets/delivery-truck.jpg";
import adminDashboard from "@/assets/admin-dashboard.jpg";
import { Link } from "react-router-dom";

const ServicesSection = () => {
  return (
    <section id="services" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4">
            Services Professionnels
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Solutions Complètes pour
            <span className="text-primary block">Tous Vos Besoins</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            De la commande à la livraison, nous offrons une gamme complète de services 
            adaptés aux pharmacies, administrateurs et exigences réglementaires du Québec.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {/* Pharmacies Services */}
          <Card className="bg-gradient-card border-accent hover:shadow-hover transition-all duration-300 group">
            <CardHeader className="text-center pb-4">
              <div className="w-16 h-16 bg-gradient-primary rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <Building2 className="w-8 h-8 text-primary-foreground" />
              </div>
              <CardTitle className="text-2xl font-bold text-foreground">
                Pour les Pharmacies
              </CardTitle>
              <CardDescription className="text-muted-foreground">
                Interface complète de gestion des commandes
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-center text-sm">
                  <CreditCard className="w-4 h-4 text-primary mr-3" />
                  <span>Inscription et connexion sécurisée</span>
                </div>
                <div className="flex items-center text-sm">
                  <FileText className="w-4 h-4 text-primary mr-3" />
                  <span>Formulaires de commande médicaments</span>
                </div>
                <div className="flex items-center text-sm">
                  <MapPin className="w-4 h-4 text-primary mr-3" />
                  <span>Suivi livraison temps réel</span>
                </div>
                <div className="flex items-center text-sm">
                  <Clock className="w-4 h-4 text-primary mr-3" />
                  <span>Historique des commandes</span>
                </div>
                <div className="flex items-center text-sm">
                  <Shield className="w-4 h-4 text-primary mr-3" />
                  <span>Paiement sécurisé Stripe</span>
                </div>
              </div>
              <Button asChild className="w-full mt-6" variant="default">
                <Link to="/pharmacies">Accéder à l'Interface</Link>
              </Button>
            </CardContent>
          </Card>

          {/* Admin Services */}
          <Card className="bg-gradient-card border-accent hover:shadow-hover transition-all duration-300 group">
            <CardHeader className="text-center pb-4">
              <div className="w-16 h-16 bg-gradient-secondary rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <Users className="w-8 h-8 text-secondary-foreground" />
              </div>
              <CardTitle className="text-2xl font-bold text-foreground">
                Administration
              </CardTitle>
              <CardDescription className="text-muted-foreground">
                Dashboard de gestion complète
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div 
                className="h-32 bg-cover bg-center rounded-lg mb-4 opacity-80"
                style={{ backgroundImage: `url(${adminDashboard})` }}
              />
              <div className="space-y-3">
                <div className="flex items-center text-sm">
                  <BarChart3 className="w-4 h-4 text-secondary mr-3" />
                  <span>Dashboard et rapports statistiques</span>
                </div>
                <div className="flex items-center text-sm">
                  <Truck className="w-4 h-4 text-secondary mr-3" />
                  <span>Gestion commandes et livraisons</span>
                </div>
                <div className="flex items-center text-sm">
                  <Users className="w-4 h-4 text-secondary mr-3" />
                  <span>Gestion des utilisateurs</span>
                </div>
              </div>
              <Button asChild className="w-full mt-6" variant="secondary">
                 <Link to="/auth">Dashboard Admin</Link>
              </Button>
            </CardContent>
          </Card>

          {/* Delivery Services */}
          <Card className="bg-gradient-card border-accent hover:shadow-hover transition-all duration-300 group">
            <CardHeader className="text-center pb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-success to-success/80 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <Truck className="w-8 h-8 text-success-foreground" />
              </div>
              <CardTitle className="text-2xl font-bold text-foreground">
                Livraison Spécialisée
              </CardTitle>
              <CardDescription className="text-muted-foreground">
                Transport pharmaceutique professionnel
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div 
                className="h-32 bg-cover bg-center rounded-lg mb-4"
                style={{ backgroundImage: `url(${deliveryTruck})` }}
              />
              <div className="space-y-3">
                <div className="flex items-center text-sm">
                  <Shield className="w-4 h-4 text-success mr-3" />
                  <span>Camions réfrigérés certifiés</span>
                </div>
                <div className="flex items-center text-sm">
                  <MapPin className="w-4 h-4 text-success mr-3" />
                  <span>Suivi GPS en temps réel</span>
                </div>
                <div className="flex items-center text-sm">
                  <Clock className="w-4 h-4 text-success mr-3" />
                  <span>Conformité transport médicaments</span>
                </div>
              </div>
              <Button asChild className="w-full mt-6" variant="success">
                <Link to="/suivi">Suivre Livraison</Link>
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Legal Compliance Section */}
        <div className="bg-accent-blue rounded-2xl p-8 md:p-12 text-center">
          <Badge variant="default" className="mb-4">
            <Shield className="w-4 h-4 mr-2" />
            Conformité Réglementaire
          </Badge>
          <h3 className="text-3xl font-bold text-foreground mb-4">
            Respect Total des Exigences Québécoises
          </h3>
          <p className="text-lg text-muted-foreground mb-8 max-w-3xl mx-auto">
            Notre service respecte intégralement toutes les réglementations du Québec 
            concernant le transport de médicaments, l'enregistrement d'entreprise et les normes SAAQ.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild variant="default" size="lg">
              <Link to="/certifications">Voir Nos Certifications</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link to="/legal">Documentation Légale</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;