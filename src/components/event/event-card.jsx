import { Link } from "react-router-dom";

const EventCard = ({ event, action }) => {
  return (
    <div className="flex flex-col justify-between rounded-lg bg-white p-5 shadow-sm">
      {event.posterUrl ? (
        <img
          src={event.posterUrl}
          alt={event.title}
          className="mb-4 h-40 w-full rounded-lg object-cover"
        />
      ) : null}
      <div className="space-y-2">
        <h3 className="text-xl font-semibold text-slate-900">{event.title}</h3>
        <p className="text-sm text-slate-600">
          {new Date(event.date).toLocaleDateString()} \u2022 {event.location}
        </p>
        {event.category ? (
          <span className="inline-block rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
            {event.category}
          </span>
        ) : null}
        <p className="text-sm text-slate-600">
          {event.participants.length} / {event.capacity} seats filled
        </p>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <Link
          to={`/events/${event._id}`}
          className="rounded-md bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
        >
          View Details
        </Link>
        {action}
      </div>
    </div>
  );
};

export default EventCard;
