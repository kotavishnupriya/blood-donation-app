import { Link } from 'react-router-dom';
import {
  Heart,
  Droplets,
  Search,
  Users,
  Activity,
  ArrowRight,
  ShieldCheck,
  Clock,
  Sparkles,
} from 'lucide-react';

export default function HomePage() {
  const stats = [
    { label: 'Registered Donors', value: '12,000+', icon: Users },
    { label: 'Lives Saved', value: '45,000+', icon: Heart },
    { label: 'Cities Covered', value: '350+', icon: Activity },
    { label: 'Active Requests', value: '180+', icon: Droplets },
  ];

  const features = [
    {
      icon: Search,
      title: 'Find Donors',
      description: 'Search donors instantly by blood group & location.',
      img: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b',
    },
    {
      icon: Droplets,
      title: 'Request Blood',
      description: 'Post emergency blood requests in seconds.',
      img: 'https://images.unsplash.com/photo-1579154204601-01588f351e67',
    },
    {
      icon: ShieldCheck,
      title: 'Verified Network',
      description: 'All donors are verified for safe donation.',
      img: 'https://images.unsplash.com/photo-1584362917165-526a968579e8',
    },
    {
      icon: Clock,
      title: '24/7 Emergency',
      description: 'Always active life-saving support system.',
      img: 'https://images.unsplash.com/photo-1586773860418-d37222d8fce3',
    },
  ];

  return (
    <div className="bg-white dark:bg-gray-950">

      {/* HERO SECTION */}
      <section className="relative overflow-hidden">

        <div className="absolute inset-0 bg-gradient-to-br from-red-50 via-white to-pink-50 dark:from-gray-900 dark:to-black" />

        <div className="absolute top-10 left-10 w-72 h-72 bg-red-400 opacity-20 blur-3xl rounded-full" />
        <div className="absolute bottom-10 right-10 w-72 h-72 bg-pink-400 opacity-20 blur-3xl rounded-full" />

        <div className="relative max-w-7xl mx-auto px-6 py-28 grid lg:grid-cols-2 gap-12 items-center">

          {/* LEFT */}
          <div>

            <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-red-100 text-red-600 text-sm mb-6">
              <Sparkles className="w-4 h-4" />
              Trusted Blood Donation Network
            </div>

            <h1 className="text-5xl font-extrabold leading-tight">
              Donate Blood <br />
              <span className="text-red-600">Save Lives Instantly</span>
            </h1>

            <p className="mt-6 text-gray-600 dark:text-gray-300 text-lg max-w-xl">
              A modern platform connecting donors and patients in real-time during emergencies.
            </p>

            <div className="mt-8 flex gap-4 flex-wrap">
              <Link
                to="/register"
                className="px-6 py-3 bg-red-600 text-white rounded-xl font-semibold hover:bg-red-700 flex items-center gap-2"
              >
                Become a Donor <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                to="/search"
                className="px-6 py-3 border rounded-xl font-semibold"
              >
                Find Donors
              </Link>
            </div>

          </div>

          {/* RIGHT IMAGE HERO */}
          <div className="flex justify-center">
            <div className="relative">

              <div className="absolute -top-8 -right-8 w-72 h-72 bg-red-500 opacity-20 blur-3xl rounded-full" />

              <img
                src="https://images.unsplash.com/photo-1581594693702-fbdc51b2763b"
                alt="Blood donation"
                className="rounded-3xl shadow-2xl w-[420px] object-cover"
              />
            </div>
          </div>

        </div>
      </section>

      {/* STATS */}
      <section className="py-16 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 px-6">

          {stats.map((s) => {
            const Icon = s.icon;
            return (
              <div
                key={s.label}
                className="bg-white dark:bg-gray-800 rounded-2xl p-6 text-center shadow hover:shadow-xl transition"
              >
                <Icon className="w-6 h-6 mx-auto text-red-600 mb-3" />
                <h2 className="text-2xl font-bold">{s.value}</h2>
                <p className="text-sm text-gray-500">{s.label}</p>
              </div>
            );
          })}

        </div>
      </section>

      {/* FEATURES WITH IMAGES */}
      <section className="py-20 max-w-6xl mx-auto px-6">

        <h2 className="text-3xl font-bold text-center mb-12">
          Why People Trust Us
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

          {features.map((f) => {
            const Icon = f.icon;
            return (
              <div
                key={f.title}
                className="bg-white dark:bg-gray-900 rounded-2xl overflow-hidden shadow-lg hover:-translate-y-2 transition"
              >

                {/* IMAGE */}
                <img
                  src={f.img}
                  className="h-40 w-full object-cover"
                />

                {/* CONTENT */}
                <div className="p-5">
                  <Icon className="text-red-600 w-6 h-6 mb-3" />
                  <h3 className="font-semibold text-lg">{f.title}</h3>
                  <p className="text-sm text-gray-500 mt-2">{f.description}</p>
                </div>

              </div>
            );
          })}

        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-red-600 to-red-700 text-white py-20 text-center">

        <h2 className="text-4xl font-bold">Every Drop Counts ❤️</h2>

        <p className="mt-4 text-red-100">
          Join thousands of donors saving lives every day.
        </p>

        <div className="mt-8 flex justify-center gap-4 flex-wrap">
          <Link to="/register" className="px-6 py-3 bg-white text-red-600 rounded-xl font-semibold">
            Become Donor
          </Link>

          <Link to="/request" className="px-6 py-3 border border-white rounded-xl font-semibold">
            Request Blood
          </Link>
        </div>

      </section>

    </div>
  );
}