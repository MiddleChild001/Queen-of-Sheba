export default function ContactPage(){
  return (
    <section className="container mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold mb-6">GET IN TOUCH</h1>
      <form className="max-w-2xl space-y-4 text-gray-300">
        <div>
          <label className="block text-sm">Full Name</label>
          <input className="w-full bg-card p-2 rounded" />
        </div>
        <div>
          <label className="block text-sm">Email</label>
          <input className="w-full bg-card p-2 rounded" />
        </div>
        <div>
          <label className="block text-sm">Phone Number</label>
          <input className="w-full bg-card p-2 rounded" />
        </div>
        <div>
          <label className="block text-sm">Inquiry Type</label>
          <select className="w-full bg-card p-2 rounded">
            <option>General Inquiry</option>
            <option>Large Group Reservation</option>
            <option>Coffee Ceremony Request</option>
          </select>
        </div>
        <div>
          <label className="block text-sm">Message</label>
          <textarea className="w-full bg-card p-2 rounded" rows="5"></textarea>
        </div>
        <button className="bg-primary text-black px-4 py-2 rounded-full">Send Message</button>
      </form>
    </section>
  )
}
