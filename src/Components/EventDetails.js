export default function EventDetails() {
  return (
    <div className="bg-gray-200 min-h-screen">
      <div className="bg-teal-500 py-12 text-center">
        <h2 className="text-white text-3xl pb-6 font-semibold">
          Programming for everyone
        </h2>
      </div>

      <div className="max-w-4xl mx-auto bg-[#2f3e4e] rounded-lg shadow-lg flex items-center gap-8 p-8 -mt-16">
        <img
          src="/one.jpg"
          className="w-40 h-40 rounded-full object-cover border-4 border-white"
        />

        <div className="text-teal-400 space-y-3">
          <p>2021-05-12</p>
          <p>Somestreet 25, 12345 San Somewhereo</p>
        </div>
      </div>

      <p className="max-w-3xl mx-auto text-center text-gray-700 mt-10 px-6">
        Everyone can learn to code! Yes, everyone! In this live event, we are going
        to go through all the key basics and get you started with programming as
        well.
      </p>
    </div>
  );
}
