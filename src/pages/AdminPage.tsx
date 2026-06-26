import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import {
  Shield,
  Users,
  Droplets,
  AlertTriangle,
  Loader2,
  CheckCircle,
  XCircle,
  Activity,
  Trash2,
  Search,
  RefreshCw,
} from 'lucide-react';

import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';

interface Donor {
  id: string;
  name: string;
  phone: string;
  blood_group: string;
  city: string;
  created_at: string;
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

export default function AdminPage() {
  const { isAdmin, user } = useAuth();
  const navigate = useNavigate();

  const [donors, setDonors] = useState<Donor[]>([]);
  const [requests, setRequests] = useState<Request[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'donors' | 'requests'>('donors');
  const [search, setSearch] = useState('');

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    if (!isAdmin) {
      navigate('/dashboard');
      return;
    }

    fetchData();
  }, [isAdmin, user, navigate]);

  const fetchData = async () => {
    setLoading(true);

    const [{ data: dData }, { data: rData }] = await Promise.all([
      supabase.from('profiles').select('*').order('created_at', { ascending: false }),
      supabase.from('blood_requests').select('*').order('created_at', { ascending: false }),
    ]);

    setDonors(dData || []);
    setRequests(rData || []);
    setLoading(false);
  };

  const updateRequestStatus = async (id: string, status: string) => {
    await supabase.from('blood_requests').update({ status }).eq('id', id);
    fetchData();
  };

  const deleteDonor = async (id: string) => {
    await supabase.from('profiles').delete().eq('id', id);
    setDonors((prev) => prev.filter((d) => d.id !== id));
  };

  // ================= CHART DATA =================

  const statusData = [
    { name: 'Pending', value: requests.filter((r) => r.status === 'pending').length },
    { name: 'Fulfilled', value: requests.filter((r) => r.status === 'fulfilled').length },
    { name: 'Cancelled', value: requests.filter((r) => r.status === 'cancelled').length },
  ];

  const bloodGroupData = [
    { name: 'A+', value: requests.filter((r) => r.blood_group === 'A+').length },
    { name: 'A-', value: requests.filter((r) => r.blood_group === 'A-').length },
    { name: 'B+', value: requests.filter((r) => r.blood_group === 'B+').length },
    { name: 'B-', value: requests.filter((r) => r.blood_group === 'B-').length },
    { name: 'O+', value: requests.filter((r) => r.blood_group === 'O+').length },
    { name: 'O-', value: requests.filter((r) => r.blood_group === 'O-').length },
    { name: 'AB+', value: requests.filter((r) => r.blood_group === 'AB+').length },
    { name: 'AB-', value: requests.filter((r) => r.blood_group === 'AB-').length },
  ];

  const COLORS = ['#f43f5e', '#22c55e', '#f59e0b'];

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-red-600" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 p-6">

      {/* HEADER */}
      <div className="flex items-center gap-3 mb-6">
        <Shield className="text-red-600 w-8 h-8" />
        <div>
          <h1 className="text-2xl font-bold">Admin Dashboard</h1>
          <p className="text-sm text-gray-500">Manage system data</p>
        </div>
      </div>

      {/* STATS */}
      <div className="grid md:grid-cols-3 gap-4 mb-6">

        <div className="bg-white dark:bg-gray-900 p-4 rounded-xl border">
          <Users className="text-blue-600" />
          <h2 className="text-xl font-bold">{donors.length}</h2>
          <p className="text-sm text-gray-500">Donors</p>
        </div>

        <div className="bg-white dark:bg-gray-900 p-4 rounded-xl border">
          <Droplets className="text-red-600" />
          <h2 className="text-xl font-bold">{requests.length}</h2>
          <p className="text-sm text-gray-500">Requests</p>
        </div>

        <div className="bg-white dark:bg-gray-900 p-4 rounded-xl border">
          <AlertTriangle className="text-yellow-600" />
          <h2 className="text-xl font-bold">
            {requests.filter((r) => r.status === 'pending').length}
          </h2>
          <p className="text-sm text-gray-500">Pending</p>
        </div>

      </div>

      {/* CHARTS */}
      <div className="grid md:grid-cols-2 gap-6 mb-8">

        {/* PIE CHART */}
        <div className="bg-white dark:bg-gray-900 p-6 rounded-xl border">
          <h2 className="font-bold mb-4">Request Status Overview</h2>

          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={statusData} dataKey="value" nameKey="name" outerRadius={90} label>
                {statusData.map((_, index) => (
                  <Cell key={index} fill={COLORS[index]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* BAR CHART */}
        <div className="bg-white dark:bg-gray-900 p-6 rounded-xl border">
          <h2 className="font-bold mb-4">Blood Group Demand</h2>

          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={bloodGroupData}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" fill="#ef4444" />
            </BarChart>
          </ResponsiveContainer>
        </div>

      </div>

      {/* SEARCH */}
      <div className="flex justify-between mb-6">
        <input
          placeholder="Search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="px-4 py-2 border rounded-lg w-80 dark:bg-gray-900"
        />

        <button
          onClick={fetchData}
          className="flex items-center gap-2 bg-gray-900 text-white px-4 py-2 rounded-lg"
        >
          <RefreshCw className="w-4 h-4" />
          Refresh
        </button>
      </div>

      {/* TABS */}
      <div className="flex gap-2 mb-6">
        <button
          onClick={() => setActiveTab('donors')}
          className={`px-4 py-2 rounded-lg ${activeTab === 'donors' ? 'bg-red-600 text-white' : 'bg-white border'}`}
        >
          Donors
        </button>

        <button
          onClick={() => setActiveTab('requests')}
          className={`px-4 py-2 rounded-lg ${activeTab === 'requests' ? 'bg-red-600 text-white' : 'bg-white border'}`}
        >
          Requests
        </button>
      </div>

      {/* DONORS */}
      {activeTab === 'donors' && (
        <div className="bg-white dark:bg-gray-900 border rounded-xl overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-100 dark:bg-gray-800">
              <tr>
                <th className="p-3">Name</th>
                <th>Blood</th>
                <th>City</th>
                <th>Phone</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {donors
                .filter((d) =>
                  d.name?.toLowerCase().includes(search.toLowerCase()) ||
                  d.city?.toLowerCase().includes(search.toLowerCase())
                )
                .map((d) => (
                  <tr key={d.id} className="border-t">
                    <td className="p-3">{d.name}</td>
                    <td>{d.blood_group}</td>
                    <td>{d.city}</td>
                    <td>{d.phone}</td>
                    <td>
                      <button onClick={() => deleteDonor(d.id)} className="text-red-600 flex items-center gap-1">
                        <Trash2 className="w-4 h-4" />
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      )}

      {/* REQUESTS */}
      {activeTab === 'requests' && (
        <div className="bg-white dark:bg-gray-900 border rounded-xl overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-100 dark:bg-gray-800">
              <tr>
                <th>Patient</th>
                <th>Blood</th>
                <th>Units</th>
                <th>Hospital</th>
                <th>City</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {requests
                .filter((r) =>
                  r.patient_name?.toLowerCase().includes(search.toLowerCase()) ||
                  r.city?.toLowerCase().includes(search.toLowerCase())
                )
                .map((r) => (
                  <tr key={r.id} className="border-t">
                    <td className="p-3">{r.patient_name}</td>
                    <td>{r.blood_group}</td>
                    <td>{r.units_required}</td>
                    <td>{r.hospital}</td>
                    <td>{r.city}</td>
                    <td>{r.status}</td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      )}

    </div>
  );
}