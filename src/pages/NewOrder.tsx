import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';

const NewOrder = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    medicationName: '',
    quantity: '',
    deliveryAddress: '',
    specialInstructions: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log(formData);
    toast({
      title: 'Commande passée!',
      description: 'Votre commande a été soumise avec succès.',
    });
    setFormData({
      medicationName: '',
      quantity: '',
      deliveryAddress: '',
      specialInstructions: '',
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 px-4">
      <Card className="w-full max-w-lg">
        <CardHeader>
          <CardTitle>Passer une nouvelle commande</CardTitle>
          <CardDescription>Remplissez les détails ci-dessous pour passer votre commande.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="medicationName">Nom du médicament</Label>
              <Input id="medicationName" value={formData.medicationName} onChange={handleChange} required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="quantity">Quantité</Label>
              <Input id="quantity" type="number" value={formData.quantity} onChange={handleChange} required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="deliveryAddress">Adresse de livraison</Label>
              <Input id="deliveryAddress" value={formData.deliveryAddress} onChange={handleChange} required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="specialInstructions">Instructions spéciales</Label>
              <Textarea id="specialInstructions" value={formData.specialInstructions} onChange={handleChange} />
            </div>
            <Button type="submit" className="w-full">Passer la commande</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default NewOrder;