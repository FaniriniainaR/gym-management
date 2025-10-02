import React, { useState } from 'react';
import { Calendar, Download, TrendingUp, Users, DollarSign } from 'lucide-react';
import { useData } from '../contexts/DataContext';

export default function ReportsPage() {
  const { members, subscriptions } = useData();
  const [selectedPeriod, setSelectedPeriod] = useState('this-month');
  const [activeTab, setActiveTab] = useState('attendance');

  // Données simulées pour les rapports
  const attendanceData = Array.from({ length: 30 }, (_, i) => ({
    date: new Date(Date.now() - (29 - i) * 24 * 60 * 60 * 1000).toLocaleDateString('fr-FR'),
    checkins: Math.floor(Math.random() * 80) + 20,
    peakHour: `${Math.floor(Math.random() * 4) + 17}h-${Math.floor(Math.random() * 4) + 18}h`
  }));

  const revenueData = Array.from({ length: 12 }, (_, i) => ({
    month: new Date(2024, i, 1).toLocaleDateString('fr-FR', { month: 'long' }),
    revenue: Math.floor(Math.random() * 5000) + 2000,
    subscriptions: Math.floor(Math.random() * 30) + 15
  }));

  const overduePayments = subscriptions.filter(s => s.paymentStatus === 'overdue');

  const exportData = (type: string) => {
    // Simulation d'export
    alert(`Export ${type} en cours...`);
  };

  const tabs = [
    { id: 'attendance', label: 'Fréquentation', icon: Users },
    { id: 'revenue', label: 'Revenus', icon: DollarSign },
    { id: 'payments', label: 'Paiements', icon: TrendingUp }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
        <h1 className="text-2xl font-bold text-gray-900">Rapports et Statistiques</h1>
        <div className="flex items-center space-x-4">
          <select
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="this-week">Cette semaine</option>
            <option value="this-month">Ce mois-ci</option>
            <option value="this-year">Cette année</option>
            <option value="custom">Personnalisé</option>
          </select>
          <button
            onClick={() => exportData('all')}
            className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors"
          >
            <Download className="h-4 w-4" />
            <span>Exporter</span>
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex space-x-1 mb-6">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                  activeTab === tab.id
                    ? 'bg-blue-100 text-blue-600'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Attendance Tab */}
        {activeTab === 'attendance' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-blue-50 p-4 rounded-xl">
                <h3 className="text-lg font-semibold text-blue-900 mb-2">Check-ins Moyens</h3>
                <p className="text-3xl font-bold text-blue-600">
                  {Math.floor(attendanceData.reduce((sum, d) => sum + d.checkins, 0) / attendanceData.length)}
                </p>
                <p className="text-sm text-blue-600">par jour</p>
              </div>
              <div className="bg-green-50 p-4 rounded-xl">
                <h3 className="text-lg font-semibold text-green-900 mb-2">Jour de Pointe</h3>
                <p className="text-xl font-bold text-green-600">Mercredi</p>
                <p className="text-sm text-green-600">85 check-ins</p>
              </div>
              <div className="bg-purple-50 p-4 rounded-xl">
                <h3 className="text-lg font-semibold text-purple-900 mb-2">Heure de Pointe</h3>
                <p className="text-xl font-bold text-purple-600">18h-19h</p>
                <p className="text-sm text-purple-600">35% du trafic</p>
              </div>
            </div>

            <div className="bg-gray-50 p-6 rounded-xl">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Fréquentation des 30 derniers jours
              </h3>
              <div className="h-64 flex items-end space-x-1">
                {attendanceData.map((data, index) => (
                  <div
                    key={index}
                    className="flex-1 bg-blue-500 rounded-t hover:bg-blue-600 transition-colors"
                    style={{ height: `${(data.checkins / 100) * 100}%` }}
                    title={`${data.date}: ${data.checkins} check-ins`}
                  ></div>
                ))}
              </div>
              <div className="flex justify-between text-xs text-gray-500 mt-2">
                <span>Il y a 30 jours</span>
                <span>Aujourd'hui</span>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
              <div className="p-4 bg-gray-50 border-b border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900">Heures et Jours de Pointe</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="text-left p-4 font-semibold text-gray-900">Date</th>
                      <th className="text-left p-4 font-semibold text-gray-900">Check-ins</th>
                      <th className="text-left p-4 font-semibold text-gray-900">Heure de Pointe</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {attendanceData.slice(0, 10).map((data, index) => (
                      <tr key={index} className="hover:bg-gray-50">
                        <td className="p-4">{data.date}</td>
                        <td className="p-4 font-semibold">{data.checkins}</td>
                        <td className="p-4">{data.peakHour}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Revenue Tab */}
        {activeTab === 'revenue' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-green-50 p-4 rounded-xl">
                <h3 className="text-lg font-semibold text-green-900 mb-2">Revenus Totaux</h3>
                <p className="text-3xl font-bold text-green-600">
                  {subscriptions
                    .filter(s => s.paymentStatus === 'paid')
                    .reduce((sum, s) => sum + s.amount, 0)
                    .toFixed(2)}€
                </p>
                <p className="text-sm text-green-600">ce mois-ci</p>
              </div>
              <div className="bg-blue-50 p-4 rounded-xl">
                <h3 className="text-lg font-semibold text-blue-900 mb-2">Revenus Moyens</h3>
                <p className="text-3xl font-bold text-blue-600">
                  {(revenueData.reduce((sum, d) => sum + d.revenue, 0) / 12).toFixed(0)}€
                </p>
                <p className="text-sm text-blue-600">par mois</p>
              </div>
              <div className="bg-orange-50 p-4 rounded-xl">
                <h3 className="text-lg font-semibold text-orange-900 mb-2">Croissance</h3>
                <p className="text-3xl font-bold text-orange-600">+15%</p>
                <p className="text-sm text-orange-600">vs mois dernier</p>
              </div>
            </div>

            <div className="bg-gray-50 p-6 rounded-xl">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Revenus par Mois
              </h3>
              <div className="h-64 flex items-end space-x-2">
                {revenueData.map((data, index) => (
                  <div key={index} className="flex-1 flex flex-col items-center">
                    <div
                      className="w-full bg-green-500 rounded-t hover:bg-green-600 transition-colors"
                      style={{ height: `${(data.revenue / 7000) * 100}%` }}
                      title={`${data.month}: ${data.revenue}€`}
                    ></div>
                    <span className="text-xs text-gray-600 mt-2 transform rotate-45 origin-left">
                      {data.month.substring(0, 3)}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
              <div className="p-4 bg-gray-50 border-b border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900">Revenus par Type d'Abonnement</h3>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  {['Mensuel Standard', 'Mensuel Premium', 'Annuel Standard', 'Annuel Premium'].map((type, index) => {
                    const typeRevenue = subscriptions
                      .filter(s => s.type === type && s.paymentStatus === 'paid')
                      .reduce((sum, s) => sum + s.amount, 0);
                    const colors = ['bg-blue-500', 'bg-green-500', 'bg-yellow-500', 'bg-red-500'];
                    
                    return (
                      <div key={type} className="flex items-center space-x-4">
                        <div className={`w-4 h-4 ${colors[index]} rounded`}></div>
                        <div className="flex-1">
                          <div className="flex justify-between items-center mb-1">
                            <span className="font-medium">{type}</span>
                            <span className="text-sm text-gray-600">{typeRevenue.toFixed(2)}€</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div
                              className={`h-2 ${colors[index]} rounded-full transition-all`}
                              style={{ width: `${(typeRevenue / 1000) * 100}%` }}
                            ></div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Payments Tab */}
        {activeTab === 'payments' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-red-50 p-4 rounded-xl">
                <h3 className="text-lg font-semibold text-red-900 mb-2">Paiements en Retard</h3>
                <p className="text-3xl font-bold text-red-600">{overduePayments.length}</p>
                <p className="text-sm text-red-600">à relancer</p>
              </div>
              <div className="bg-yellow-50 p-4 rounded-xl">
                <h3 className="text-lg font-semibold text-yellow-900 mb-2">Montant en Attente</h3>
                <p className="text-3xl font-bold text-yellow-600">
                  {overduePayments.reduce((sum, p) => sum + p.amount, 0).toFixed(2)}€
                </p>
                <p className="text-sm text-yellow-600">à percevoir</p>
              </div>
              <div className="bg-green-50 p-4 rounded-xl">
                <h3 className="text-lg font-semibold text-green-900 mb-2">Taux de Paiement</h3>
                <p className="text-3xl font-bold text-green-600">
                  {((subscriptions.filter(s => s.paymentStatus === 'paid').length / subscriptions.length) * 100).toFixed(0)}%
                </p>
                <p className="text-sm text-green-600">de réussite</p>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
              <div className="p-4 bg-gray-50 border-b border-gray-200 flex justify-between items-center">
                <h3 className="text-lg font-semibold text-gray-900">Paiements en Retard</h3>
                <button
                  onClick={() => exportData('overdue-payments')}
                  className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded text-sm flex items-center space-x-1 transition-colors"
                >
                  <Download className="h-3 w-3" />
                  <span>Exporter CSV</span>
                </button>
              </div>
              {overduePayments.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="text-left p-4 font-semibold text-gray-900">Membre</th>
                        <th className="text-left p-4 font-semibold text-gray-900">Type</th>
                        <th className="text-left p-4 font-semibold text-gray-900">Montant</th>
                        <th className="text-left p-4 font-semibold text-gray-900">Date d'échéance</th>
                        <th className="text-left p-4 font-semibold text-gray-900">Retard</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {overduePayments.map((payment) => (
                        <tr key={payment.id} className="hover:bg-gray-50">
                          <td className="p-4 font-medium">{payment.memberName}</td>
                          <td className="p-4">{payment.type}</td>
                          <td className="p-4 font-semibold text-red-600">{payment.amount.toFixed(2)}€</td>
                          <td className="p-4">{new Date(payment.endDate).toLocaleDateString('fr-FR')}</td>
                          <td className="p-4 text-red-600">
                            {Math.floor((Date.now() - new Date(payment.endDate).getTime()) / (1000 * 60 * 60 * 24))} jours
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="p-8 text-center">
                  <p className="text-gray-500">Aucun paiement en retard</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}