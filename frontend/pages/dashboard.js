import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import axios from 'axios';

export default function Dashboard() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showPayment, setShowPayment] = useState(false);
  const [paymentData, setPaymentData] = useState({
    phone: '',
    amount: '',
    accountReference: 'Payment',
    description: 'M-Pesa Payment'
  });
  const [error, setError] = useState('');
  const [paymentLoading, setPaymentLoading] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/login');
      return;
    }

    fetchUserData(token);
    fetchTransactions(token);
  }, []);

  const fetchUserData = async (token) => {
    try {
      const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/auth/profile`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setUser(response.data.user);
    } catch (err) {
      console.error('Error fetching user data:', err);
    }
  };

  const fetchTransactions = async (token) => {
    try {
      const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/payments/transactions`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setTransactions(response.data.transactions);
    } catch (err) {
      console.error('Error fetching transactions:', err);
    } finally {
      setLoading(false);
    }
  };

  const handlePaymentChange = (e) => {
    setPaymentData({
      ...paymentData,
      [e.target.name]: e.target.value
    });
  };

  const handlePaymentSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setPaymentLoading(true);

    try {
      const token = localStorage.getItem('token');
      await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/payments/stk-push`, paymentData, {
        headers: { Authorization: `Bearer ${token}` }
      });

      setPaymentData({
        phone: '',
        amount: '',
        accountReference: 'Payment',
        description: 'M-Pesa Payment'
      });
      setShowPayment(false);
      fetchTransactions(token);
      alert('STK Push sent! Check your phone.');
    } catch (err) {
      setError(err.response?.data?.message || 'Payment failed');
    } finally {
      setPaymentLoading(false);
    }
  };

  if (loading) {
    return <div className="flex justify-center items-center h-screen">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Navigation */}
      <nav className="bg-green-600 text-white p-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="text-2xl font-bold">M-Pesa App</div>
          <button
            onClick={() => {
              localStorage.removeItem('token');
              router.push('/');
            }}
            className="bg-red-600 px-4 py-2 rounded hover:bg-red-700"
          >
            Logout
          </button>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto p-4">
        {/* User Info */}
        <div className="bg-white p-6 rounded-lg shadow mb-6">
          <h2 className="text-2xl font-bold mb-2">Welcome, {user?.name}</h2>
          <p className="text-gray-600">Email: {user?.email}</p>
          <p className="text-gray-600">Phone: {user?.phone}</p>
          <p className="text-xl font-bold text-green-600 mt-2">
            Account Balance: KES {user?.accountBalance?.toLocaleString()}
          </p>
        </div>

        {/* Payment Button */}
        <div className="mb-6">
          {!showPayment ? (
            <button
              onClick={() => setShowPayment(true)}
              className="bg-green-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-green-700"
            >
              Send Payment
            </button>
          ) : (
            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="text-xl font-bold mb-4">Initiate Payment</h3>
              
              {error && (
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
                  {error}
                </div>
              )}

              <form onSubmit={handlePaymentSubmit}>
                <div className="mb-4">
                  <label className="block text-gray-700 font-bold mb-2">Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    value={paymentData.phone}
                    onChange={handlePaymentChange}
                    placeholder="254712345678"
                    className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-green-500"
                    required
                  />
                </div>

                <div className="mb-4">
                  <label className="block text-gray-700 font-bold mb-2">Amount (KES)</label>
                  <input
                    type="number"
                    name="amount"
                    value={paymentData.amount}
                    onChange={handlePaymentChange}
                    placeholder="100"
                    className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-green-500"
                    required
                  />
                </div>

                <div className="mb-4">
                  <label className="block text-gray-700 font-bold mb-2">Account Reference</label>
                  <input
                    type="text"
                    name="accountReference"
                    value={paymentData.accountReference}
                    onChange={handlePaymentChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-green-500"
                  />
                </div>

                <div className="flex space-x-4">
                  <button
                    type="submit"
                    disabled={paymentLoading}
                    className="bg-green-600 text-white px-6 py-2 rounded font-bold hover:bg-green-700 disabled:opacity-50"
                  >
                    {paymentLoading ? 'Processing...' : 'Send STK'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowPayment(false)}
                    className="bg-gray-600 text-white px-6 py-2 rounded font-bold hover:bg-gray-700"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>

        {/* Transactions */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-xl font-bold mb-4">Recent Transactions</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-200">
                <tr>
                  <th className="px-4 py-2 text-left">Date</th>
                  <th className="px-4 py-2 text-left">Type</th>
                  <th className="px-4 py-2 text-left">Amount</th>
                  <th className="px-4 py-2 text-left">Phone</th>
                  <th className="px-4 py-2 text-left">Status</th>
                </tr>
              </thead>
              <tbody>
                {transactions.length > 0 ? (
                  transactions.map((transaction) => (
                    <tr key={transaction._id} className="border-b hover:bg-gray-50">
                      <td className="px-4 py-2">{
                        new Date(transaction.timestamp).toLocaleDateString()
                      }</td>
                      <td className="px-4 py-2">{transaction.type}</td>
                      <td className="px-4 py-2">KES {transaction.amount}</td>
                      <td className="px-4 py-2">{transaction.phone}</td>
                      <td className="px-4 py-2">
                        <span className={`px-3 py-1 rounded text-white ${
                          transaction.status === 'success' ? 'bg-green-600' :
                          transaction.status === 'failed' ? 'bg-red-600' :
                          'bg-yellow-600'
                        }`}>
                          {transaction.status.toUpperCase()}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="px-4 py-2 text-center text-gray-600">
                      No transactions yet
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
