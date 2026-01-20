import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useBankContext } from '@/app/contexts/BankContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { Label } from '@/app/components/ui/label';
import { Textarea } from '@/app/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/app/components/ui/select';
import { Send, CheckCircle } from 'lucide-react';
import { toast } from 'sonner';

export function Virement() {
  const { currentUser, comptes, addTransaction } = useBankContext();
  const navigate = useNavigate();
  const [compteId, setCompteId] = useState('');
  const [destinataire, setDestinataire] = useState('');
  const [montant, setMontant] = useState('');
  const [message, setMessage] = useState('');

  const userComptes = comptes.filter((c) => c.userId === currentUser?.id);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const compte = userComptes.find((c) => c.id === compteId);
    if (compte && parseFloat(montant) > compte.solde) {
      toast.error('Solde insuffisant', {
        description: 'Le montant du virement dépasse le solde disponible',
      });
      return;
    }

    addTransaction({
      compteId,
      type: 'Virement',
      montant: parseFloat(montant),
      description: message || `Virement à ${destinataire}`,
      destinataire,
    });

    toast.success('Virement effectué avec succès!', {
      description: `${montant} MAD envoyé à ${destinataire}`,
      icon: <CheckCircle className="w-5 h-5 text-green-600" />,
    });

    setTimeout(() => navigate('/dashboard'), 1500);
  };

  return (
    <div className="max-w-2xl mx-auto">
      <Card>
        <CardHeader>
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
              <Send className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <CardTitle className="text-2xl">Effectuer un virement</CardTitle>
              <CardDescription>Transférez de l'argent vers un autre compte</CardDescription>
            </div>
          </div>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="compte">Compte source</Label>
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
              <Label htmlFor="destinataire">IBAN du destinataire</Label>
              <Input
                id="destinataire"
                placeholder="MA64 0110 1234 5678 9012 3456 78"
                value={destinataire}
                onChange={(e) => setDestinataire(e.target.value)}
                required
              />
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
              <Label htmlFor="message">Message (optionnel)</Label>
              <Textarea
                id="message"
                placeholder="Motif du virement..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={3}
              />
            </div>

            <div className="flex space-x-3">
              <Button type="submit" className="flex-1 bg-blue-600 hover:bg-blue-700">
                <CheckCircle className="w-4 h-4 mr-2" />
                Confirmer le virement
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
