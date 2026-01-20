import React from 'react';
import { useBankContext } from '@/app/contexts/BankContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Button } from '@/app/components/ui/button';
import { Badge } from '@/app/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/app/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/app/components/ui/tabs';
import { Users, Wallet, CreditCard, TrendingUp, Shield, UserCog, ArrowUp, ArrowDown, Trash2 } from 'lucide-react';

export function AdminDashboard() {
  const { users, comptes, cartes, transactions, promoteUser, demoteUser, deleteUser, deleteAccount } = useBankContext();

  const stats = {
    totalUsers: users.length,
    totalComptes: comptes.length,
    totalCartes: cartes.length,
    totalTransactions: transactions.length,
    totalSolde: comptes.reduce((sum, c) => sum + c.solde, 0),
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-3">
        <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg flex items-center justify-center">
          <Shield className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-bold">Administration</h1>
          <p className="text-gray-600">Tableau de bord administrateur</p>
        </div>
      </div>

      {/* Statistiques */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Utilisateurs</CardTitle>
            <Users className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalUsers}</div>
            <p className="text-xs text-gray-600">Total des utilisateurs</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Comptes</CardTitle>
            <Wallet className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalComptes}</div>
            <p className="text-xs text-gray-600">Comptes bancaires</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Cartes</CardTitle>
            <CreditCard className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalCartes}</div>
            <p className="text-xs text-gray-600">Cartes actives</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Transactions</CardTitle>
            <TrendingUp className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalTransactions}</div>
            <p className="text-xs text-gray-600">Total des transactions</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-r from-purple-600 to-pink-600 text-white">
          <CardHeader className="space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Solde Total</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalSolde.toLocaleString('fr-MA')} MAD</div>
            <p className="text-xs opacity-80">Tous les comptes</p>
          </CardContent>
        </Card>
      </div>

      {/* Tabs de gestion */}
      <Tabs defaultValue="users" className="space-y-6">
        <TabsList>
          <TabsTrigger value="users">Utilisateurs</TabsTrigger>
          <TabsTrigger value="comptes">Comptes</TabsTrigger>
          <TabsTrigger value="transactions">Transactions</TabsTrigger>
        </TabsList>

        <TabsContent value="users">
          <Card>
            <CardHeader>
              <CardTitle>Gestion des Utilisateurs</CardTitle>
              <CardDescription>Liste de tous les utilisateurs de la plateforme</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Nom</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Téléphone</TableHead>
                    <TableHead>Rôle</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {users.map((user) => (
                    <TableRow key={user.id}>
                      <TableCell className="font-medium">{user.nom}</TableCell>
                      <TableCell>{user.email}</TableCell>
                      <TableCell>{user.telephone}</TableCell>
                      <TableCell>
                        <Badge variant={user.role === 'admin' ? 'default' : 'secondary'}>
                          {user.role === 'admin' ? 'Administrateur' : 'Client'}
                        </Badge>
                      </TableCell>
                      <TableCell className="flex gap-2">
                        {user.role === 'client' && (
                          <Button variant="outline" size="icon" title="Promouvoir admin" onClick={() => promoteUser(user.id)}>
                            <ArrowUp className="w-4 h-4" />
                          </Button>
                        )}
                        {user.role === 'admin' && (
                          <Button variant="outline" size="icon" title="Rétrograder client" onClick={() => demoteUser(user.id)}>
                            <ArrowDown className="w-4 h-4" />
                          </Button>
                        )}
                        <Button variant="destructive" size="icon" title="Supprimer utilisateur" onClick={() => deleteUser(user.id)}>
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="comptes">
          <Card>
            <CardHeader>
              <CardTitle>Gestion des Comptes</CardTitle>
              <CardDescription>Liste de tous les comptes bancaires</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>IBAN</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Propriétaire</TableHead>
                    <TableHead>Solde</TableHead>
                    <TableHead>Statut</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {comptes.map((compte) => {
                    const user = users.find((u) => u.id === compte.userId);
                    return (
                      <TableRow key={compte.id}>
                        <TableCell className="font-mono text-sm">{compte.iban}</TableCell>
                        <TableCell>{compte.type}</TableCell>
                        <TableCell>{user?.nom}</TableCell>
                        <TableCell className="font-semibold">{compte.solde.toLocaleString('fr-MA')} MAD</TableCell>
                        <TableCell>
                          <Badge variant={compte.actif ? 'default' : 'secondary'}>
                            {compte.actif ? 'Actif' : 'Inactif'}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Button variant="destructive" size="icon" title="Supprimer compte" onClick={() => deleteAccount(compte.id)}>
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="transactions">
          <Card>
            <CardHeader>
              <CardTitle>Dernières Transactions</CardTitle>
              <CardDescription>Historique de toutes les transactions</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead>Montant</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {transactions.slice(0, 10).map((transaction) => (
                    <TableRow key={transaction.id}>
                      <TableCell>{transaction.date}</TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            transaction.type === 'Dépôt'
                              ? 'default'
                              : transaction.type === 'Retrait'
                              ? 'destructive'
                              : 'secondary'
                          }
                        >
                          {transaction.type}
                        </Badge>
                      </TableCell>
                      <TableCell>{transaction.description}</TableCell>
                      <TableCell
                        className={`font-semibold ${
                          transaction.type === 'Dépôt' ? 'text-green-600' : 'text-red-600'
                        }`}
                      >
                        {transaction.type === 'Dépôt' ? '+' : '-'}
                        {transaction.montant.toLocaleString('fr-MA')} MAD
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
