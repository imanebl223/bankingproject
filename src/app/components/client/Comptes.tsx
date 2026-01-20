import React, { useState } from 'react';
import { useBankContext } from '@/app/contexts/BankContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Button } from '@/app/components/ui/button';
import { Badge } from '@/app/components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/app/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/app/components/ui/select';
import { Label } from '@/app/components/ui/label';
import { Wallet, Plus, Eye, Copy } from 'lucide-react';
import { toast } from 'sonner';

export function Comptes() {
  const { currentUser, comptes, createCompte } = useBankContext();
  const [selectedType, setSelectedType] = useState('');
  const [openDialog, setOpenDialog] = useState(false);

  const userComptes = comptes.filter((c) => c.userId === currentUser?.id);

  const handleCreateCompte = () => {
    if (!selectedType) return;
    createCompte(selectedType);
    toast.success('Compte créé avec succès!');
    setOpenDialog(false);
    setSelectedType('');
  };

  const copyIBAN = (iban: string) => {
    navigator.clipboard.writeText(iban);
    toast.success('IBAN copié dans le presse-papiers');
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Mes Comptes Bancaires</h1>
          <p className="text-gray-600">Gérez tous vos comptes</p>
        </div>
        <Dialog open={openDialog} onOpenChange={setOpenDialog}>
          <DialogTrigger asChild>
            <Button className="bg-gradient-to-r from-blue-600 to-green-600">
              <Plus className="w-4 h-4 mr-2" />
              Nouveau Compte
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Créer un nouveau compte</DialogTitle>
              <DialogDescription>Sélectionnez le type de compte à créer</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Type de compte</Label>
                <Select value={selectedType} onValueChange={setSelectedType}>
                  <SelectTrigger>
                    <SelectValue placeholder="Choisir un type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Courant">Compte Courant</SelectItem>
                    <SelectItem value="Épargne">Compte Épargne</SelectItem>
                    <SelectItem value="Entreprise">Compte Entreprise</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button onClick={handleCreateCompte} className="w-full">
                Créer le compte
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {userComptes.map((compte) => (
          <Card key={compte.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-green-600 rounded-lg flex items-center justify-center">
                    <Wallet className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <CardTitle>{compte.type}</CardTitle>
                    <CardDescription>Compte {compte.type.toLowerCase()}</CardDescription>
                  </div>
                </div>
                <Badge variant={compte.actif ? 'default' : 'secondary'}>
                  {compte.actif ? 'Actif' : 'Inactif'}
                </Badge>
              </div>
            </CardHeader>

            <CardContent className="space-y-4">
              <div className="space-y-2">
                <p className="text-sm text-gray-600">IBAN</p>
                <div className="flex items-center space-x-2">
                  <p className="text-sm font-mono bg-gray-100 p-2 rounded flex-1">{compte.iban}</p>
                  <Button variant="ghost" size="sm" onClick={() => copyIBAN(compte.iban)}>
                    <Copy className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-sm text-gray-600">Solde disponible</p>
                <p className="text-3xl font-bold text-green-600">{compte.solde.toLocaleString('fr-MA')} MAD</p>
              </div>

              <Button variant="outline" className="w-full">
                <Eye className="w-4 h-4 mr-2" />
                Voir les détails
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {userComptes.length === 0 && (
        <Card className="p-12">
          <div className="text-center space-y-4">
            <div className="w-20 h-20 bg-gray-100 rounded-full mx-auto flex items-center justify-center">
              <Wallet className="w-10 h-10 text-gray-400" />
            </div>
            <div>
              <h3 className="text-xl font-semibold">Aucun compte bancaire</h3>
              <p className="text-gray-600">Créez votre premier compte pour commencer</p>
            </div>
            <Button onClick={() => setOpenDialog(true)}>Créer un compte</Button>
          </div>
        </Card>
      )}
    </div>
  );
}
