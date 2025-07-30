import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin } from "lucide-react";

const Suivi = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-6 py-12">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <MapPin className="w-6 h-6 mr-2 text-primary" />
              Suivi des Livraisons
            </CardTitle>
          </CardHeader>
          <CardContent className="prose max-w-none">
            <h2>Traçabilité Complète de Vos Commandes</h2>
            <p>
              Notre système de suivi en temps réel vous offre une visibilité complète sur l'acheminement de vos commandes, garantissant sécurité et ponctualité.
            </p>
            <h3>Fonctionnalités de Suivi :</h3>
            <ul>
              <li><strong>Géolocalisation GPS :</strong> Suivez la position exacte de nos véhicules de livraison sur une carte interactive.</li>
              <li><strong>Statut en Temps Réel :</strong> Recevez des notifications à chaque étape clé : commande confirmée, en préparation, en transit et livrée.</li>
              <li><strong>Heure d'Arrivée Estimée (HAE) :</strong> Obtenez une HAE précise qui se met à jour en fonction des conditions de trafic.</li>
              <li><strong>Preuve de Livraison Électronique :</strong> Accédez à la signature numérique et à la confirmation de livraison directement depuis votre interface.</li>
            </ul>
          </CardContent>
        </Card>
      </main>
      <Footer />
    </div>
  );
};

export default Suivi;
