import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function Home() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('token');
    setIsLoggedIn(!!token);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-500 to-green-700">
      {/* Navigation */}
      <nav className="bg-black bg-opacity-50 p-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="text-white text-2xl font-bold">M-Pesa App</div>
          <div className="space-x-4">
            {isLoggedIn ? (
              <>
                <Link href="/dashboard" className="text-white hover:text-green-200">
                  Dashboard
                </Link>
                <button
                  onClick={() => {
                    localStorage.removeItem('token');
                    setIsLoggedIn(false);
                  }}
                  className="text-white hover:text-green-200"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link href="/login" className="text-white hover:text-green-200">
                  Login
                </Link>
                <Link href="/register" className="text-white hover:text-green-200">
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 py-20 text-center text-white">
        <h1 className="text-5xl font-bold mb-4">M-Pesa Payment App</h1>
        <p className="text-xl mb-8">Send and receive money easily with M-Pesa integration</p>
        
        {!isLoggedIn && (
          <div className="space-x-4">
            <Link
              href="/register"
              className="bg-white text-green-600 px-8 py-3 rounded-lg font-bold hover:bg-gray-200 inline-block"
            >
              Get Started
            </Link>
            <Link
              href="/login"
              className="bg-green-800 text-white px-8 py-3 rounded-lg font-bold hover:bg-green-900 inline-block"
            >
              Login
            </Link>
          </div>
        )}

        {isLoggedIn && (
          <Link
            href="/dashboard"
            className="bg-white text-green-600 px-8 py-3 rounded-lg font-bold hover:bg-gray-200 inline-block"
          >
            Go to Dashboard
          </Link>
        )}
      </div>

      {/* Features */}
      <div className="max-w-7xl mx-auto px-4 py-20">
        <h2 className="text-3xl font-bold text-white text-center mb-12">Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-lg shadow-lg">
            <div className="text-4xl mb-4">💳</div>
            <h3 className="text-xl font-bold mb-2">STK Push</h3>
            <p>Prompt users to enter M-Pesa PIN on their phones</p>
          </div>
          <div className="bg-white p-8 rounded-lg shadow-lg">
            <div className="text-4xl mb-4">📊</div>
            <h3 className="text-xl font-bold mb-2">Dashboard</h3>
            <p>Track all your transactions and account balance</p>
          </div>
          <div className="bg-white p-8 rounded-lg shadow-lg">
            <div className="text-4xl mb-4">🔒</div>
            <h3 className="text-xl font-bold mb-2">Secure</h3>
            <p>Your transactions are secured with encryption</p>
          </div>
        </div>
      </div>
    </div>
  );
}
