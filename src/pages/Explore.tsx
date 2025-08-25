import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { EventCard } from '@/components/EventCard';
import { Search, Filter, Grid, List, Calendar, MapPin, Tag } from 'lucide-react';

export const events = [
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
    registrationLink: 'https://reactindia.in/register',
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
    registrationLink: 'https://ai-mlsummit.in/register',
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
    registrationLink: 'https://cyberworkshop.com/register',
  },
  {
    id: '4',
    title: 'Mobile App Development Bootcamp',
    description: 'Learn to build native mobile apps with React Native and Flutter from industry experts.',
    date: 'March 28, 2024',
    time: '11:00 AM',
    location: 'NIT Trichy',
    college: 'NIT Trichy',
    category: 'Mobile Dev',
    attendees: 67,
    maxAttendees: 120,
    registrationStatus: 'open' as const,
    registrationLink: 'https://mobilebootcamp.in/register',
  },
  {
    id: '5',
    title: 'Data Science Symposium',
    description: 'Discover the latest trends in data science, analytics, and big data processing.',
    date: 'April 2, 2024',
    time: '1:00 PM',
    location: 'IIIT Hyderabad',
    college: 'IIIT Hyderabad',
    category: 'Data Science',
    attendees: 156,
    maxAttendees: 200,
    registrationStatus: 'open' as const,
    registrationLink: 'https://datasciencesymp.in/register',
  },
  {
    id: '6',
    title: 'Cloud Computing Workshop',
    description: 'Deep dive into AWS, Azure, and Google Cloud platforms with hands-on labs.',
    date: 'April 5, 2024',
    time: '10:30 AM',
    location: 'IIT Bombay',
    college: 'IIT Bombay',
    category: 'Web Development',
    attendees: 203,
    maxAttendees: 250,
    registrationStatus: 'open' as const,
    registrationLink: 'https://cloudworkshop.in/register',
  },
];

export default function Explore() {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedCollege, setSelectedCollege] = useState<string>('all');
  const [selectedDate, setSelectedDate] = useState<string>('all');

  const navigate = useNavigate();

  const categories = ['all', 'Web Development', 'AI/ML', 'Data Science', 'Cybersecurity', 'Mobile Dev'];
  const colleges = ['all', 'IIT Delhi', 'IIT Bombay', 'BITS Pilani', 'NIT Trichy', 'IIIT Hyderabad', 'React India Community'];
  const dateFilters = ['all', 'This Week', 'Next Week', 'This Month', 'Next Month'];

  const filteredEvents = events.filter(event => {
    const matchesSearch =
      event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.college.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory = selectedCategory === 'all' || event.category === selectedCategory;
    const matchesCollege = selectedCollege === 'all' || event.college === selectedCollege;

    return matchesSearch && matchesCategory && matchesCollege;
  });

  const handleRegister = (eventId: string) => {
    navigate(`/register/${eventId}`);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <section className="bg-gradient-hero text-white py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center space-y-4"
          >
            <h1 className="text-4xl md:text-5xl font-bold">Explore Technical Events</h1>
            <p className="text-xl text-gray-200 max-w-2xl mx-auto">
              Discover amazing technical events from top colleges and organizations across India
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filters and Search */}
      <section className="bg-white dark:bg-gray-900 border-b sticky top-16 z-40">
        <div className="container mx-auto px-4 py-4">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="flex flex-col lg:flex-row gap-4 items-center justify-between"
          >
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search events, colleges, or keywords..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Filters */}
            <div className="flex flex-wrap gap-2 items-center">
              <div className="flex items-center space-x-2">
                <Tag className="h-4 w-4 text-muted-foreground" />
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger className="w-[140px]">
                    <SelectValue placeholder="Category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map(category => (
                      <SelectItem key={category} value={category}>
                        {category === 'all' ? 'All Categories' : category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4 text-muted-foreground" />
                <Select value={selectedCollege} onValueChange={setSelectedCollege}>
                  <SelectTrigger className="w-[140px]">
                    <SelectValue placeholder="College" />
                  </SelectTrigger>
                  <SelectContent>
                    {colleges.map(college => (
                      <SelectItem key={college} value={college}>
                        {college === 'all' ? 'All Colleges' : college}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center space-x-2">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <Select value={selectedDate} onValueChange={setSelectedDate}>
                  <SelectTrigger className="w-[120px]">
                    <SelectValue placeholder="Date" />
                  </SelectTrigger>
                  <SelectContent>
                    {dateFilters.map(dateFilter => (
                      <SelectItem key={dateFilter} value={dateFilter}>
                        {dateFilter === 'all' ? 'All Dates' : dateFilter}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* View Mode Toggle */}
              <div className="flex items-center space-x-1 ml-4">
                <Button
                  variant={viewMode === 'grid' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('grid')}
                  className="h-8 w-8 p-0"
                >
                  <Grid className="h-4 w-4" />
                </Button>
                <Button
                  variant={viewMode === 'list' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('list')}
                  className="h-8 w-8 p-0"
                >
                  <List className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </motion.div>

          {/* Active Filters */}
          {(selectedCategory !== 'all' || selectedCollege !== 'all' || selectedDate !== 'all' || searchQuery) && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              transition={{ duration: 0.3 }}
              className="flex flex-wrap gap-2 mt-4 pt-4 border-t"
            >
              <span className="text-sm text-muted-foreground">Active filters:</span>
              {searchQuery && (
                <Badge variant="secondary" className="flex items-center space-x-1">
                  <span>Search: {searchQuery}</span>
                  <button onClick={() => setSearchQuery('')} className="ml-1 hover:text-destructive">×</button>
                </Badge>
              )}
              {selectedCategory !== 'all' && (
                <Badge variant="secondary" className="flex items-center space-x-1">
                  <span>{selectedCategory}</span>
                  <button onClick={() => setSelectedCategory('all')} className="ml-1 hover:text-destructive">×</button>
                </Badge>
              )}
              {selectedCollege !== 'all' && (
                <Badge variant="secondary" className="flex items-center space-x-1">
                  <span>{selectedCollege}</span>
                  <button onClick={() => setSelectedCollege('all')} className="ml-1 hover:text-destructive">×</button>
                </Badge>
              )}
              {selectedDate !== 'all' && (
                <Badge variant="secondary" className="flex items-center space-x-1">
                  <span>{selectedDate}</span>
                  <button onClick={() => setSelectedDate('all')} className="ml-1 hover:text-destructive">×</button>
                </Badge>
              )}
            </motion.div>
          )}
        </div>
      </section>

      {/* Events Grid/List */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="mb-6 flex items-center justify-between"
          >
            <h2 className="text-2xl font-bold">{filteredEvents.length} Events Found</h2>
            <span className="text-muted-foreground">
              Showing {filteredEvents.length} of {events.length} events
            </span>
          </motion.div>

          {filteredEvents.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="text-center py-16"
            >
              <Filter className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">No events found</h3>
              <p className="text-muted-foreground mb-4">
                Try adjusting your search criteria or filters
              </p>
              <Button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                  setSelectedCollege('all');
                  setSelectedDate('all');
                }}
                variant="outline"
              >
                Clear all filters
              </Button>
            </motion.div>
          ) : (
            <div className={viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6' : 'space-y-4'}>
              {filteredEvents.map((event, index) => (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  className={viewMode === 'list' ? 'w-full' : ''}
                >
                  <EventCard event={event} onRegister={() => handleRegister(event.id)} />
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
