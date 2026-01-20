import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import api from '../api/api';

export interface User {
  id: string;
  nom: string;
  email: string;
  telephone: string;
  role: 'client' | 'admin';
  adresse?: string;
  cin?: string;
  profession?: string;
  revenuMensuel?: number;
  profileComplete?: boolean;
}

export interface Compte {
  id: string;
  userId: string;
  iban: string;
  type: 'Courant' | 'Épargne' | 'Entreprise';
  solde: number;
  actif: boolean;
}

export interface Carte {
  id: string;
  userId: string;
  numero: string;
  type: 'Visa' | 'Mastercard';
  dateExpiration: string;
  statut: 'active' | 'bloquée' | 'perdue';
  compteId: string;
}

export interface Transaction {
  id: string;
  compteId: string;
  type: 'Dépôt' | 'Retrait' | 'Virement';
  montant: number;
  date: string;
  description: string;
  destinataire?: string;
}

export interface DemandeCredit {
  id: string;
  userId: string;
  montant: number;
  revenus: number;
  charges: number;
  situationPro: string;
  score: number;
  statut: 'en attente' | 'approuvé' | 'refusé';
  date: string;
}

interface BankContextType {
  currentUser: User | null;
  users: User[];
  comptes: Compte[];
  cartes: Carte[];
  transactions: Transaction[];
  demandesCredit: DemandeCredit[];
  login: (email: string, password: string) => boolean;
  logout: () => void;
  register: (nom: string, email: string, telephone: string, password: string) => boolean;
  updateProfile: (data: Partial<User>) => void;
  createCompte: (type: string) => void;
  addTransaction: (transaction: Omit<Transaction, 'id' | 'date'>) => void;
  declarerPerteCarte: (carteId: string) => void;
  demanderCredit: (data: Omit<DemandeCredit, 'id' | 'userId' | 'date' | 'score' | 'statut'>) => number;
}

const BankContext = createContext<BankContextType | undefined>(undefined);

export const useBankContext = () => {
  const context = useContext(BankContext);
  if (!context) {
    throw new Error('useBankContext must be used within BankProvider');
  }
  return context;
};

export const BankProvider: React.FC<{ children: ReactNode }> = ({ children }) => {

  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [comptes, setComptes] = useState<Compte[]>([]);
  const [cartes, setCartes] = useState<Carte[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [demandesCredit, setDemandesCredit] = useState<DemandeCredit[]>([]);

  // Chargement initial des données admin (users, comptes, cartes, transactions)
  useEffect(() => {
    // Utilisateurs
    api.adminListUsers()
      .then(async (res) => {
        if (res.ok) setUsers(await res.json());
      });
    // Comptes
    api.adminListAccounts()
      .then(async (res) => {
        if (res.ok) setComptes(await res.json());
      });
    // TODO: Ajouter chargement cartes et transactions si endpoints disponibles
  }, []);

  // Méthodes d'administration
  const promoteUser = async (id: string) => {
    const res = await api.adminPromoteUser(id);
    if (res.ok) {
      setUsers(users.map(u => u.id === id ? { ...u, role: 'admin' } : u));
    }
  };
  const demoteUser = async (id: string) => {
    const res = await api.adminDemoteUser(id);
    if (res.ok) {
      setUsers(users.map(u => u.id === id ? { ...u, role: 'client' } : u));
    }
  };
  const deleteUser = async (id: string) => {
    const res = await api.adminDeleteUser(id);
    if (res.ok) {
      setUsers(users.filter(u => u.id !== id));
    }
  };
  const deleteAccount = async (accountId: string) => {
    const res = await api.adminDeleteAccount(accountId);
    if (res.ok) {
      setComptes(comptes.filter(c => c.id !== accountId));
    }
  };

  const login = (email: string, password: string): boolean => {
    const user = users.find((u) => u.email === email);
    if (user) {
      setCurrentUser(user);
      return true;
    }
    return false;
  };

  const logout = () => {
    setCurrentUser(null);
  };

  const register = (nom: string, email: string, telephone: string, password: string): boolean => {
    if (users.some((u) => u.email === email)) {
      return false;
    }
    const newUser: User = {
      id: `user-${Date.now()}`,
      nom,
      email,
      telephone,
      role: 'client',
      profileComplete: false,
    };
    setUsers([...users, newUser]);
    setCurrentUser(newUser);
    return true;
  };

  const updateProfile = (data: Partial<User>) => {
    if (!currentUser) return;
    const updatedUser = { ...currentUser, ...data, profileComplete: true };
    setCurrentUser(updatedUser);
    setUsers(users.map((u) => (u.id === currentUser.id ? updatedUser : u)));
  };

  const createCompte = (type: string) => {
    if (!currentUser) return;
    const newCompte: Compte = {
      id: `cpt-${Date.now()}`,
      userId: currentUser.id,
      iban: `MA64 ${Math.random().toString().slice(2, 26)}`,
      type: type as 'Courant' | 'Épargne' | 'Entreprise',
      solde: 0,
      actif: true,
    };
    setComptes([...comptes, newCompte]);
  };

  const addTransaction = (transaction: Omit<Transaction, 'id' | 'date'>) => {
    const newTransaction: Transaction = {
      ...transaction,
      id: `tr-${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
    };
    setTransactions([newTransaction, ...transactions]);

    // Mettre à jour le solde du compte
    setComptes(
      comptes.map((c) => {
        if (c.id === transaction.compteId) {
          let newSolde = c.solde;
          if (transaction.type === 'Dépôt') {
            newSolde += transaction.montant;
          } else if (transaction.type === 'Retrait' || transaction.type === 'Virement') {
            newSolde -= transaction.montant;
          }
          return { ...c, solde: newSolde };
        }
        return c;
      })
    );
  };

  const declarerPerteCarte = (carteId: string) => {
    setCartes(cartes.map((c) => (c.id === carteId ? { ...c, statut: 'perdue' as const } : c)));
  };

  const demanderCredit = (data: Omit<DemandeCredit, 'id' | 'userId' | 'date' | 'score' | 'statut'>): number => {
    if (!currentUser) return 0;

    // Calcul du score de crédit (simplifié)
    const ratio = data.charges / data.revenus;
    let score = 100;
    if (ratio > 0.5) score -= 30;
    if (ratio > 0.7) score -= 30;
    if (data.situationPro === 'CDI') score += 20;
    if (data.situationPro === 'Freelance') score -= 10;

    const nouvelleDemandeScore = Math.max(0, Math.min(100, score));

    const nouvelleDemande: DemandeCredit = {
      id: `credit-${Date.now()}`,
      userId: currentUser.id,
      ...data,
      score: nouvelleDemandeScore,
      statut: nouvelleDemandeScore > 60 ? 'approuvé' : 'en attente',
      date: new Date().toISOString().split('T')[0],
    };

    setDemandesCredit([nouvelleDemande, ...demandesCredit]);
    return nouvelleDemandeScore;
  };

  const value: BankContextType & {
    promoteUser: (id: string) => Promise<void>;
    demoteUser: (id: string) => Promise<void>;
    deleteUser: (id: string) => Promise<void>;
    deleteAccount: (accountId: string) => Promise<void>;
  } = {
    currentUser,
    users,
    comptes,
    cartes,
    transactions,
    demandesCredit,
    login,
    logout,
    register,
    updateProfile,
    createCompte,
    addTransaction,
    declarerPerteCarte,
    demanderCredit,
    promoteUser,
    demoteUser,
    deleteUser,
    deleteAccount,
  };

  return <BankContext.Provider value={value}>{children}</BankContext.Provider>;
};
