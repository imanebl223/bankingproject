import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useBankContext } from '@/app/contexts/BankContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { Label } from '@/app/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/app/components/ui/select';
import { ArrowDownCircle, CheckCircle } from 'lucide-react';
import { toast } from 'sonner';

export function Depot() {
  const { currentUser, comptes, addTransaction } = useBankContext();
  const navigate = useNavigate();
  const [compteId, setCompteId] = useState('');
  const [montant, setMontant] = useState('');
  const [methode, setMethode] = useState('');

  const userComptes = comptes.filter((c) => c.userId === currentUser?.id);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    addTransaction({
      compteId,
      type: 'Dépôt',
      montant: parseFloat(montant),
      description: `Dépôt - ${methode}`,
    });

    toast.success('Dépôt effectué avec succès!', {
      description: `${montant} MAD déposé sur votre compte`,
      icon: <CheckCircle className="w-5 h-5 text-green-600" />,
    });

    setTimeout(() => navigate('/dashboard'), 1500);
  };

  return (
    <div className="max-w-2xl mx-auto">
      <Card>
        <CardHeader>
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
              <ArrowDownCircle className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <CardTitle className="text-2xl">Effectuer un dépôt</CardTitle>
              <CardDescription>Ajoutez des fonds à votre compte</CardDescription>
            </div>
          </div>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="compte">Compte destinataire</Label>
              <Select value={compteId} onValueChange={setCompteId} required>
                <SelectTrigger id="compte">
                  <SelectValue placeholder="Sélectionnez un compte" />
                </SelectTrigger>
                <SelectContent>
                  {userComptes.map((compte) => (
                    <SelectItem key={compte.id} value={compte.id}>
                      {compte.type} - {compte.iban} ({compte.solde.toLocaleString('fr-MA')} MAD)
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="montant">Montant (MAD)</Label>
              <Input
                id="montant"
                type="number"
                min="1"
                step="0.01"
                placeholder="0.00"
                value={montant}
                onChange={(e) => setMontant(e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="methode">Méthode de dépôt</Label>
              <Select value={methode} onValueChange={setMethode} required>
                <SelectTrigger id="methode">
                  <SelectValue placeholder="Sélectionnez une méthode" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Espèces">Espèces</SelectItem>
                  <SelectItem value="Chèque">Chèque</SelectItem>
                  <SelectItem value="Virement externe">Virement externe</SelectItem>
                  <SelectItem value="Carte bancaire">Carte bancaire</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex space-x-3">
              <Button type="submit" className="flex-1 bg-green-600 hover:bg-green-700">
                <CheckCircle className="w-4 h-4 mr-2" />
                Confirmer le dépôt
              </Button>
              <Button type="button" variant="outline" onClick={() => navigate('/dashboard')}>
                Annuler
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
