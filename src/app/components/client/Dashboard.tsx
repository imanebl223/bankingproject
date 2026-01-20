import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useBankContext } from '@/app/contexts/BankContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Button } from '@/app/components/ui/button';
import { ArrowDownCircle, ArrowUpCircle, Send, CreditCard, Wallet, TrendingUp, Bell } from 'lucide-react';
import { Badge } from '@/app/components/ui/badge';

export function Dashboard() {
  const { currentUser, comptes, cartes, transactions } = useBankContext();
  const navigate = useNavigate();

  const userComptes = comptes.filter((c) => c.userId === currentUser?.id);
  const userCartes = cartes.filter((c) => c.userId === currentUser?.id);
  const soldeTotal = userComptes.reduce((sum, c) => sum + c.solde, 0);

  const recentTransactions = transactions
    .filter((t) => userComptes.some((c) => c.id === t.compteId))
    .slice(0, 5);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Bienvenue, {currentUser?.nom}</h1>
        <p className="text-gray-600">Voici un aperçu de vos finances</p>
      </div>

      {/* Solde Total */}
      <Card className="bg-gradient-to-r from-blue-600 to-green-600 text-white">
        <CardHeader>
          <CardDescription className="text-blue-100">Solde total</CardDescription>
          <CardTitle className="text-4xl">{soldeTotal.toLocaleString('fr-MA')} MAD</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex space-x-3">
            <Button onClick={() => navigate('/depot')} variant="secondary" size="sm">
              <ArrowDownCircle className="w-4 h-4 mr-2" />
              Dépôt
            </Button>
            <Button onClick={() => navigate('/retrait')} variant="secondary" size="sm">
              <ArrowUpCircle className="w-4 h-4 mr-2" />
              Retrait
            </Button>
            <Button onClick={() => navigate('/virement')} variant="secondary" size="sm">
              <Send className="w-4 h-4 mr-2" />
              Virement
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Actions rapides */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card
          className="cursor-pointer hover:shadow-lg transition-shadow"
          onClick={() => navigate('/comptes')}
        >
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Mes Comptes</CardTitle>
            <Wallet className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{userComptes.length}</div>
            <p className="text-xs text-gray-600">Comptes actifs</p>
          </CardContent>
        </Card>

        <Card
          className="cursor-pointer hover:shadow-lg transition-shadow"
          onClick={() => navigate('/cartes')}
        >
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Mes Cartes</CardTitle>
            <CreditCard className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{userCartes.length}</div>
            <p className="text-xs text-gray-600">Cartes bancaires</p>
          </CardContent>
        </Card>

        <Card
          className="cursor-pointer hover:shadow-lg transition-shadow"
          onClick={() => navigate('/credit')}
        >
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Crédit</CardTitle>
            <TrendingUp className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Demander</div>
            <p className="text-xs text-gray-600">Simulation instantanée</p>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Notifications</CardTitle>
            <Bell className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3</div>
            <p className="text-xs text-gray-600">Nouvelles notifications</p>
          </CardContent>
        </Card>
      </div>

      {/* Comptes et Transactions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Mes Comptes */}
        <Card>
          <CardHeader>
            <CardTitle>Mes Comptes</CardTitle>
            <CardDescription>Aperçu de vos comptes bancaires</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {userComptes.map((compte) => (
              <div key={compte.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-semibold">{compte.type}</p>
                  <p className="text-sm text-gray-600">{compte.iban}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-lg">{compte.solde.toLocaleString('fr-MA')} MAD</p>
                  <Badge variant={compte.actif ? 'default' : 'secondary'}>
                    {compte.actif ? 'Actif' : 'Inactif'}
                  </Badge>
                </div>
              </div>
            ))}
            <Button onClick={() => navigate('/comptes')} variant="outline" className="w-full">
              Voir tous les comptes
            </Button>
          </CardContent>
        </Card>

        {/* Dernières Transactions */}
        <Card>
          <CardHeader>
            <CardTitle>Dernières Transactions</CardTitle>
            <CardDescription>Historique récent</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {recentTransactions.map((transaction) => (
              <div key={transaction.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      transaction.type === 'Dépôt'
                        ? 'bg-green-100'
                        : transaction.type === 'Retrait'
                        ? 'bg-red-100'
                        : 'bg-blue-100'
                    }`}
                  >
                    {transaction.type === 'Dépôt' ? (
                      <ArrowDownCircle className="w-5 h-5 text-green-600" />
                    ) : transaction.type === 'Retrait' ? (
                      <ArrowUpCircle className="w-5 h-5 text-red-600" />
                    ) : (
                      <Send className="w-5 h-5 text-blue-600" />
                    )}
                  </div>
                  <div>
                    <p className="font-semibold text-sm">{transaction.description}</p>
                    <p className="text-xs text-gray-600">{transaction.date}</p>
                  </div>
                </div>
                <div className={`font-bold ${transaction.type === 'Dépôt' ? 'text-green-600' : 'text-red-600'}`}>
                  {transaction.type === 'Dépôt' ? '+' : '-'}
                  {transaction.montant.toLocaleString('fr-MA')} MAD
                </div>
              </div>
            ))}
            {recentTransactions.length === 0 && (
              <p className="text-center text-gray-500 py-8">Aucune transaction récente</p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
