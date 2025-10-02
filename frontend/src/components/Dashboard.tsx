import React from 'react';
import { Users, CreditCard, TrendingUp, Activity, Calendar } from 'lucide-react';
import { useData } from '../contexts/DataContext';

export default function Dashboard() {
  const { members, subscriptions } = useData();

  const stats = {
    totalMembers: members.length,
    activeMembers: members.filter(m => m.subscriptionStatus === 'active').length,
    monthlyRevenue: subscriptions
      .filter(s => s.paymentStatus === 'paid')
      .reduce((sum, s) => sum + s.amount, 0),
    todayCheckIns: 42, // Valeur simulée
  };

  const recentActivities = [
    { id: 1, member: 'Marie Dubois', action: 'Check-in', time: '09:30' },
    { id: 2, member: 'Jean Martin', action: 'Inscription', time: '08:45' },
    { id: 3, member: 'Sophie Leroy', action: 'Check-in', time: '07:15' },
    { id: 4, member: 'Pierre Durand', action: 'Renouvellement', time: '06:30' },
    { id: 5, member: 'Lucie Bernard', action: 'Check-in', time: '06:00' },
  ];

  // Données simulées pour les graphiques
  const attendanceData = Array.from({ length: 30 }, (_, i) => ({
    day: i + 1,
    checkins: Math.floor(Math.random() * 50) + 20
  }));

  const subscriptionTypes = [
    { type: 'Mensuel Standard', count: 45, color: '#3B82F6' },
    { type: 'Mensuel Premium', count: 32, color: '#10B981' },
    { type: 'Annuel Standard', count: 28, color: '#F59E0B' },
    { type: 'Annuel Premium', count: 15, color: '#EF4444' },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white">
        <h1 className="text-3xl font-bold mb-2">Tableau de Bord</h1>
        <p className="text-blue-100">Bienvenue dans votre centre de gestion FitGym Pro</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">Membres Actifs</p>
              <p className="text-3xl font-bold text-green-600">{stats.activeMembers}</p>
              <p className="text-xs text-gray-400 mt-1">Sur {stats.totalMembers} membres</p>
            </div>
            <div className="h-12 w-12 bg-green-100 rounded-lg flex items-center justify-center">
              <Users className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">Revenus du Mois</p>
              <p className="text-3xl font-bold text-blue-600">{stats.monthlyRevenue.toFixed(2)}€</p>
              <p className="text-xs text-green-500 mt-1">+12% vs mois dernier</p>
            </div>
            <div className="h-12 w-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <CreditCard className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">Check-ins Aujourd'hui</p>
              <p className="text-3xl font-bold text-purple-600">{stats.todayCheckIns}</p>
              <p className="text-xs text-purple-500 mt-1">Heure de pointe: 18h-20h</p>
            </div>
            <div className="h-12 w-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <Activity className="h-6 w-6 text-purple-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">Taux de Croissance</p>
              <p className="text-3xl font-bold text-orange-600">8.5%</p>
              <p className="text-xs text-green-500 mt-1">Nouveaux membres</p>
            </div>
            <div className="h-12 w-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <TrendingUp className="h-6 w-6 text-orange-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Attendance Chart */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Fréquentation des 30 derniers jours
          </h3>
          <div className="h-64 flex items-end space-x-1">
            {attendanceData.map((data) => (
              <div
                key={data.day}
                className="flex-1 bg-blue-500 rounded-t hover:bg-blue-600 transition-colors"
                style={{ height: `${(data.checkins / 70) * 100}%` }}
                title={`Jour ${data.day}: ${data.checkins} check-ins`}
              ></div>
            ))}
          </div>
          <div className="flex justify-between text-xs text-gray-500 mt-2">
            <span>Il y a 30 jours</span>
            <span>Aujourd'hui</span>
          </div>
        </div>

        {/* Subscription Distribution */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Répartition des Abonnements
          </h3>
          <div className="space-y-4">
            {subscriptionTypes.map((sub) => (
              <div key={sub.type} className="flex items-center space-x-4">
                <div
                  className="w-4 h-4 rounded-full"
                  style={{ backgroundColor: sub.color }}
                ></div>
                <div className="flex-1">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-sm font-medium text-gray-700">{sub.type}</span>
                    <span className="text-sm text-gray-500">{sub.count} membres</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="h-2 rounded-full transition-all"
                      style={{
                        width: `${(sub.count / 120) * 100}%`,
                        backgroundColor: sub.color
                      }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Activities */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Dernières Activités</h3>
        <div className="space-y-4">
          {recentActivities.map((activity) => (
            <div key={activity.id} className="flex items-center space-x-4 p-3 rounded-lg hover:bg-gray-50 transition-colors">
              <div className="h-10 w-10 bg-blue-100 rounded-full flex items-center justify-center">
                <Calendar className="h-5 w-5 text-blue-600" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-gray-900">{activity.member}</p>
                <p className="text-sm text-gray-500">{activity.action}</p>
              </div>
              <span className="text-sm text-gray-400">{activity.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}