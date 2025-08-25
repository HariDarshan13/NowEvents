import { Link } from 'react-router-dom';
import { Calendar, Mail, Phone, MapPin, Github, Twitter, Linkedin, Instagram } from 'lucide-react';
import { motion } from 'framer-motion';

export function Footer() {
  const footerLinks = {
    'Platform': [
      { name: 'Explore Events', href: '/explore' },
      { name: 'For Students', href: '/student-login' },
      { name: 'For Organizations', href: '/org-login' },
      { name: 'How It Works', href: '/how-it-works' },
    ],
    'Support': [
      { name: 'Help Center', href: '/help' },
      { name: 'Contact Us', href: '/contact' },
      { name: 'FAQ', href: '/faq' },
      { name: 'Terms of Service', href: '/terms' },
    ],
    'Company': [
      { name: 'About Us', href: '/about' },
      { name: 'Blog', href: '/blog' },
      { name: 'Careers', href: '/careers' },
      { name: 'Privacy Policy', href: '/privacy' },
    ],
  };

  const socialLinks = [
    { name: 'Twitter', icon: Twitter, href: 'https://twitter.com/nowevents' },
    { name: 'LinkedIn', icon: Linkedin, href: 'https://linkedin.com/company/nowevents' },
    { name: 'GitHub', icon: Github, href: 'https://github.com/nowevents' },
    { name: 'Instagram', icon: Instagram, href: 'https://instagram.com/nowevents' },
  ];

  const contactInfo = [
    { icon: Mail, text: 'hello@nowevents.in', href: 'mailto:hello@nowevents.in' },
    { icon: Phone, text: '+91 98765 43210', href: 'tel:+919876543210' },
    { icon: MapPin, text: 'Bangalore, Karnataka, India', href: '#' },
  ];

  return (
    <footer className="bg-gradient-hero border-t">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-2 space-y-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="flex items-center space-x-2"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-primary text-primary-foreground">
                <Calendar className="h-5 w-5" />
              </div>
              <span className="text-xl font-bold text-white">NowEvents</span>
            </motion.div>
            
            <p className="text-gray-300 max-w-md">
              Discover and register for technical events across colleges and industries in India. 
              Connect with the tech community and advance your career.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-2">
              {contactInfo.map((item, index) => (
                <motion.a
                  key={index}
                  href={item.href}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className="flex items-center space-x-2 text-gray-300 hover:text-white transition-colors"
                >
                  <item.icon className="h-4 w-4" />
                  <span className="text-sm">{item.text}</span>
                </motion.a>
              ))}
            </div>
          </div>

          {/* Footer Links */}
          {Object.entries(footerLinks).map(([category, links], categoryIndex) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: categoryIndex * 0.1 }}
              className="space-y-4"
            >
              <h3 className="text-white font-semibold">{category}</h3>
              <ul className="space-y-2">
                {links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <Link
                      to={link.href}
                      className="text-gray-300 hover:text-white transition-colors text-sm hover-scale inline-block"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Social Links & Copyright */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.3 }}
          className="mt-8 pt-8 border-t border-gray-700 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0"
        >
          <div className="flex space-x-4">
            {socialLinks.map((social, index) => (
              <motion.a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
              >
                <social.icon className="h-5 w-5" />
                <span className="sr-only">{social.name}</span>
              </motion.a>
            ))}
          </div>

          <div className="text-gray-300 text-sm text-center md:text-right">
            <p>&copy; 2024 NowEvents. All rights reserved.</p>
            <p className="mt-1">Made with ❤️ for the tech community in India</p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}