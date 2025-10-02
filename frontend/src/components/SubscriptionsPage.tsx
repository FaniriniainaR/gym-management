import React, { useState } from 'react';
import { Plus, Search, Filter, CreditCard, AlertCircle, Send } from 'lucide-react';
import { useData, Subscription } from '../contexts/DataContext';
import Modal from './Modal';

export default function SubscriptionsPage() {
  const { members, subscriptions, updateSubscription, addSubscription } = useData();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'paid' | 'unpaid' | 'overdue'>('all');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [formData, setFormData] = useState({
    memberId: '',
    memberName: '',
    type: 'Mensuel Standard',
    amount: 39.99,
    startDate: new Date().toISOString().split('T')[0],
    endDate: '',
    paymentStatus: 'unpaid' as Subscription['paymentStatus']
  });

  const subscriptionTypes = [
    { name: 'Mensuel Standard', price: 39.99, duration: 1 },
    { name: 'Mensuel Premium', price: 59.99, duration: 1 },
    { name: 'Annuel Standard', price: 299.99, duration: 12 },
    { name: 'Annuel Premium', price: 449.99, duration: 12 }
  ];

  const filteredSubscriptions = subscriptions.filter(subscription => {
    const matchesSearch = subscription.memberName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         subscription.type.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || subscription.paymentStatus === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleTypeChange = (type: string) => {
    const subscriptionType = subscriptionTypes.find(st => st.name === type);
    if (subscriptionType) {
      const startDate = new Date(formData.startDate);
      const endDate = new Date(startDate);
      endDate.setMonth(startDate.getMonth() + subscriptionType.duration);
      
      setFormData({
        ...formData,
        type,
        amount: subscriptionType.price,
        endDate: endDate.toISOString().split('T')[0]
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const member = members.find(m => m.id === formData.memberId);
    if (member) {
      addSubscription({
        ...formData,
        memberName: member.name
      });
      setIsModalOpen(false);
      setFormData({
        memberId: '',
        memberName: '',
        type: 'Mensuel Standard',
        amount: 39.99,
        startDate: new Date().toISOString().split('T')[0],
        endDate: '',
        paymentStatus: 'unpaid'
      });
    }
  };

  const markAsPaid = (id: string) => {
    updateSubscription(id, { paymentStatus: 'paid' });
  };

  const sendReminder = (subscription: Subscription) => {
    // Simulation d'envoi de rappel
    alert(`Rappel de paiement envoyé à ${subscription.memberName}`);
  };

  const getStatusColor = (status: Subscription['paymentStatus']) => {
    switch (status) {
      case 'paid': return 'bg-green-100 text-green-800';
      case 'unpaid': return 'bg-yellow-100 text-yellow-800';
      case 'overdue': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: Subscription['paymentStatus']) => {
    switch (status) {
      case 'paid': return 'Payé';
      case 'unpaid': return 'Non payé';
      case 'overdue': return 'En retard';
      default: return 'Inconnu';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
        <h1 className="text-2xl font-bold text-gray-900">Abonnements et Paiements</h1>
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg flex items-center space-x-2 transition-colors transform hover:scale-105"
        >
          <Plus className="h-5 w-5" />
          <span>Ajouter un abonnement</span>
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">Revenus Totaux</p>
              <p className="text-2xl font-bold text-green-600">
                {subscriptions
                  .filter(s => s.paymentStatus === 'paid')
                  .reduce((sum, s) => sum + s.amount, 0)
                  .toFixed(2)}€
              </p>
            </div>
            <CreditCard className="h-8 w-8 text-green-600" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">En Attente</p>
              <p className="text-2xl font-bold text-yellow-600">
                {subscriptions.filter(s => s.paymentStatus === 'unpaid').length}
              </p>
            </div>
            <AlertCircle className="h-8 w-8 text-yellow-600" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">En Retard</p>
              <p className="text-2xl font-bold text-red-600">
                {subscriptions.filter(s => s.paymentStatus === 'overdue').length}
              </p>
            </div>
            <AlertCircle className="h-8 w-8 text-red-600" />
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Rechercher un abonnement..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Filter className="h-5 w-5 text-gray-400" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as any)}
              className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">Tous les statuts</option>
              <option value="paid">Payés</option>
              <option value="unpaid">Non payés</option>
              <option value="overdue">En retard</option>
            </select>
          </div>
        </div>
      </div>

      {/* Subscriptions Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="text-left p-4 font-semibold text-gray-900">Membre</th>
                <th className="text-left p-4 font-semibold text-gray-900">Type d'abonnement</th>
                <th className="text-left p-4 font-semibold text-gray-900">Montant</th>
                <th className="text-left p-4 font-semibold text-gray-900">Date de début</th>
                <th className="text-left p-4 font-semibold text-gray-900">Date de fin</th>
                <th className="text-left p-4 font-semibold text-gray-900">Statut du paiement</th>
                <th className="text-left p-4 font-semibold text-gray-900">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredSubscriptions.map((subscription) => (
                <tr key={subscription.id} className="hover:bg-gray-50 transition-colors">
                  <td className="p-4">
                    <div className="font-medium text-gray-900">{subscription.memberName}</div>
                  </td>
                  <td className="p-4 text-gray-900">{subscription.type}</td>
                  <td className="p-4 text-gray-900 font-semibold">{subscription.amount.toFixed(2)}€</td>
                  <td className="p-4 text-gray-900">
                    {new Date(subscription.startDate).toLocaleDateString('fr-FR')}
                  </td>
                  <td className="p-4 text-gray-900">
                    {new Date(subscription.endDate).toLocaleDateString('fr-FR')}
                  </td>
                  <td className="p-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(subscription.paymentStatus)}`}>
                      {getStatusText(subscription.paymentStatus)}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center space-x-2">
                      {subscription.paymentStatus !== 'paid' && (
                        <button
                          onClick={() => markAsPaid(subscription.id)}
                          className="px-3 py-1 bg-green-600 hover:bg-green-700 text-white text-xs rounded-lg transition-colors"
                        >
                          Marquer comme payé
                        </button>
                      )}
                      {subscription.paymentStatus === 'overdue' && (
                        <button
                          onClick={() => sendReminder(subscription)}
                          className="px-3 py-1 bg-orange-600 hover:bg-orange-700 text-white text-xs rounded-lg transition-colors flex items-center space-x-1"
                        >
                          <Send className="h-3 w-3" />
                          <span>Rappel</span>
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredSubscriptions.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500">Aucun abonnement trouvé</p>
            </div>
          )}
        </div>
      </div>

      {/* Add Subscription Modal */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Ajouter un abonnement">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Membre *
            </label>
            <select
              required
              value={formData.memberId}
              onChange={(e) => setFormData({...formData, memberId: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">Sélectionner un membre</option>
              {members.map((member) => (
                <option key={member.id} value={member.id}>
                  {member.name} ({member.email})
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Type d'abonnement *
              </label>
              <select
                required
                value={formData.type}
                onChange={(e) => handleTypeChange(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {subscriptionTypes.map((type) => (
                  <option key={type.name} value={type.name}>
                    {type.name} - {type.price}€
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Montant *
              </label>
              <input
                type="number"
                required
                step="0.01"
                value={formData.amount}
                onChange={(e) => setFormData({...formData, amount: parseFloat(e.target.value)})}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Date de début *
              </label>
              <input
                type="date"
                required
                value={formData.startDate}
                onChange={(e) => setFormData({...formData, startDate: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Date de fin *
              </label>
              <input
                type="date"
                required
                value={formData.endDate}
                onChange={(e) => setFormData({...formData, endDate: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Statut du paiement
            </label>
            <select
              value={formData.paymentStatus}
              onChange={(e) => setFormData({...formData, paymentStatus: e.target.value as Subscription['paymentStatus']})}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="unpaid">Non payé</option>
              <option value="paid">Payé</option>
              <option value="overdue">En retard</option>
            </select>
          </div>

          <div className="flex justify-end space-x-4 pt-4">
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="px-4 py-2 text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
            >
              Annuler
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
            >
              Sauvegarder
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}