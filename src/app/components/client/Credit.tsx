import React, { useState } from 'react';
import { useBankContext } from '@/app/contexts/BankContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { Label } from '@/app/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/app/components/ui/select';
import { Progress } from '@/app/components/ui/progress';
import { Badge } from '@/app/components/ui/badge';
import { TrendingUp, CheckCircle, XCircle, AlertCircle } from 'lucide-react';

export function Credit() {
  const { demanderCredit, demandesCredit, currentUser } = useBankContext();
  const [montant, setMontant] = useState('');
  const [revenus, setRevenus] = useState('');
  const [charges, setCharges] = useState('');
  const [situationPro, setSituationPro] = useState('');
  const [score, setScore] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);

  const userDemandesCredit = demandesCredit.filter((d) => d.userId === currentUser?.id);

  const handleCalculer = () => {
    const calculatedScore = demanderCredit({
      montant: parseFloat(montant),
      revenus: parseFloat(revenus),
      charges: parseFloat(charges),
      situationPro,
    });
    setScore(calculatedScore);
    setShowResult(true);
  };

  const resetForm = () => {
    setMontant('');
    setRevenus('');
    setCharges('');
    setSituationPro('');
    setScore(null);
    setShowResult(false);
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-orange-600';
    return 'text-red-600';
  };

  const getScoreMessage = (score: number) => {
    if (score >= 80)
      return { text: 'Excellent score! Votre demande sera très probablement approuvée.', icon: CheckCircle };
    if (score >= 60)
      return { text: 'Score correct. Votre demande sera étudiée par notre équipe.', icon: AlertCircle };
    return { text: 'Score insuffisant. Nous vous recommandons d\'améliorer votre situation financière.', icon: XCircle };
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Demande de Crédit</h1>
        <p className="text-gray-600">Calculez votre score de crédit instantanément</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Formulaire */}
        <Card>
          <CardHeader>
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <CardTitle>Simulation de crédit</CardTitle>
                <CardDescription>Remplissez vos informations financières</CardDescription>
              </div>
            </div>
          </CardHeader>

          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="montant">Montant souhaité (MAD)</Label>
              <Input
                id="montant"
                type="number"
                min="1000"
                step="1000"
                placeholder="50000"
                value={montant}
                onChange={(e) => setMontant(e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="revenus">Revenus mensuels (MAD)</Label>
              <Input
                id="revenus"
                type="number"
                min="1"
                placeholder="10000"
                value={revenus}
                onChange={(e) => setRevenus(e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="charges">Charges mensuelles (MAD)</Label>
              <Input
                id="charges"
                type="number"
                min="0"
                placeholder="3000"
                value={charges}
                onChange={(e) => setCharges(e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="situation">Situation professionnelle</Label>
              <Select value={situationPro} onValueChange={setSituationPro} required>
                <SelectTrigger id="situation">
                  <SelectValue placeholder="Choisir votre situation" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="CDI">CDI (Contrat à durée indéterminée)</SelectItem>
                  <SelectItem value="CDD">CDD (Contrat à durée déterminée)</SelectItem>
                  <SelectItem value="Freelance">Freelance / Indépendant</SelectItem>
                  <SelectItem value="Fonctionnaire">Fonctionnaire</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {!showResult ? (
              <Button
                onClick={handleCalculer}
                disabled={!montant || !revenus || !charges || !situationPro}
                className="w-full bg-purple-600 hover:bg-purple-700"
              >
                <TrendingUp className="w-4 h-4 mr-2" />
                Calculer mon score
              </Button>
            ) : (
              <Button onClick={resetForm} variant="outline" className="w-full">
                Nouvelle simulation
              </Button>
            )}
          </CardContent>
        </Card>

        {/* Résultat */}
        <Card>
          <CardHeader>
            <CardTitle>Résultat du scoring</CardTitle>
            <CardDescription>Évaluation de votre demande</CardDescription>
          </CardHeader>

          <CardContent>
            {showResult && score !== null ? (
              <div className="space-y-6">
                <div className="text-center space-y-4">
                  <div>
                    <p className="text-sm text-gray-600 mb-2">Votre score de crédit</p>
                    <p className={`text-6xl font-bold ${getScoreColor(score)}`}>{score}/100</p>
                  </div>

                  <Progress value={score} className="h-4" />

                  <div className={`p-4 rounded-lg ${score >= 60 ? 'bg-green-50' : 'bg-red-50'}`}>
                    <div className="flex items-start space-x-3">
                      {React.createElement(getScoreMessage(score).icon, {
                        className: `w-6 h-6 ${score >= 60 ? 'text-green-600' : 'text-red-600'} flex-shrink-0`,
                      })}
                      <p className="text-sm">{getScoreMessage(score).text}</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-3 border-t pt-4">
                  <h3 className="font-semibold">Détails de votre demande</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Montant demandé:</span>
                      <span className="font-semibold">{montant} MAD</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Revenus mensuels:</span>
                      <span className="font-semibold">{revenus} MAD</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Charges mensuelles:</span>
                      <span className="font-semibold">{charges} MAD</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Situation:</span>
                      <span className="font-semibold">{situationPro}</span>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-12 space-y-4">
                <div className="w-20 h-20 bg-purple-100 rounded-full mx-auto flex items-center justify-center">
                  <TrendingUp className="w-10 h-10 text-purple-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold">Aucune simulation</h3>
                  <p className="text-gray-600">Remplissez le formulaire pour calculer votre score</p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Historique */}
      {userDemandesCredit.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Historique des demandes</CardTitle>
            <CardDescription>Vos demandes de crédit précédentes</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {userDemandesCredit.map((demande) => (
                <div key={demande.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-semibold">{demande.montant.toLocaleString('fr-MA')} MAD</p>
                    <p className="text-sm text-gray-600">
                      {demande.situationPro} • {demande.date}
                    </p>
                  </div>
                  <div className="text-right space-y-2">
                    <p className={`text-2xl font-bold ${getScoreColor(demande.score)}`}>{demande.score}/100</p>
                    <Badge variant={demande.statut === 'approuvé' ? 'default' : demande.statut === 'refusé' ? 'destructive' : 'secondary'}>
                      {demande.statut}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
