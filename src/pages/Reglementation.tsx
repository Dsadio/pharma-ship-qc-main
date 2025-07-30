import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Shield } from "lucide-react";

const Reglementation = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-6 py-12">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Shield className="w-6 h-6 mr-2 text-primary" />
              Conformité Réglementaire
            </CardTitle>
          </CardHeader>
          <CardContent className="prose max-w-none">
            <h2>Respect Total des Exigences Québécoises</h2>
            <p>
              La conformité est au cœur de nos opérations. Nous respectons intégralement toutes les réglementations du Québec concernant le transport de médicaments, l'enregistrement d'entreprise et les normes de la SAAQ.
            </p>
            <h3>Nos Engagements :</h3>
            <ul>
              <li><strong>Normes de Transport de Médicaments :</strong> Nos véhicules et procédures respectent les exigences de température et de sécurité.</li>
              <li><strong>Licences et Permis :</strong> Nous maintenons à jour toutes les licences requises pour le transport pharmaceutique au Québec.</li>
              <li><strong>Conformité SAAQ :</strong> Nos véhicules sont inspectés régulièrement et nos chauffeurs sont formés pour répondre aux normes de la SAAQ.</li>
              <li><strong>Protection des Données :</strong> Nous assurons la confidentialité des informations de commande et des données des patients.</li>
            </ul>
          </CardContent>
        </Card>
      </main>
      <Footer />
    </div>
  );
};

export default Reglementation;
