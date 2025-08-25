import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Calendar, MapPin, Users, Clock, CheckCircle } from 'lucide-react';
import { useState } from 'react';

interface EventCardProps {
  event: {
    id: string;
    title: string;
    description: string;
    date: string;
    time: string;
    location: string;
    college: string;
    category: string;
    attendees: number;
    maxAttendees: number;
    registrationStatus?: 'open' | 'closed' | 'registered';
  };
  onRegister?: (eventId: string) => void;
  variant?: 'default' | 'dashboard';
}

export function EventCard({ event, onRegister, variant = 'default' }: EventCardProps) {
  const [isRegistered, setIsRegistered] = useState(event.registrationStatus === 'registered');
  const [isLoading, setIsLoading] = useState(false);

  const handleRegister = async () => {
    if (!onRegister || isRegistered) return;
    
    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    setIsRegistered(true);
    setIsLoading(false);
    onRegister(event.id);
  };

  const getCategoryColor = (category: string) => {
    const colors = {
      'Web Development': 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
      'AI/ML': 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
      'Data Science': 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
      'Cybersecurity': 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
      'Mobile Dev': 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200',
    };
    return colors[category as keyof typeof colors] || 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      whileHover={{ y: -4, scale: 1.02 }}
      className="h-full"
    >
      <Card className="h-full glass-card border shadow-card hover:shadow-hover transition-all duration-300">
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between">
            <div className="space-y-2">
              <Badge className={getCategoryColor(event.category)}>
                {event.category}
              </Badge>
              <CardTitle className="text-lg font-semibold line-clamp-2">
                {event.title}
              </CardTitle>
            </div>
            {variant === 'dashboard' && isRegistered && (
              <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
            )}
          </div>
          <p className="text-sm text-muted-foreground line-clamp-2">
            {event.description}
          </p>
        </CardHeader>

        <CardContent className="space-y-3 pb-3">
          <div className="grid gap-2 text-sm">
            <div className="flex items-center space-x-2 text-muted-foreground">
              <Calendar className="h-4 w-4 flex-shrink-0" />
              <span>{event.date}</span>
              <Clock className="h-4 w-4 flex-shrink-0 ml-2" />
              <span>{event.time}</span>
            </div>
            
            <div className="flex items-center space-x-2 text-muted-foreground">
              <MapPin className="h-4 w-4 flex-shrink-0" />
              <span className="truncate">{event.location}</span>
            </div>
            
            <div className="flex items-center space-x-2 text-muted-foreground">
              <Users className="h-4 w-4 flex-shrink-0" />
              <span>{event.attendees}/{event.maxAttendees} attendees</span>
            </div>

            <div className="text-sm font-medium text-primary">
              {event.college}
            </div>
          </div>
        </CardContent>

        <CardFooter className="pt-0">
          {variant === 'default' && (
            <Button
              onClick={handleRegister}
              disabled={isLoading || isRegistered || event.registrationStatus === 'closed'}
              className="w-full btn-hero"
              size="sm"
            >
              <motion.span
                animate={{ scale: isRegistered ? [1, 1.2, 1] : 1 }}
                transition={{ duration: 0.3 }}
                className="flex items-center space-x-2"
              >
                {isLoading ? (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 1 }}
                    className="h-4 w-4 border-2 border-current border-t-transparent rounded-full"
                  />
                ) : isRegistered ? (
                  <>
                    <CheckCircle className="h-4 w-4" />
                    <span>Registered</span>
                  </>
                ) : event.registrationStatus === 'closed' ? (
                  <span>Registration Closed</span>
                ) : (
                  <span>Register Now</span>
                )}
              </motion.span>
            </Button>
          )}
          
          {variant === 'dashboard' && (
            <div className="w-full text-center">
              <Badge variant={isRegistered ? 'default' : 'secondary'}>
                {isRegistered ? 'Registered' : 'Not Registered'}
              </Badge>
            </div>
          )}
        </CardFooter>
      </Card>
    </motion.div>
  );
}