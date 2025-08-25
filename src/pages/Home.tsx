import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { EventCard } from '@/components/EventCard';
import { Link } from 'react-router-dom';
import { 
  Calendar, 
  Users, 
  Building2, 
  TrendingUp, 
  MapPin, 
  Clock,
  CheckCircle,
  ArrowRight,
  Sparkles
} from 'lucide-react';

export default function Home() {
  // Sample featured events
  const featuredEvents = [
    {
      id: '1',
      title: 'React India Conference 2024',
      description: 'Join the largest React conference in India with industry experts sharing insights on modern web development.',
      date: 'March 15, 2024',
      time: '10:00 AM',
      location: 'Bangalore International Centre',
      college: 'React India Community',
      category: 'Web Development',
      attendees: 245,
      maxAttendees: 500,
      registrationStatus: 'open' as const,
    },
    {
      id: '2',
      title: 'AI/ML Summit - Future Tech',
      description: 'Explore cutting-edge artificial intelligence and machine learning technologies with leading researchers.',
      date: 'March 20, 2024',
      time: '9:00 AM',
      location: 'IIT Delhi Auditorium',
      college: 'IIT Delhi',
      category: 'AI/ML',
      attendees: 180,
      maxAttendees: 300,
      registrationStatus: 'open' as const,
    },
    {
      id: '3',
      title: 'Cybersecurity Workshop',
      description: 'Hands-on workshop covering ethical hacking, penetration testing, and security best practices.',
      date: 'March 25, 2024',
      time: '2:00 PM',
      location: 'BITS Pilani Campus',
      college: 'BITS Pilani',
      category: 'Cybersecurity',
      attendees: 89,
      maxAttendees: 150,
      registrationStatus: 'open' as const,
    }
  ];

  const stats = [
    { label: 'Active Events', value: '2,500+', icon: Calendar },
    { label: 'Registered Students', value: '50,000+', icon: Users },
    { label: 'Partner Institutions', value: '200+', icon: Building2 },
    { label: 'Success Rate', value: '95%', icon: TrendingUp },
  ];

  const features = [
    {
      title: 'Discover Events',
      description: 'Find technical events from top colleges and companies across India',
      icon: MapPin,
    },
    {
      title: 'Easy Registration',
      description: 'One-click registration with instant confirmation and reminders',
      icon: CheckCircle,
    },
    {
      title: 'Real-time Updates',
      description: 'Get notified about new events, changes, and important announcements',
      icon: Clock,
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-hero text-white overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23ffffff%22%20fill-opacity%3D%220.05%22%3E%3Ccircle%20cx%3D%2230%22%20cy%3D%2230%22%20r%3D%221%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-20"></div>
        
        <div className="relative container mx-auto px-4 py-20 md:py-32">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-4"
            >
              <div className="flex items-center justify-center space-x-2 mb-6">
                <Sparkles className="h-6 w-6 text-yellow-400" />
                <Badge className="bg-white/10 text-white border-white/20">
                  New Platform Launch
                </Badge>
              </div>
              
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight">
                Discover & Register for{' '}
                <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                  Technical Events
                </span>{' '}
                Across India
              </h1>
              
              <p className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto leading-relaxed">
                Connect with the tech community, enhance your skills, and advance your career 
                through events from top colleges and industry leaders.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <Button asChild size="lg" className="btn-hero text-lg px-8 py-3">
                <Link to="/explore" className="flex items-center space-x-2">
                  <Users className="h-5 w-5" />
                  <span>Explore Events</span>
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </Button>
              
              <Button asChild size="lg" variant="outline" className="btn-outline-hero text-lg px-8 py-3">
                <Link to="/org-login" className="flex items-center space-x-2">
                  <Building2 className="h-5 w-5" />
                  <span>Post an Event</span>
                </Link>
              </Button>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16"
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: 0.5 + index * 0.1 }}
                  className="text-center"
                >
                  <stat.icon className="h-8 w-8 text-blue-400 mx-auto mb-2" />
                  <div className="text-3xl font-bold">{stat.value}</div>
                  <div className="text-gray-300 text-sm">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Events */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Featured Events
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Don't miss out on these amazing opportunities to learn, network, and grow your tech career.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {featuredEvents.map((event, index) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <EventCard 
                  event={event} 
                  onRegister={(id) => console.log('Registered for event:', id)}
                />
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <Button asChild size="lg" className="btn-hero">
              <Link to="/explore" className="flex items-center space-x-2">
                <span>View All Events</span>
                <ArrowRight className="h-5 w-5" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Why Choose NowEvents?
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              We make it easy to discover, register, and attend the best technical events in India.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="text-center h-full glass-card hover-lift">
                  <CardHeader>
                    <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-primary text-primary-foreground">
                      <feature.icon className="h-6 w-6" />
                    </div>
                    <CardTitle className="text-xl">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-primary text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto space-y-8"
          >
            <h2 className="text-3xl md:text-4xl font-bold">
              Ready to Start Your Tech Journey?
            </h2>
            <p className="text-xl opacity-90">
              Join thousands of students and professionals who are advancing their careers through NowEvents.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" variant="secondary" className="text-lg px-8 py-3">
                <Link to="/student-login" className="flex items-center space-x-2">
                  <Users className="h-5 w-5" />
                  <span>Join as Student</span>
                </Link>
              </Button>
              
              <Button asChild size="lg" variant="outline" className="btn-outline-hero text-lg px-8 py-3">
                <Link to="/org-login" className="flex items-center space-x-2">
                  <Building2 className="h-5 w-5" />
                  <span>Join as Organization</span>
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}