import { useState } from 'react';
import { motion } from 'framer-motion';
import Header from './header';
import Sidebar from './sidebar';

const DashboardLayout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <Header 
        sidebarOpen={sidebarOpen} 
        setSidebarOpen={setSidebarOpen}
      />

      {/* Sidebar */}
      <Sidebar 
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
        collapsed={collapsed}
        setCollapsed={setCollapsed}
      />

      {/* Main Content */}
      <motion.main
        initial={false}
        animate={{
          marginLeft: collapsed ? 80 : 280
        }}
        className="pt-16 transition-all duration-300 lg:ml-70"
      >
        <div className="p-4 md:p-6 lg:p-8">
          {children}
        </div>
      </motion.main>
    </div>
  );
};

export default DashboardLayout;