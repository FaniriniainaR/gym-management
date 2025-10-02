import React, { useState } from 'react';
import { Plus, Edit, Trash2, Save, Users, Settings as SettingsIcon, Bell } from 'lucide-react';
import { useData, User } from '../contexts/DataContext';
import Modal from './Modal';

export default function SettingsPage() {
  const { users, addUser, deleteUser } = useData();
  const [activeTab, setActiveTab] = useState('users');
  const [isUserModalOpen, setIsUserModalOpen] = useState(false);
  const [isSubTypeModalOpen, setIsSubTypeModalOpen] = useState(false);
  
  const [userForm, setUserForm] = useState({
    username: '',
    password: '',
    role: 'employee' as User['role']
  });

  const [subscriptionTypes, setSubscriptionTypes] = useState([
    { id: '1', name: 'Mensuel Standard', price: 39.99, duration: 1, description: 'Accès à tous les équipements de base' },
    { id: '2', name: 'Mensuel Premium', price: 59.99, duration: 1, description: 'Accès complet + cours collectifs' },
    { id: '3', name: 'Annuel Standard', price: 299.99, duration: 12, description: 'Économisez 25% sur l\'abonnement mensuel' },
    { id: '4', name: 'Annuel Premium', price: 449.99, duration: 12, description: 'Accès VIP + coach personnel' }
  ]);

  const [subTypeForm, setSubTypeForm] = useState({
    name: '',
    price: 0,
    duration: 1,
    description: ''
  });

  const [notifications, setNotifications] = useState({
    emailReminders: true,
    smsReminders: false,
    reminderDays: 3,
    emailTemplate: 'Bonjour {nom}, votre abonnement expire le {date}. Merci de procéder au renouvellement.',
    smsTemplate: 'Bonjour {nom}, votre abonnement expire bientôt. Renouvelez dès maintenant!'
  });

  const tabs = [
    { id: 'users', label: 'Utilisateurs', icon: Users },
    { id: 'subscriptions', label: 'Types d\'Abonnements', icon: SettingsIcon },
    { id: 'notifications', label: 'Notifications', icon: Bell }
  ];

  const handleUserSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addUser(userForm);
    setUserForm({ username: '', password: '', role: 'employee' });
    setIsUserModalOpen(false);
  };

  const handleSubTypeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newSubType = {
      id: Date.now().toString(),
      ...subTypeForm
    };
    setSubscriptionTypes([...subscriptionTypes, newSubType]);
    setSubTypeForm({ name: '', price: 0, duration: 1, description: '' });
    setIsSubTypeModalOpen(false);
  };

  const deleteSubType = (id: string) => {
    setSubscriptionTypes(subscriptionTypes.filter(st => st.id !== id));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
        <h1 className="text-2xl font-bold text-gray-900">Paramètres de l'Application</h1>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="flex border-b border-gray-200">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-6 py-4 font-medium transition-colors ${
                  activeTab === tab.id
                    ? 'border-b-2 border-blue-600 text-blue-600'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Icon className="h-5 w-5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        <div className="p-6">
          {/* Users Tab */}
          {activeTab === 'users' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-lg font-semibold text-gray-900">Gestion des Utilisateurs</h2>
                <button
                  onClick={() => setIsUserModalOpen(true)}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors"
                >
                  <Plus className="h-4 w-4" />
                  <span>Ajouter un utilisateur</span>
                </button>
              </div>

              <div className="bg-gray-50 rounded-xl overflow-hidden">
                <table className="w-full">
                  <thead className="bg-gray-100">
                    <tr>
                      <th className="text-left p-4 font-semibold text-gray-900">Nom d'utilisateur</th>
                      <th className="text-left p-4 font-semibold text-gray-900">Rôle</th>
                      <th className="text-left p-4 font-semibold text-gray-900">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {users.map((user) => (
                      <tr key={user.id} className="hover:bg-white transition-colors">
                        <td className="p-4 font-medium">{user.username}</td>
                        <td className="p-4">
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                            user.role === 'admin' 
                              ? 'bg-purple-100 text-purple-800'
                              : 'bg-blue-100 text-blue-800'
                          }`}>
                            {user.role === 'admin' ? 'Administrateur' : 'Employé'}
                          </span>
                        </td>
                        <td className="p-4">
                          <div className="flex items-center space-x-2">
                            <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                              <Edit className="h-4 w-4" />
                            </button>
                            {user.role !== 'admin' && (
                              <button
                                onClick={() => deleteUser(user.id)}
                                className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Subscriptions Tab */}
          {activeTab === 'subscriptions' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-lg font-semibold text-gray-900">Gestion des Types d'Abonnements</h2>
                <button
                  onClick={() => setIsSubTypeModalOpen(true)}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors"
                >
                  <Plus className="h-4 w-4" />
                  <span>Ajouter un type d'abonnement</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {subscriptionTypes.map((subType) => (
                  <div key={subType.id} className="bg-gray-50 rounded-xl p-6 hover:bg-gray-100 transition-colors">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="font-semibold text-gray-900">{subType.name}</h3>
                        <p className="text-2xl font-bold text-blue-600">{subType.price.toFixed(2)}€</p>
                        <p className="text-sm text-gray-600">
                          {subType.duration === 1 ? 'Mensuel' : `${subType.duration} mois`}
                        </p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                          <Edit className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => deleteSubType(subType.id)}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                    <p className="text-gray-700 text-sm">{subType.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Notifications Tab */}
          {activeTab === 'notifications' && (
            <div className="space-y-6">
              <h2 className="text-lg font-semibold text-gray-900">Paramètres de Notification</h2>
              
              <div className="bg-gray-50 rounded-xl p-6 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h3 className="font-medium text-gray-900">Rappels de Paiement</h3>
                    <div className="space-y-3">
                      <label className="flex items-center space-x-3">
                        <input
                          type="checkbox"
                          checked={notifications.emailReminders}
                          onChange={(e) => setNotifications({
                            ...notifications,
                            emailReminders: e.target.checked
                          })}
                          className="w-4 h-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                        />
                        <span className="text-sm text-gray-700">Rappels par e-mail</span>
                      </label>
                      <label className="flex items-center space-x-3">
                        <input
                          type="checkbox"
                          checked={notifications.smsReminders}
                          onChange={(e) => setNotifications({
                            ...notifications,
                            smsReminders: e.target.checked
                          })}
                          className="w-4 h-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                        />
                        <span className="text-sm text-gray-700">Rappels par SMS</span>
                      </label>
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Envoyer le rappel (jours avant expiration)
                    </label>
                    <input
                      type="number"
                      min="1"
                      max="30"
                      value={notifications.reminderDays}
                      onChange={(e) => setNotifications({
                        ...notifications,
                        reminderDays: parseInt(e.target.value)
                      })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Modèle d'e-mail
                    </label>
                    <textarea
                      value={notifications.emailTemplate}
                      onChange={(e) => setNotifications({
                        ...notifications,
                        emailTemplate: e.target.value
                      })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      rows={3}
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      Variables disponibles : {'{nom}'}, {'{date}'}, {'{type}'}
                    </p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Modèle de SMS
                    </label>
                    <textarea
                      value={notifications.smsTemplate}
                      onChange={(e) => setNotifications({
                        ...notifications,
                        smsTemplate: e.target.value
                      })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      rows={2}
                    />
                  </div>
                </div>

                <div className="flex justify-end">
                  <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg flex items-center space-x-2 transition-colors">
                    <Save className="h-4 w-4" />
                    <span>Sauvegarder les paramètres</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* User Modal */}
      <Modal isOpen={isUserModalOpen} onClose={() => setIsUserModalOpen(false)} title="Ajouter un utilisateur">
        <form onSubmit={handleUserSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Nom d'utilisateur *
            </label>
            <input
              type="text"
              required
              value={userForm.username}
              onChange={(e) => setUserForm({...userForm, username: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Mot de passe *
            </label>
            <input
              type="password"
              required
              value={userForm.password}
              onChange={(e) => setUserForm({...userForm, password: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Rôle *
            </label>
            <select
              required
              value={userForm.role}
              onChange={(e) => setUserForm({...userForm, role: e.target.value as User['role']})}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="employee">Employé</option>
              <option value="admin">Administrateur</option>
            </select>
          </div>

          <div className="flex justify-end space-x-4 pt-4">
            <button
              type="button"
              onClick={() => setIsUserModalOpen(false)}
              className="px-4 py-2 text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
            >
              Annuler
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
            >
              Ajouter
            </button>
          </div>
        </form>
      </Modal>

      {/* Subscription Type Modal */}
      <Modal isOpen={isSubTypeModalOpen} onClose={() => setIsSubTypeModalOpen(false)} title="Ajouter un type d'abonnement">
        <form onSubmit={handleSubTypeSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Nom du plan *
            </label>
            <input
              type="text"
              required
              value={subTypeForm.name}
              onChange={(e) => setSubTypeForm({...subTypeForm, name: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Prix (€) *
              </label>
              <input
                type="number"
                required
                step="0.01"
                value={subTypeForm.price}
                onChange={(e) => setSubTypeForm({...subTypeForm, price: parseFloat(e.target.value)})}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Durée (mois) *
              </label>
              <input
                type="number"
                required
                min="1"
                value={subTypeForm.duration}
                onChange={(e) => setSubTypeForm({...subTypeForm, duration: parseInt(e.target.value)})}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description
            </label>
            <textarea
              value={subTypeForm.description}
              onChange={(e) => setSubTypeForm({...subTypeForm, description: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              rows={3}
            />
          </div>

          <div className="flex justify-end space-x-4 pt-4">
            <button
              type="button"
              onClick={() => setIsSubTypeModalOpen(false)}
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