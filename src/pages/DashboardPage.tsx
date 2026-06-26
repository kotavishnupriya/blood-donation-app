import { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../lib/supabase';
import {
  Heart,
  Droplets,
  MapPin,
  Phone,
  Mail,
  Calendar,
  Activity,
  Loader2,
  AlertCircle,
} from 'lucide-react';

interface Donation {
  id: string;
  units: number;
  donation_date: string;
  request_id: string | null;
}

interface Request {
  id: string;
  patient_name: string;
  blood_group: string;
  units_required: number;
  hospital: string;
  city: string;
  status: string;
  created_at: string;
}

export default function DashboardPage() {
  const { user, profile } = useAuth();
  const [donations, setDonations] = useState<Donation[]>([]);
  const [requests, setRequests] = useState<Request[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    (async () => {
      const [{ data: dData }, { data: rData }] = await Promise.all([
        supabase.from('donations').select('*').eq('donor_id', user.id).order('created_at', { ascending: false }),
        supabase.from('blood_requests').select('*').eq('created_by', user.id).order('created_at', { ascending: false }),
      ]);

      setDonations((dData as Donation[]) || []);
      setRequests((rData as Request[]) || []);
      setLoading(false);
    })();
  }, [user]);

  if (!profile) {
    return (
      <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center bg-gray-50 dark:bg-gray-950">
        <Loader2 className="w-8 h-8 animate-spin text-red-600" />
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gray-50 dark:bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Profile Card */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 p-6 mb-8">
          <div className="flex flex-col md:flex-row md:items-center gap-6">
            <div className="w-20 h-20 bg-red-100 dark:bg-red-900/30 rounded-2xl flex items-center justify-center">
              <Heart className="w-10 h-10 text-red-600 dark:text-red-400" />
            </div>
            <div className="flex-1">
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{profile.name}</h1>
              <div className="flex flex-wrap gap-4 mt-3 text-sm text-gray-600 dark:text-gray-400">
                <span className="flex items-center gap-1.5">
                  <Mail className="w-4 h-4" /> {user?.email}
                </span>
                <span className="flex items-center gap-1.5">
                  <Phone className="w-4 h-4" /> {profile.phone}
                </span>
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-4 h-4" /> {profile.city}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="px-4 py-2 bg-red-600 text-white rounded-xl font-bold text-lg">
                {profile.blood_group}
              </span>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <div className="bg-white dark:bg-gray-900 rounded-xl p-5 border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-red-100 dark:bg-red-900/30 rounded-lg flex items-center justify-center">
                <Droplets className="w-5 h-5 text-red-600 dark:text-red-400" />
              </div>
              <div>
                <div className="text-2xl font-bold text-gray-900 dark:text-white">{donations.length}</div>
                <div className="text-sm text-gray-500 dark:text-gray-400">Total Donations</div>
              </div>
            </div>
          </div>
          <div className="bg-white dark:bg-gray-900 rounded-xl p-5 border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
                <Activity className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <div className="text-2xl font-bold text-gray-900 dark:text-white">
                  {donations.reduce((sum, d) => sum + d.units, 0)}
                </div>
                <div className="text-sm text-gray-500 dark:text-gray-400">Units Donated</div>
              </div>
            </div>
          </div>
          <div className="bg-white dark:bg-gray-900 rounded-xl p-5 border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-amber-100 dark:bg-amber-900/30 rounded-lg flex items-center justify-center">
                <Calendar className="w-5 h-5 text-amber-600 dark:text-amber-400" />
              </div>
              <div>
                <div className="text-2xl font-bold text-gray-900 dark:text-white">
                  {donations[0] ? new Date(donations[0].donation_date).toLocaleDateString() : 'N/A'}
                </div>
                <div className="text-sm text-gray-500 dark:text-gray-400">Last Donation</div>
              </div>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="w-8 h-8 animate-spin text-red-600" />
          </div>
        ) : (
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Donations */}
            <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-100 dark:border-gray-800">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                  <Droplets className="w-5 h-5 text-red-600" /> My Donations
                </h2>
              </div>
              <div className="divide-y divide-gray-100 dark:divide-gray-800">
                {donations.length === 0 ? (
                  <div className="px-6 py-8 text-center text-gray-500 dark:text-gray-400 flex flex-col items-center gap-2">
                    <AlertCircle className="w-8 h-8" />
                    <p>No donations recorded yet.</p>
                  </div>
                ) : (
                  donations.map((d) => (
                    <div key={d.id} className="px-6 py-4 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-red-100 dark:bg-red-900/30 rounded-lg flex items-center justify-center">
                          <Droplets className="w-4 h-4 text-red-600 dark:text-red-400" />
                        </div>
                        <div>
                          <div className="text-sm font-medium text-gray-900 dark:text-white">{d.units} unit(s)</div>
                          <div className="text-xs text-gray-500 dark:text-gray-400">
                            {new Date(d.donation_date).toLocaleDateString()}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Requests */}
            <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-100 dark:border-gray-800">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                  <Heart className="w-5 h-5 text-red-600" /> My Requests
                </h2>
              </div>
              <div className="divide-y divide-gray-100 dark:divide-gray-800">
                {requests.length === 0 ? (
                  <div className="px-6 py-8 text-center text-gray-500 dark:text-gray-400 flex flex-col items-center gap-2">
                    <AlertCircle className="w-8 h-8" />
                    <p>No blood requests posted yet.</p>
                  </div>
                ) : (
                  requests.map((r) => (
                    <div key={r.id} className="px-6 py-4">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm font-medium text-gray-900 dark:text-white">{r.patient_name}</span>
                        <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                          r.status === 'fulfilled'
                            ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300'
                            : 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300'
                        }`}>
                          {r.status}
                        </span>
                      </div>
                      <div className="text-xs text-gray-500 dark:text-gray-400">
                        {r.blood_group} &middot; {r.units_required} unit(s) &middot; {r.hospital} &middot; {r.city}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
