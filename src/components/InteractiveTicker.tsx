/**
 * Interactive Ticker Component
 * 
 * Modern ticker component displaying company stats, client logos,
 * and achievements with smooth animations and hover effects.
 * 
 * @author VB Entreprise
 */

import React from 'react';
import { motion } from 'framer-motion';
import { 
  TrendingUp, 
  Users, 
  CheckCircle, 
  Star,
  Zap,
  Globe,
  Code,
  Smartphone
} from 'lucide-react';

interface TickerProps {
  variant?: 'stats' | 'clients' | 'technologies' | 'achievements';
  speed?: 'slow' | 'medium' | 'fast';
  direction?: 'left' | 'right';
}

const InteractiveTicker: React.FC<TickerProps> = ({ 
  variant = 'stats', 
  speed = 'medium',
  direction = 'left'
}) => {
  const getAnimationDuration = () => {
    switch (speed) {
      case 'slow': return 60;
      case 'fast': return 20;
      default: return 40;
    }
  };

  const statsData = [
    { icon: TrendingUp, label: '500+ Projects Completed', color: 'text-blue-500' },
    { icon: Users, label: '200+ Happy Clients', color: 'text-green-500' },
    { icon: CheckCircle, label: '98% Success Rate', color: 'text-purple-500' },
    { icon: Star, label: '4.9/5 Client Rating', color: 'text-yellow-500' },
    { icon: Zap, label: '50% Faster Delivery', color: 'text-red-500' },
    { icon: Globe, label: '15+ Countries Served', color: 'text-indigo-500' },
  ];

  const clientsData = [
    { name: 'TechCorp', logo: '🏢', industry: 'Technology' },
    { name: 'RetailMax', logo: '🛍️', industry: 'E-commerce' },
    { name: 'HealthPlus', logo: '🏥', industry: 'Healthcare' },
    { name: 'EduLearn', logo: '🎓', industry: 'Education' },
    { name: 'FinanceHub', logo: '💰', industry: 'Finance' },
    { name: 'FoodieApp', logo: '🍕', industry: 'Food Tech' },
    { name: 'TravelGo', logo: '✈️', industry: 'Travel' },
    { name: 'FitnessPro', logo: '💪', industry: 'Fitness' },
  ];

  const technologiesData = [
    { name: 'React', icon: Code, color: 'bg-blue-500' },
    { name: 'Next.js', icon: Zap, color: 'bg-black' },
    { name: 'Node.js', icon: Code, color: 'bg-green-500' },
    { name: 'React Native', icon: Smartphone, color: 'bg-cyan-500' },
    { name: 'MongoDB', icon: Code, color: 'bg-green-600' },
    { name: 'AWS', icon: Globe, color: 'bg-orange-500' },
    { name: 'TypeScript', icon: Code, color: 'bg-blue-600' },
    { name: 'Tailwind CSS', icon: Code, color: 'bg-teal-500' },
  ];

  const achievementsData = [
    { text: '⚡ 300% Average ROI for Clients', highlight: 'Performance' },
    { text: '🚀 99.9% Project Success Rate', highlight: 'Reliability' },
    { text: '💡 Innovative Solutions', highlight: 'Innovation' },
    { text: '🎯 24/7 Support Available', highlight: 'Support' },
    { text: '🌍 Global Client Base', highlight: 'Reach' },
    { text: '⚡ Lightning Fast Delivery', highlight: 'Speed' },
  ];

  const renderTickerContent = () => {
    switch (variant) {
      case 'stats':
        return statsData.map((stat, index) => (
          <motion.div
            key={index}
            className="flex items-center space-x-3 bg-white/90 backdrop-blur-sm px-6 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 mx-4 min-w-max"
            whileHover={{ scale: 1.05, y: -2 }}
          >
            <stat.icon className={`w-5 h-5 ${stat.color}`} />
            <span className="font-medium text-gray-800">{stat.label}</span>
          </motion.div>
        ));

      case 'clients':
        return clientsData.map((client, index) => (
          <motion.div
            key={index}
            className="flex items-center space-x-3 bg-white/90 backdrop-blur-sm px-6 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 mx-4 min-w-max"
            whileHover={{ scale: 1.05, y: -2 }}
          >
            <span className="text-2xl">{client.logo}</span>
            <div>
              <div className="font-semibold text-gray-800">{client.name}</div>
              <div className="text-xs text-gray-600">{client.industry}</div>
            </div>
          </motion.div>
        ));

      case 'technologies':
        return technologiesData.map((tech, index) => (
          <motion.div
            key={index}
            className="flex items-center space-x-3 bg-white/90 backdrop-blur-sm px-6 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 mx-4 min-w-max"
            whileHover={{ scale: 1.05, y: -2 }}
          >
            <div className={`p-2 rounded-lg ${tech.color}`}>
              <tech.icon className="w-4 h-4 text-white" />
            </div>
            <span className="font-medium text-gray-800">{tech.name}</span>
          </motion.div>
        ));

      case 'achievements':
        return achievementsData.map((achievement, index) => (
          <motion.div
            key={index}
            className="flex items-center space-x-3 bg-gradient-to-r from-primary-500 to-accent-500 text-white px-6 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 mx-4 min-w-max"
            whileHover={{ scale: 1.05, y: -2 }}
          >
            <span className="font-medium">{achievement.text}</span>
            <span className="bg-white/20 px-2 py-1 rounded-full text-xs">
              {achievement.highlight}
            </span>
          </motion.div>
        ));

      default:
        return null;
    }
  };

  return (
    <div className="relative overflow-hidden py-4">
      <motion.div
        className="flex items-center"
        animate={{
          x: direction === 'left' ? [0, -1000] : [0, 1000],
        }}
        transition={{
          x: {
            repeat: Infinity,
            repeatType: "loop",
            duration: getAnimationDuration(),
            ease: "linear",
          },
        }}
      >
        {/* Render content twice for seamless loop */}
        {renderTickerContent()}
        {renderTickerContent()}
      </motion.div>
    </div>
  );
};

export default InteractiveTicker; 