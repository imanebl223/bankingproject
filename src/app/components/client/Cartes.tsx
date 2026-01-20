import React, { useState } from 'react';
import { useBankContext } from '@/app/contexts/BankContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Button } from '@/app/components/ui/button';
import { Badge } from '@/app/components/ui/badge';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/app/components/ui/alert-dialog';
import { CreditCard, AlertTriangle, Lock } from 'lucide-react';
import { toast } from 'sonner';

export function Cartes() {
  const { currentUser, cartes, declarerPerteCarte } = useBankContext();
  const userCartes = cartes.filter((c) => c.userId === currentUser?.id);

  const handleDeclarePerte = (carteId: string) => {
    declarerPerteCarte(carteId);
    toast.success('Carte bloquée avec succès', {
      description: 'Votre carte a été immédiatement bloquée pour votre sécurité',
    });
  };

  const getStatusColor = (statut: string) => {
    switch (statut) {
      case 'active':
        return 'bg-green-500';
      case 'bloquée':
        return 'bg-orange-500';
      case 'perdue':
        return 'bg-red-500';
      default:
        return 'bg-gray-500';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Mes Cartes Bancaires</h1>
          <p className="text-gray-600">Gérez vos cartes et leur sécurité</p>
        </div>
        <Button className="bg-gradient-to-r from-blue-600 to-green-600">
          <CreditCard className="w-4 h-4 mr-2" />
          Demander une carte
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {userCartes.map((carte) => (
          <Card key={carte.id} className="overflow-hidden hover:shadow-lg transition-shadow">
            <div
              className={`h-48 p-6 text-white relative ${
                carte.type === 'Visa'
                  ? 'bg-gradient-to-br from-blue-600 to-blue-800'
                  : 'bg-gradient-to-br from-orange-600 to-red-600'
              }`}
            >
              <div className="flex justify-between items-start mb-8">
                <div className="text-2xl font-bold">{carte.type}</div>
                <div className={`w-3 h-3 rounded-full ${getStatusColor(carte.statut)}`} />
              </div>

              <div className="space-y-4">
                <div className="font-mono text-xl tracking-wider">{carte.numero}</div>
                <div className="flex justify-between text-sm">
                  <div>
                    <p className="text-xs opacity-70">Expire</p>
                    <p className="font-semibold">{carte.dateExpiration}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs opacity-70">Statut</p>
                    <p className="font-semibold capitalize">{carte.statut}</p>
                  </div>
                </div>
              </div>
            </div>

            <CardContent className="p-4 space-y-3">
              <div className="flex items-center justify-between">
                <Badge variant={carte.statut === 'active' ? 'default' : 'destructive'}>
                  {carte.statut === 'active' ? 'Active' : carte.statut === 'perdue' ? 'Perdue' : 'Bloquée'}
                </Badge>
                {carte.statut === 'active' && (
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button variant="destructive" size="sm">
                        <AlertTriangle className="w-4 h-4 mr-2" />
                        Déclarer perte
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <div className="flex items-center space-x-3">
                          <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                            <Lock className="w-6 h-6 text-red-600" />
                          </div>
                          <div>
                            <AlertDialogTitle>Déclarer la perte de carte</AlertDialogTitle>
                            <AlertDialogDescription>
                              Cette action bloquera immédiatement votre carte {carte.numero}
                            </AlertDialogDescription>
                          </div>
                        </div>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Annuler</AlertDialogCancel>
                        <AlertDialogAction
                          onClick={() => handleDeclarePerte(carte.id)}
                          className="bg-red-600 hover:bg-red-700"
                        >
                          Confirmer le blocage
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {userCartes.length === 0 && (
        <Card className="p-12">
          <div className="text-center space-y-4">
            <div className="w-20 h-20 bg-gray-100 rounded-full mx-auto flex items-center justify-center">
              <CreditCard className="w-10 h-10 text-gray-400" />
            </div>
            <div>
              <h3 className="text-xl font-semibold">Aucune carte bancaire</h3>
              <p className="text-gray-600">Demandez votre première carte pour commencer</p>
            </div>
            <Button>Demander une carte</Button>
          </div>
        </Card>
      )}
    </div>
  );
}
