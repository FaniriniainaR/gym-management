import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface Member {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  subscriptionType: string;
  subscriptionStatus: 'active' | 'expired' | 'pending';
  expirationDate: string;
  joinDate: string;
}

export interface Subscription {
  id: string;
  memberId: string;
  memberName: string;
  type: string;
  amount: number;
  startDate: string;
  endDate: string;
  paymentStatus: 'paid' | 'unpaid' | 'overdue';
}

export interface User {
  id: string;
  username: string;
  role: 'admin' | 'employee';
}

interface DataContextType {
  members: Member[];
  subscriptions: Subscription[];
  users: User[];
  addMember: (member: Omit<Member, 'id'>) => void;
  updateMember: (id: string, member: Partial<Member>) => void;
  deleteMember: (id: string) => void;
  addSubscription: (subscription: Omit<Subscription, 'id'>) => void;
  updateSubscription: (id: string, subscription: Partial<Subscription>) => void;
  addUser: (user: Omit<User, 'id'>) => void;
  deleteUser: (id: string) => void;
  showToast: (message: string, type?: 'success' | 'error' | 'info') => void;
  toast: { message: string; type: 'success' | 'error' | 'info' } | null;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export function DataProvider({ children }: { children: ReactNode }) {
  const [members, setMembers] = useState<Member[]>([
    {
      id: '1',
      name: 'Marie Dubois',
      email: 'marie.dubois@email.com',
      phone: '0123456789',
      address: '123 Rue de la Paix, Paris',
      subscriptionType: 'Mensuel Premium',
      subscriptionStatus: 'active',
      expirationDate: '2024-03-15',
      joinDate: '2024-01-15'
    },
    {
      id: '2',
      name: 'Jean Martin',
      email: 'jean.martin@email.com',
      phone: '0987654321',
      address: '456 Avenue des Sports, Lyon',
      subscriptionType: 'Annuel Standard',
      subscriptionStatus: 'active',
      expirationDate: '2025-02-01',
      joinDate: '2024-02-01'
    },
    {
      id: '3',
      name: 'Sophie Leroy',
      email: 'sophie.leroy@email.com',
      phone: '0147258369',
      address: '789 Boulevard Fitness, Marseille',
      subscriptionType: 'Mensuel Standard',
      subscriptionStatus: 'expired',
      expirationDate: '2024-01-28',
      joinDate: '2023-12-28'
    }
  ]);

  const [subscriptions, setSubscriptions] = useState<Subscription[]>([
    {
      id: '1',
      memberId: '1',
      memberName: 'Marie Dubois',
      type: 'Mensuel Premium',
      amount: 59.99,
      startDate: '2024-02-15',
      endDate: '2024-03-15',
      paymentStatus: 'paid'
    },
    {
      id: '2',
      memberId: '2',
      memberName: 'Jean Martin',
      type: 'Annuel Standard',
      amount: 299.99,
      startDate: '2024-02-01',
      endDate: '2025-02-01',
      paymentStatus: 'paid'
    },
    {
      id: '3',
      memberId: '3',
      memberName: 'Sophie Leroy',
      type: 'Mensuel Standard',
      amount: 39.99,
      startDate: '2024-01-28',
      endDate: '2024-02-28',
      paymentStatus: 'overdue'
    }
  ]);

  const [users, setUsers] = useState<User[]>([
    { id: '1', username: 'admin', role: 'admin' },
    { id: '2', username: 'employe1', role: 'employee' }
  ]);

  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' | 'info' } | null>(null);

  const showToast = (message: string, type: 'success' | 'error' | 'info' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const addMember = (member: Omit<Member, 'id'>) => {
    const newMember = { ...member, id: Date.now().toString() };
    setMembers(prev => [newMember, ...prev]);
    showToast('Membre ajouté avec succès !');
  };

  const updateMember = (id: string, updates: Partial<Member>) => {
    setMembers(prev => prev.map(member => 
      member.id === id ? { ...member, ...updates } : member
    ));
    showToast('Membre mis à jour avec succès !');
  };

  const deleteMember = (id: string) => {
    setMembers(prev => prev.filter(member => member.id !== id));
    setSubscriptions(prev => prev.filter(sub => sub.memberId !== id));
    showToast('Membre supprimé avec succès !');
  };

  const addSubscription = (subscription: Omit<Subscription, 'id'>) => {
    const newSubscription = { ...subscription, id: Date.now().toString() };
    setSubscriptions(prev => [newSubscription, ...prev]);
    showToast('Abonnement ajouté avec succès !');
  };

  const updateSubscription = (id: string, updates: Partial<Subscription>) => {
    setSubscriptions(prev => prev.map(sub => 
      sub.id === id ? { ...sub, ...updates } : sub
    ));
    showToast('Abonnement mis à jour avec succès !');
  };

  const addUser = (user: Omit<User, 'id'>) => {
    const newUser = { ...user, id: Date.now().toString() };
    setUsers(prev => [...prev, newUser]);
    showToast('Utilisateur ajouté avec succès !');
  };

  const deleteUser = (id: string) => {
    setUsers(prev => prev.filter(user => user.id !== id));
    showToast('Utilisateur supprimé avec succès !');
  };

  return (
    <DataContext.Provider value={{
      members,
      subscriptions,
      users,
      addMember,
      updateMember,
      deleteMember,
      addSubscription,
      updateSubscription,
      addUser,
      deleteUser,
      showToast,
      toast
    }}>
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
}