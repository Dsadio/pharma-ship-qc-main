import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ShieldCheck, FileText, Truck } from "lucide-react";

const certifications = [
  {
    title: "Permis de Transport de Médicaments (SAAQ)",
    id: "PTM-2024-001",
    issuer: "Société de l'assurance automobile du Québec (SAAQ)",
    description: "Autorise le transport sécurisé de produits pharmaceutiques sur l'ensemble du territoire québécois, conformément aux normes en vigueur.",
    icon: Truck,
  },
  {
    title: "Licence d'Exploitation d'Entreprise de Services Monétaires",
    id: "LPH-QC-2024",
    issuer: "Santé Canada",
    description: "Certifie que nos installations et nos processus respectent les Bonnes Pratiques de Fabrication (BPF) pour le stockage et la manipulation de produits de santé.",
    icon: ShieldCheck,
  },
  {
    title: "Numéro d'Entreprise du Québec (NEQ)",
    id: "1234567890 QC",
    issuer: "Registraire des entreprises du Québec",
    description: "Immatriculation officielle de l'entreprise, attestant de notre existence légale et de notre droit d'exercer des activités commerciales au Québec.",
    icon: FileText,
  },
  {
    title: "Certification ISO 9001:2015",
    id: "ISO-9001-2024",
    issuer: "Bureau de normalisation du Québec (BNQ)",
    description: "Démontre notre engagement envers un système de management de la qualité rigoureux, axé sur la satisfaction client et l'amélioration continue.",
    icon: ShieldCheck,
  },
];

const Certifications = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-6 py-12">
        <div className="text-center mb-12">
          <Badge variant="secondary" className="mb-4">
            Nos Engagements Qualité
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground">
            Certifications et Agréments
          </h1>
          <p className="text-lg text-muted-foreground mt-4 max-w-3xl mx-auto">
            PharmaDelivery Québec s'engage à respecter les normes les plus strictes pour garantir un service sécurisé et fiable.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {certifications.map((cert) => (
            <Card key={cert.id} className="hover:shadow-medical transition-shadow duration-300">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <CardTitle className="text-xl font-bold text-primary pr-4">{cert.title}</CardTitle>
                  <cert.icon className="w-8 h-8 text-secondary flex-shrink-0" />
                </div>
                <p className="text-sm font-mono text-muted-foreground pt-1">{cert.id}</p>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-foreground mb-2">
                  <strong>Émetteur:</strong> {cert.issuer}
                </p>
                <p className="text-muted-foreground">{cert.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Certifications;
