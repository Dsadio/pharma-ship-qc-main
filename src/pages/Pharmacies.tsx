import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Building2 } from "lucide-react";

const Pharmacies = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-6 py-12">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Building2 className="w-6 h-6 mr-2 text-primary" />
              Pour les Pharmacies
            </CardTitle>
          </CardHeader>
          <CardContent className="prose max-w-none">
            <h2>Interface Complète de Gestion des Commandes</h2>
            <p>
              Notre plateforme offre aux pharmacies une interface sécurisée et intuitive pour gérer l'ensemble du processus de commande de médicaments. De l'inscription à la réception, tout est simplifié pour vous faire gagner du temps et assurer la conformité.
            </p>
            <h3>Fonctionnalités Clés :</h3>
            <ul>
              <li><strong>Inscription et Connexion Sécurisée :</strong> Protégez l'accès à votre compte avec notre système d'authentification robuste.</li>
              <li><strong>Formulaires de Commande Intelligents :</strong> Commandez rapidement des médicaments grâce à nos formulaires pré-remplis et notre catalogue intégré.</li>
              <li><strong>Suivi des Livraisons en Temps Réel :</strong> Suivez l'état de vos commandes, de la préparation à la livraison, avec des mises à jour GPS en direct.</li>
              <li><strong>Historique des Commandes :</strong> Accédez facilement à toutes vos commandes passées pour une gestion comptable et un suivi simplifiés.</li>
              <li><strong>Paiement Sécurisé :</strong> Intégration avec Stripe pour des transactions financières fiables et sécurisées.</li>
            </ul>
            <p>
              Nous nous engageons à fournir un outil qui non seulement répond à vos besoins logistiques, mais qui garantit également la sécurité et la traçabilité exigées par les normes réglementaires québécoises.
            </p>
          </CardContent>
        </Card>
      </main>
      <Footer />
    </div>
  );
};

export default Pharmacies;
