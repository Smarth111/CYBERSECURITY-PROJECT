import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ShieldCheckIcon, LockClosedIcon, ServerIcon, DocumentTextIcon } from '@heroicons/react/24/outline';

const HomePage: React.FC = () => {
  const [typedText, setTypedText] = useState('');
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(150);

  const textsToType = [
    'Enterprise-Grade Security',
    'Threat Detection',
    'Compliance Automation',
    'Zero Trust Access'
  ];

  useEffect(() => {
    const text = textsToType[currentTextIndex];
    const timer = setTimeout(() => {
      if (!isDeleting) {
        setTypedText(text.substring(0, typedText.length + 1));
        setTypingSpeed(150);
        
        if (typedText === text) {
          setIsDeleting(true);
          setTypingSpeed(100);
          setTimeout(() => {
            setTypingSpeed(50);
          }, 1000);
        }
      } else {
        setTypedText(text.substring(0, typedText.length - 1));
        
        if (typedText === '') {
          setIsDeleting(false);
          setCurrentTextIndex((currentTextIndex + 1) % textsToType.length);
        }
      }
    }, typingSpeed);
    
    return () => clearTimeout(timer);
  }, [typedText, currentTextIndex, isDeleting, typingSpeed]);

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

  // Stats counter
  const [stats, setStats] = useState({
    threatsBlocked: 0,
    customersProtected: 0
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setStats(prevStats => ({
        threatsBlocked: Math.min(prevStats.threatsBlocked + 123, 10000000),
        customersProtected: Math.min(prevStats.customersProtected + 1, 500)
      }));
    }, 100);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-gray-50">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-r from-primary-900 to-secondary-900 text-white">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-r from-primary-900 to-secondary-900 opacity-90"></div>
          <div id="particles-js" className="absolute inset-0"></div>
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
              <ShieldCheckIcon className="h-full w-full text-primary-300 animate-pulse-slow" />
            </motion.div>
            
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl mb-6">
              <span className="block">Enterprise-Grade Security</span>
              <span className="block text-primary-300">for Startups in 9 Minutes</span>
            </h1>
            
            <div className="h-12 mb-8">
              <p className="text-xl lg:text-2xl">
                <span>Protecting your business from </span>
                <span className="text-primary-300 font-semibold">{typedText}</span>
                <span className="animate-pulse">|</span>
              </p>
            </div>
            
            <div className="mt-10 max-w-sm mx-auto sm:max-w-none sm:flex sm:justify-center">
              <div className="space-y-4 sm:space-y-0 sm:mx-auto sm:inline-grid sm:grid-cols-2 sm:gap-5">
                <Link
                  to="/demo"
                  className="btn-primary flex items-center justify-center px-4 py-3 border border-transparent text-base font-medium rounded-md shadow-sm sm:px-8"
                >
                  Get Protected in 9 Minutes
                </Link>
                <a
                  href="#security-modules"
                  className="btn-outline flex items-center justify-center px-4 py-3 border border-transparent text-base font-medium rounded-md shadow-sm sm:px-8 bg-white text-primary-700"
                >
                  Explore Security Modules
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Value Proposition Grid */}
      <div className="py-16 sm:py-24 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center"
          >
            <motion.h2 variants={itemVariants} className="text-base font-semibold text-primary-600 tracking-wide uppercase">Security Pillars</motion.h2>
            <motion.p variants={itemVariants} className="mt-2 text-3xl font-extrabold text-gray-900 sm:text-4xl lg:text-5xl">Comprehensive Protection for Modern Businesses</motion.p>
            <motion.p variants={itemVariants} className="mt-4 max-w-2xl text-xl text-gray-500 lg:mx-auto">Our platform delivers enterprise-grade security through four key pillars designed to protect your business at every level.</motion.p>
          </motion.div>

          <div className="mt-16">
            <motion.div 
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4"
            >
              <motion.div 
                variants={itemVariants}
                whileHover={{ y: -10, transition: { duration: 0.3 } }}
                className="pt-6 card"
              >
                <div className="flow-root rounded-lg px-6 pb-8">
                  <div className="-mt-6">
                    <div>
                      <span className="inline-flex items-center justify-center p-3 bg-primary-500 rounded-md shadow-lg">
                        <ShieldCheckIcon className="h-8 w-8 text-white" aria-hidden="true" />
                      </span>
                    </div>
                    <h3 className="mt-8 text-lg font-medium text-gray-900 tracking-tight">Endpoint Security</h3>
                    <p className="mt-5 text-base text-gray-500">
                      Protect your devices with next-gen antimalware, device control, and data leakage prevention.
                    </p>
                  </div>
                </div>
              </motion.div>

              <motion.div 
                variants={itemVariants}
                whileHover={{ y: -10, transition: { duration: 0.3 } }}
                className="pt-6 card"
              >
                <div className="flow-root rounded-lg px-6 pb-8">
                  <div className="-mt-6">
                    <div>
                      <span className="inline-flex items-center justify-center p-3 bg-secondary-500 rounded-md shadow-lg">
                        <LockClosedIcon className="h-8 w-8 text-white" aria-hidden="true" />
                      </span>
                    </div>
                    <h3 className="mt-8 text-lg font-medium text-gray-900 tracking-tight">Network Security</h3>
                    <p className="mt-5 text-base text-gray-500">
                      Implement Zero Trust Network Access, web filtering, and advanced threat detection.
                    </p>
                  </div>
                </div>
              </motion.div>

              <motion.div 
                variants={itemVariants}
                whileHover={{ y: -10, transition: { duration: 0.3 } }}
                className="pt-6 card"
              >
                <div className="flow-root rounded-lg px-6 pb-8">
                  <div className="-mt-6">
                    <div>
                      <span className="inline-flex items-center justify-center p-3 bg-accent-500 rounded-md shadow-lg">
                        <ServerIcon className="h-8 w-8 text-white" aria-hidden="true" />
                      </span>
                    </div>
                    <h3 className="mt-8 text-lg font-medium text-gray-900 tracking-tight">Cloud Security</h3>
                    <p className="mt-5 text-base text-gray-500">
                      Secure your applications with WAF, API protection, and cloud security posture management.
                    </p>
                  </div>
                </div>
              </motion.div>

              <motion.div 
                variants={itemVariants}
                whileHover={{ y: -10, transition: { duration: 0.3 } }}
                className="pt-6 card"
              >
                <div className="flow-root rounded-lg px-6 pb-8">
                  <div className="-mt-6">
                    <div>
                      <span className="inline-flex items-center justify-center p-3 bg-primary-700 rounded-md shadow-lg">
                        <DocumentTextIcon className="h-8 w-8 text-white" aria-hidden="true" />
                      </span>
                    </div>
                    <h3 className="mt-8 text-lg font-medium text-gray-900 tracking-tight">Compliance & VAPT</h3>
                    <p className="mt-5 text-base text-gray-500">
                      Automate security questionnaires, vulnerability assessments, and compliance reporting.
                    </p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Security Modules Showcase */}
      <div id="security-modules" className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center"
          >
            <motion.h2 variants={itemVariants} className="text-base font-semibold text-primary-600 tracking-wide uppercase">Security Modules</motion.h2>
            <motion.p variants={itemVariants} className="mt-2 text-3xl font-extrabold text-gray-900 sm:text-4xl">Comprehensive Protection Suite</motion.p>
            <motion.p variants={itemVariants} className="mt-4 max-w-2xl text-xl text-gray-500 lg:mx-auto">Our modular security platform allows you to choose the protection you need today and scale as your business grows.</motion.p>
          </motion.div>

          <div className="mt-12 grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {/* Endpoint Security Card */}
            <motion.div
              variants={itemVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              whileHover={{ y: -10, transition: { duration: 0.3 } }}
              className="card overflow-hidden"
            >
              <div className="p-6">
                <div className="flex items-center">
                  <ShieldCheckIcon className="h-8 w-8 text-primary-500" />
                  <h3 className="ml-3 text-xl font-bold text-gray-900">Endpoint Security</h3>
                </div>
                <p className="mt-4 text-base text-gray-500">Protect your devices with advanced threat prevention, device control, and data loss prevention.</p>
                <ul className="mt-4 space-y-2">
                  <li className="flex items-start">
                    <span className="flex-shrink-0 h-5 w-5 text-green-500">✓</span>
                    <span className="ml-2 text-sm text-gray-500">Next-Gen Antimalware</span>
                  </li>
                  <li className="flex items-start">
                    <span className="flex-shrink-0 h-5 w-5 text-green-500">✓</span>
                    <span className="ml-2 text-sm text-gray-500">Device Control & USB Protection</span>
                  </li>
                  <li className="flex items-start">
                    <span className="flex-shrink-0 h-5 w-5 text-green-500">✓</span>
                    <span className="ml-2 text-sm text-gray-500">Application Control</span>
                  </li>
                </ul>
                <div className="mt-6">
                  <Link to="/endpoint-security" className="text-primary-600 hover:text-primary-800 font-medium">Learn more →</Link>
                </div>
              </div>
            </motion.div>

            {/* Network Security Card */}
            <motion.div
              variants={itemVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              whileHover={{ y: -10, transition: { duration: 0.3 } }}
              className="card overflow-hidden"
            >
              <div className="p-6">
                <div className="flex items-center">
                  <LockClosedIcon className="h-8 w-8 text-secondary-500" />
                  <h3 className="ml-3 text-xl font-bold text-gray-900">Network Security</h3>
                </div>
                <p className="mt-4 text-base text-gray-500">Secure your network with Zero Trust access controls, web filtering, and traffic analysis.</p>
                <ul className="mt-4 space-y-2">
                  <li className="flex items-start">
                    <span className="flex-shrink-0 h-5 w-5 text-green-500">✓</span>
                    <span className="ml-2 text-sm text-gray-500">Zero Trust Network Access</span>
                  </li>
                  <li className="flex items-start">
                    <span className="flex-shrink-0 h-5 w-5 text-green-500">✓</span>
                    <span className="ml-2 text-sm text-gray-500">Web Filtering & Content Control</span>
                  </li>
                  <li className="flex items-start">
                    <span className="flex-shrink-0 h-5 w-5 text-green-500">✓</span>
                    <span className="ml-2 text-sm text-gray-500">Threat Detection Engine</span>
                  </li>
                </ul>
                <div className="mt-6">
                  <Link to="/network-security" className="text-secondary-600 hover:text-secondary-800 font-medium">Learn more →</Link>
                </div>
              </div>
            </motion.div>

            {/* Cloud Security Card */}
            <motion.div
              variants={itemVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              whileHover={{ y: -10, transition: { duration: 0.3 } }}
              className="card overflow-hidden"
            >
              <div className="p-6">
                <div className="flex items-center">
                  <ServerIcon className="h-8 w-8 text-accent-500" />
                  <h3 className="ml-3 text-xl font-bold text-gray-900">Cloud Security</h3>
                </div>
                <p className="mt-4 text-base text-gray-500">Protect your cloud applications and infrastructure with comprehensive security tools.</p>
                <ul className="mt-4 space-y-2">
                  <li className="flex items-start">
                    <span className="flex-shrink-0 h-5 w-5 text-green-500">✓</span>
                    <span className="ml-2 text-sm text-gray-500">Web Application Firewall</span>
                  </li>
                  <li className="flex items-start">
                    <span className="flex-shrink-0 h-5 w-5 text-green-500">✓</span>
                    <span className="ml-2 text-sm text-gray-500">API Security & Rate Limiting</span>
                  </li>
                  <li className="flex items-start">
                    <span className="flex-shrink-0 h-5 w-5 text-green-500">✓</span>
                    <span className="ml-2 text-sm text-gray-500">Cloud Security Posture Management</span>
                  </li>
                </ul>
                <div className="mt-6">
                  <Link to="/cloud-security" className="text-accent-600 hover:text-accent-800 font-medium">Learn more →</Link>
                </div>
              </div>
            </motion.div>

            {/* Compliance Card */}
            <motion.div
              variants={itemVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              whileHover={{ y: -10, transition: { duration: 0.3 } }}
              className="card overflow-hidden"
            >
              <div className="p-6">
                <div className="flex items-center">
                  <DocumentTextIcon className="h-8 w-8 text-primary-700" />
                  <h3 className="ml-3 text-xl font-bold text-gray-900">Compliance & VAPT</h3>
                </div>
                <p className="mt-4 text-base text-gray-500">Streamline compliance processes and identify vulnerabilities with automated tools.</p>
                <ul className="mt-4 space-y-2">
                  <li className="flex items-start">
                    <span className="flex-shrink-0 h-5 w-5 text-green-500">✓</span>
                    <span className="ml-2 text-sm text-gray-500">Security Questionnaire Automation</span>
                  </li>
                  <li className="flex items-start">
                    <span className="flex-shrink-0 h-5 w-5 text-green-500">✓</span>
                    <span className="ml-2 text-sm text-gray-500">Vulnerability Assessment</span>
                  </li>
                  <li className="flex items-start">
                    <span className="flex-shrink-0 h-5 w-5 text-green-500">✓</span>
                    <span className="ml-2 text-sm text-gray-500">Compliance Reporting</span>
                  </li>
                </ul>
                <div className="mt-6">
                  <Link to="/compliance" className="text-primary-600 hover:text-primary-800 font-medium">Learn more →</Link>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Trust & Social Proof */}
      <div className="bg-white py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center"
          >
            <motion.h2 variants={itemVariants} className="text-base font-semibold text-primary-600 tracking-wide uppercase">Trusted Security</motion.h2>
            <motion.p variants={itemVariants} className="mt-2 text-3xl font-extrabold text-gray-900 sm:text-4xl">Protecting Businesses Worldwide</motion.p>
            <motion.p variants={itemVariants} className="mt-4 max-w-2xl text-xl text-gray-500 lg:mx-auto">Join hundreds of startups and enterprises that trust Osto.one for their cybersecurity needs.</motion.p>
          </motion.div>

          {/* Stats Counter */}
          <div className="mt-10">
            <dl className="grid grid-cols-2 gap-x-4 gap-y-8">
              <div className="border-t-2 border-gray-100 pt-6">
                <dt className="text-base font-medium text-gray-500">Threats Blocked</dt>
                <dd className="text-3xl font-extrabold tracking-tight text-primary-600">{stats.threatsBlocked.toLocaleString()}</dd>
              </div>

              <div className="border-t-2 border-gray-100 pt-6">
                <dt className="text-base font-medium text-gray-500">Customers Protected</dt>
                <dd className="text-3xl font-extrabold tracking-tight text-secondary-600">{stats.customersProtected.toLocaleString()}+</dd>
              </div>
            </dl>
          </div>

          {/* Testimonials */}
          <div className="mt-16">
            <h3 className="text-lg font-medium text-gray-900 mb-6">What Our Customers Say</h3>
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
              <motion.div 
                variants={itemVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="card p-6"
              >
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <div className="inline-flex items-center justify-center h-12 w-12 rounded-full bg-primary-100 text-primary-600">
                      <span className="text-xl font-bold">A</span>
                    </div>
                  </div>
                  <div className="ml-4">
                    <h4 className="text-lg font-bold">Amazing Protection</h4>
                    <div className="mt-1 text-sm text-gray-500">
                      <p>"Osto.one has transformed our security posture. Implementation was quick and the protection is enterprise-grade."</p>
                    </div>
                    <div className="mt-3">
                      <p className="text-sm font-medium text-gray-900">Sarah Johnson</p>
                      <p className="text-sm text-gray-500">CTO, TechStart Inc.</p>
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div 
                variants={itemVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="card p-6"
              >
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <div className="inline-flex items-center justify-center h-12 w-12 rounded-full bg-secondary-100 text-secondary-600">
                      <span className="text-xl font-bold">B</span>
                    </div>
                  </div>
                  <div className="ml-4">
                    <h4 className="text-lg font-bold">Compliance Made Easy</h4>
                    <div className="mt-1 text-sm text-gray-500">
                      <p>"The compliance automation tools saved us countless hours during our SOC2 certification process."</p>
                    </div>
                    <div className="mt-3">
                      <p className="text-sm font-medium text-gray-900">Michael Chen</p>
                      <p className="text-sm text-gray-500">CISO, FinTech Solutions</p>
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div 
                variants={itemVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="card p-6"
              >
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <div className="inline-flex items-center justify-center h-12 w-12 rounded-full bg-accent-100 text-accent-600">
                      <span className="text-xl font-bold">C</span>
                    </div>
                  </div>
                  <div className="ml-4">
                    <h4 className="text-lg font-bold">Exceptional Support</h4>
                    <div className="mt-1 text-sm text-gray-500">
                      <p>"The team at Osto.one goes above and beyond. Their security expertise has been invaluable to our growing team."</p>
                    </div>
                    <div className="mt-3">
                      <p className="text-sm font-medium text-gray-900">Emily Rodriguez</p>
                      <p className="text-sm text-gray-500">CEO, HealthTech Innovations</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Certifications */}
          <div className="mt-16">
            <h3 className="text-lg font-medium text-gray-900 mb-6">Security Certifications</h3>
            <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
              <div className="col-span-1 flex justify-center py-8 px-8 bg-gray-50 rounded-lg">
                <span className="text-gray-400 font-bold">ISO 27001</span>
              </div>
              <div className="col-span-1 flex justify-center py-8 px-8 bg-gray-50 rounded-lg">
                <span className="text-gray-400 font-bold">SOC 2 Type II</span>
              </div>
              <div className="col-span-1 flex justify-center py-8 px-8 bg-gray-50 rounded-lg">
                <span className="text-gray-400 font-bold">GDPR Compliant</span>
              </div>
              <div className="col-span-1 flex justify-center py-8 px-8 bg-gray-50 rounded-lg">
                <span className="text-gray-400 font-bold">HIPAA Compliant</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Call-to-Action Section */}
      <div className="bg-primary-700">
        <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:py-16 lg:px-8 lg:flex lg:items-center lg:justify-between">
          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            <span className="block">Ready to secure your business?</span>
            <span className="block text-primary-300">Get protected in just 9 minutes.</span>
          </h2>
          <div className="mt-8 flex lg:mt-0 lg:flex-shrink-0">
            <div className="inline-flex rounded-md shadow">
              <Link
                to="/demo"
                className="inline-flex items-center justify-center px-5 py-3 border border-transparent text-base font-medium rounded-md text-primary-700 bg-white hover:bg-gray-50"
              >
                Get Started
              </Link>
            </div>
            <div className="ml-3 inline-flex rounded-md shadow">
              <Link
                to="/demo"
                className="inline-flex items-center justify-center px-5 py-3 border border-transparent text-base font-medium rounded-md text-white bg-primary-600 hover:bg-primary-500"
              >
                Request Demo
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;