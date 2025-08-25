import { useParams } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { events } from './Explore'; // Import the same events array or fetch from API

export default function EventRegistration() {
  const { eventId } = useParams<{ eventId: string }>();
  const event = events.find(e => e.id === eventId);

  if (!event) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h2 className="text-xl font-bold text-muted-foreground">Event not found</h2>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background py-10">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl md:text-4xl font-bold mb-4">{event.title}</h1>
        <p className="text-gray-600 mb-6">{event.description}</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div>
            <h2 className="text-lg font-semibold mb-2">Date & Time</h2>
            <p>{event.date} | {event.time}</p>
          </div>
          <div>
            <h2 className="text-lg font-semibold mb-2">Location</h2>
            <p>{event.location}</p>
          </div>
          <div>
            <h2 className="text-lg font-semibold mb-2">College / Organization</h2>
            <p>{event.college}</p>
          </div>
          <div>
            <h2 className="text-lg font-semibold mb-2">Category</h2>
            <p>{event.category}</p>
          </div>
          <div>
            <h2 className="text-lg font-semibold mb-2">Attendees</h2>
            <p>{event.attendees} / {event.maxAttendees}</p>
          </div>
          <div>
            <h2 className="text-lg font-semibold mb-2">Registration Status</h2>
            <p className={event.registrationStatus === 'open' ? 'text-green-600' : 'text-red-600'}>
              {event.registrationStatus === 'open' ? 'Open' : 'Closed'}
            </p>
          </div>
        </div>

        <div className="mt-6">
          {event.registrationStatus === 'open' ? (
            <Button asChild className="px-6 py-3 text-lg">
  <a
    href={event.registrationLink}
    target="_blank"
    rel="noopener noreferrer"
  >
    Register Now
  </a>
</Button>

          ) : (
            <Button disabled className="px-6 py-3 text-lg">
              Registration Closed
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
