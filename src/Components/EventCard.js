export default function EventCard({ image, title, date, address }) {
  return (
    <div className="bg-white rounded-md shadow flex overflow-hidden">
      <img src={image} className="w-60 h-36 object-cover" />

      <div className="p-5 flex-1">
        <h3 className="font-bold text-black">{title}</h3>
        <p className="text-sm text-black">{date}</p>
        <p className="text-sm text-black mt-1">{address}</p>

        <button className="mt-3 bg-green-500 text-white px-4 py-1 rounded text-sm">
          Explore Event
        </button>
      </div>
    </div>
  );
}
