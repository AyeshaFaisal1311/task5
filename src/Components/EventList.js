import EventCard from "./EventCard";

export default function EventList() {
  return (
    <div className="bg-gray-200 min-h-screen py-12">
      <div className="max-w-5xl mx-auto space-y-6">

        <EventCard
          image="/one.jpg"
          title="Programming for everyone"
          date="May 12, 2021"
          address="Somerset 25, 12345 San Somewhere"
        />

        <EventCard
          image="/two.jpg"
          title="Networking for introverts"
          date="May 30, 2021"
          address="New Wall Street 5, New York"
        />

        <EventCard
          image="/three.jpg"
          title="Networking for extroverts"
          date="April 10, 2022"
          address="My Street 12, Broke City"
        />

      </div>
    </div>
  );
}
