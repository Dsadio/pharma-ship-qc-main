import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Phone, Mail, MapPin, Clock, Shield, FileText } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Checkbox } from "@/components/ui/checkbox";

const contactSchema = z.object({
  firstName: z.string().min(1, { message: "Le prénom est requis" }),
  lastName: z.string().min(1, { message: "Le nom est requis" }),
  email: z.string().email({ message: "Adresse email invalide" }),
  phone: z.string().optional(),
  subject: z.string().min(1, { message: "Le sujet est requis" }),
  message: z.string().min(10, { message: "Le message doit contenir au moins 10 caractères" }),
  consent: z.boolean().refine(val => val === true, { message: "Vous devez accepter les conditions" }),
});

const ContactSection = () => {
  const { toast } = useToast();
  const form = useForm<z.infer<typeof contactSchema>>({
    resolver: zodResolver(contactSchema),
    defaultValues: { firstName: '', lastName: '', email: '', phone: '', subject: '', message: '', consent: false },
  });

  const onSubmit = (values: z.infer<typeof contactSchema>) => {
    console.log(values);
    toast({
      title: "Message envoyé!",
      description: "Nous vous répondrons dans les plus brefs délais.",
    });
    form.reset();
  };

  return (
    <section id="contact" className="py-24 bg-accent-blue">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge variant="default" className="mb-4">
            <Phone className="w-4 h-4 mr-2" />
            Contact & Support
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Besoin d'Aide ou
            <span className="text-primary block">d'Informations ?</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Notre équipe d'experts est disponible pour répondre à vos questions 
            sur nos services de livraison pharmaceutique et la conformité réglementaire.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-foreground mb-6">
                Informations de Contact
              </h3>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-primary rounded-xl flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Téléphone</h4>
                    <p className="text-muted-foreground">1-800-PHARMA-QC</p>
                    <p className="text-sm text-muted-foreground">(1-800-742-7622)</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-secondary rounded-xl flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-secondary-foreground" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Email</h4>
                    <p className="text-muted-foreground">support@pharmadelivery.qc.ca</p>
                    <p className="text-sm text-muted-foreground">commandes@pharmadelivery.qc.ca</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-success rounded-xl flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-success-foreground" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Adresse</h4>
                    <p className="text-muted-foreground">
                      1234 Rue Pharmaceutique<br />
                      Montréal, QC H3X 2Y7<br />
                      Canada
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-warning rounded-xl flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-warning-foreground" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Heures d'Ouverture</h4>
                    <p className="text-muted-foreground">
                      Lun-Ven: 7h00 - 19h00<br />
                      Sam: 8h00 - 16h00<br />
                      Dim: Urgences seulement
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Legal Information */}
            <Card className="bg-card border-accent">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Shield className="w-5 h-5 text-primary mr-2" />
                  Informations Légales
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center text-sm">
                  <FileText className="w-4 h-4 text-muted-foreground mr-3" />
                  <span>NEQ: 1234567890 QC</span>
                </div>
                <div className="flex items-center text-sm">
                  <Shield className="w-4 h-4 text-muted-foreground mr-3" />
                  <span>Permis Transport SAAQ: PTM-2024-001</span>
                </div>
                <div className="flex items-center text-sm">
                  <FileText className="w-4 h-4 text-muted-foreground mr-3" />
                  <span>Licence Pharmaceutique: LPH-QC-2024</span>
                </div>
                <Button variant="outline" size="sm" className="mt-4 w-full">
                  Voir Toutes les Certifications
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Contact Form */}
          <Card className="bg-card border-accent shadow-medical">
            <CardHeader>
              <CardTitle className="text-2xl">Nous Contacter</CardTitle>
              <CardDescription>
                Envoyez-nous un message et nous vous répondrons rapidement
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="firstName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Prénom *</FormLabel>
                          <FormControl>
                            <Input placeholder="Votre prénom" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="lastName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Nom *</FormLabel>
                          <FormControl>
                            <Input placeholder="Votre nom" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email *</FormLabel>
                        <FormControl>
                          <Input type="email" placeholder="votre@email.com" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Téléphone</FormLabel>
                        <FormControl>
                          <Input type="tel" placeholder="(514) 123-4567" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="subject"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Sujet *</FormLabel>
                        <FormControl>
                          <Input placeholder="Sujet de votre message" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Message *</FormLabel>
                        <FormControl>
                          <Textarea placeholder="Décrivez votre demande..." {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="consent"
                    render={({ field }) => (
                      <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                        <FormControl>
                          <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                        </FormControl>
                        <div className="space-y-1 leading-none">
                          <FormLabel>
                            J'accepte que mes données soient utilisées pour répondre à ma demande conformément à notre politique de confidentialité.
                          </FormLabel>
                          <FormMessage />
                        </div>
                      </FormItem>
                    )}
                  />
                  <Button type="submit" variant="default" size="lg" className="w-full" disabled={form.formState.isSubmitting}>
                    <Mail className="w-4 h-4 mr-2" />
                    {form.formState.isSubmitting ? 'Envoi en cours...' : 'Envoyer le Message'}
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;