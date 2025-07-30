import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { FileText } from "lucide-react";

const Legal = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-6 py-12">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <FileText className="w-6 h-6 mr-2 text-primary" />
              Documentation Légale
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="item-1">
                <AccordionTrigger>Politique de Confidentialité</AccordionTrigger>
                <AccordionContent className="prose max-w-none">
                  <p>Dernière mise à jour : 30 juillet 2025</p>
                  <p>Nous nous engageons à protéger la confidentialité de vos informations. Cette politique décrit comment nous collectons, utilisons et protégeons vos données personnelles...</p>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2">
                <AccordionTrigger>Conditions d'Utilisation</AccordionTrigger>
                <AccordionContent className="prose max-w-none">
                  <p>En utilisant nos services, vous acceptez les présentes conditions. Elles régissent votre accès et votre utilisation de la plateforme PharmaDelivery Québec...</p>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-3">
                <AccordionTrigger>Politique sur les Cookies</AccordionTrigger>
                <AccordionContent className="prose max-w-none">
                  <p>Notre site utilise des cookies pour améliorer votre expérience. Cette section explique quels cookies nous utilisons et pourquoi...</p>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </CardContent>
        </Card>
      </main>
      <Footer />
    </div>
  );
};

export default Legal;
