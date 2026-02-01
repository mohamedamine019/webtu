import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import DashboardLayout from '../components/layout/DashboardLayout';

const Dashboard = () => {
  const { user } = useAuth();

  return (
    <DashboardLayout>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-6"
      >
        {/* Welcome Section */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-2">
            Bienvenue, {user?.name}! 👋
          </h1>
          <p className="text-gray-600 dark:text-gray-300">
            Voici votre tableau de bord académique
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-linear-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white shadow-lg">
            <div className="text-sm opacity-90 mb-2">Moyenne générale</div>
            <div className="text-4xl font-bold">{user?.gpa}</div>
            <div className="text-sm opacity-75 mt-1">/20</div>
          </div>

          <div className="bg-linear-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white shadow-lg">
            <div className="text-sm opacity-90 mb-2">Cours inscrits</div>
            <div className="text-4xl font-bold">{user?.enrolledCourses}</div>
            <div className="text-sm opacity-75 mt-1">modules</div>
          </div>

          <div className="bg-linear-to-br from-green-500 to-green-600 rounded-xl p-6 text-white shadow-lg">
            <div className="text-sm opacity-90 mb-2">Messages</div>
            <div className="text-4xl font-bold">{user?.unreadMessages}</div>
            <div className="text-sm opacity-75 mt-1">non lus</div>
          </div>

          <div className="bg-linear-to-br from-orange-500 to-orange-600 rounded-xl p-6 text-white shadow-lg">
            <div className="text-sm opacity-90 mb-2">Examens</div>
            <div className="text-4xl font-bold">3</div>
            <div className="text-sm opacity-75 mt-1">à venir</div>
          </div>
        </div>

        {/* Info Section */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
          <h2 className="text-xl font-semibold text-gray-800 dark:text-white mb-4">
            📊 Informations académiques
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Matricule</p>
              <p className="text-lg font-medium text-gray-800 dark:text-white">{user?.matricule}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Faculté</p>
              <p className="text-lg font-medium text-gray-800 dark:text-white">{user?.faculty}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Niveau</p>
              <p className="text-lg font-medium text-gray-800 dark:text-white">{user?.level}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Email</p>
              <p className="text-lg font-medium text-gray-800 dark:text-white">{user?.email}</p>
            </div>
          </div>
        </div>

        {/* Success Message */}
        <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl p-6">
          <p className="text-green-800 dark:text-green-300 font-medium mb-2">
            ✅ Dashboard Layout Terminé!
          </p>
          <p className="text-green-700 dark:text-green-400 text-sm">
            Header + Sidebar + Layout fonctionnels. Prochaine étape: Créer les pages individuelles (Annonces, Messages, etc.)
          </p>
        </div>
      </motion.div>
    </DashboardLayout>
  );
};

export default Dashboard;