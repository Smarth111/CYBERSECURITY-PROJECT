import React from 'react';
import { motion } from 'framer-motion';
import { UserGroupIcon, AcademicCapIcon, GlobeAltIcon, TrophyIcon } from '@heroicons/react/24/outline';

const AboutUsPage: React.FC = () => {
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5
      }
    }
  };

  // Team members data
  const teamMembers = [
    {
      name: 'Alex Johnson',
      role: 'CEO & Founder',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
      bio: 'Former cybersecurity lead at Fortune 500 companies with 15+ years of experience in the industry.'
    },
    {
      name: 'Sarah Chen',
      role: 'CTO',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
      bio: 'PhD in Computer Science with specialization in AI-driven security systems and threat intelligence.'
    },
    {
      name: 'Michael Rodriguez',
      role: 'Head of Research',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
      bio: 'Former security researcher with multiple CVEs and contributions to open-source security projects.'
    },
    {
      name: 'Priya Patel',
      role: 'VP of Customer Success',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
      bio: 'Dedicated to ensuring clients receive maximum value from our security solutions with 10+ years in customer success.'
    },
  ];

  // Company stats
  const stats = [
    { label: 'Years in Business', value: '12+' },
    { label: 'Clients Protected', value: '500+' },
    { label: 'Threats Blocked', value: '10M+' },
    { label: 'Team Members', value: '85+' },
  ];

  return (
    <div className="bg-gray-50">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-r from-secondary-800 to-secondary-600 text-white">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-r from-secondary-800 to-secondary-600 opacity-90"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto py-24 px-4 sm:py-32 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="mx-auto h-24 w-24 mb-6"
            >
              <UserGroupIcon className="h-full w-full text-secondary-300" />
            </motion.div>
            
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl mb-6">
              <span className="block">About Osto Cybersecurity</span>
              <span className="block text-secondary-300">Our Mission & Team</span>
            </h1>
            
            <p className="text-xl max-w-3xl mx-auto">
              We're on a mission to make enterprise-grade cybersecurity accessible to organizations of all sizes.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Our Story Section */}
      <div className="py-16 sm:py-24 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center"
          >
            <motion.h2 variants={itemVariants} className="text-base font-semibold text-secondary-600 tracking-wide uppercase">Our Story</motion.h2>
            <motion.p variants={itemVariants} className="mt-2 text-3xl font-extrabold text-gray-900 sm:text-4xl">A Decade of Cybersecurity Excellence</motion.p>
          </motion.div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2"
          >
            <motion.div variants={itemVariants} className="prose prose-lg text-gray-500 mx-auto lg:max-w-none">
              <p>
                Founded in 2012, Osto Cybersecurity began with a simple mission: to democratize enterprise-grade security solutions. Our founder, Alex Johnson, recognized that while large corporations had access to sophisticated security tools, small and medium-sized businesses were often left vulnerable to increasingly complex cyber threats.
              </p>
              <p>
                What started as a small team of passionate security experts has grown into a global cybersecurity leader with offices in five countries and a team of over 85 security professionals. Throughout our journey, we've maintained our core commitment to innovation, accessibility, and customer success.
              </p>
            </motion.div>
            <motion.div variants={itemVariants} className="prose prose-lg text-gray-500 mx-auto lg:max-w-none">
              <p>
                Today, Osto Cybersecurity protects over 500 organizations worldwide, from emerging startups to established enterprises. Our comprehensive security platform integrates endpoint protection, network security, cloud security, and compliance solutions into a unified, easy-to-manage system.
              </p>
              <p>
                We believe that effective cybersecurity is not just about technology—it's about people. That's why we invest heavily in research, education, and customer support to ensure that our clients not only have the best tools but also the knowledge and assistance they need to stay protected in an ever-evolving threat landscape.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-secondary-700 py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-5 sm:grid-cols-4"
          >
            {stats.map((stat, index) => (
              <motion.div 
                key={index}
                variants={itemVariants}
                className="bg-secondary-800 rounded-lg p-6 text-center"
              >
                <p className="text-3xl font-extrabold text-white">{stat.value}</p>
                <p className="text-sm font-medium text-secondary-300 uppercase tracking-wide">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Team Section */}
      <div className="py-16 sm:py-24 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center"
          >
            <motion.h2 variants={itemVariants} className="text-base font-semibold text-secondary-600 tracking-wide uppercase">Our Team</motion.h2>
            <motion.p variants={itemVariants} className="mt-2 text-3xl font-extrabold text-gray-900 sm:text-4xl">Meet the Security Experts</motion.p>
            <motion.p variants={itemVariants} className="mt-4 max-w-2xl text-xl text-gray-500 lg:mx-auto">Our leadership team brings decades of experience from the world's top security organizations.</motion.p>
          </motion.div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mt-12 grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4"
          >
            {teamMembers.map((member, index) => (
              <motion.div key={index} variants={itemVariants} className="text-center">
                <div className="mx-auto h-40 w-40 rounded-full overflow-hidden">
                  <img
                    className="h-full w-full object-cover"
                    src={member.image}
                    alt={member.name}
                  />
                </div>
                <div className="mt-6">
                  <h3 className="text-lg font-medium text-gray-900">{member.name}</h3>
                  <p className="text-sm text-secondary-600 font-medium">{member.role}</p>
                  <p className="mt-2 text-base text-gray-500">{member.bio}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Values Section */}
      <div className="py-16 sm:py-24 lg:py-32 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center"
          >
            <motion.h2 variants={itemVariants} className="text-base font-semibold text-secondary-600 tracking-wide uppercase">Our Values</motion.h2>
            <motion.p variants={itemVariants} className="mt-2 text-3xl font-extrabold text-gray-900 sm:text-4xl">What Drives Us</motion.p>
            <motion.p variants={itemVariants} className="mt-4 max-w-2xl text-xl text-gray-500 lg:mx-auto">Our core values shape everything we do, from product development to customer support.</motion.p>
          </motion.div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3"
          >
            {/* Value 1 */}
            <motion.div variants={itemVariants} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
              <div className="p-6">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <TrophyIcon className="h-12 w-12 text-secondary-500" />
                  </div>
                  <div className="ml-4">
                    <h3 className="text-lg font-medium text-gray-900">Excellence</h3>
                  </div>
                </div>
                <div className="mt-4">
                  <p className="text-base text-gray-500">
                    We strive for excellence in everything we do, from code quality to customer service. We're never satisfied with "good enough."
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Value 2 */}
            <motion.div variants={itemVariants} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
              <div className="p-6">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <GlobeAltIcon className="h-12 w-12 text-secondary-500" />
                  </div>
                  <div className="ml-4">
                    <h3 className="text-lg font-medium text-gray-900">Accessibility</h3>
                  </div>
                </div>
                <div className="mt-4">
                  <p className="text-base text-gray-500">
                    We believe everyone deserves access to top-tier security solutions, regardless of organization size or technical expertise.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Value 3 */}
            <motion.div variants={itemVariants} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
              <div className="p-6">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <AcademicCapIcon className="h-12 w-12 text-secondary-500" />
                  </div>
                  <div className="ml-4">
                    <h3 className="text-lg font-medium text-gray-900">Innovation</h3>
                  </div>
                </div>
                <div className="mt-4">
                  <p className="text-base text-gray-500">
                    We continuously push the boundaries of what's possible in cybersecurity, investing heavily in research and development.
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default AboutUsPage;