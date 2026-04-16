import React from 'react';
import Navbar from '../components/Navbar';
import { Link } from 'react-router-dom';
import { Clock } from 'lucide-react';
export default function Dashboard() {
  return (
    <div className="min-h-screen bg-[#004085] font-sans text-white flex flex-col">
      <Navbar theme="dark" />

      <main className="flex-grow flex items-center justify-center p-4">
        <div className="max-w-md w-full text-center">
          <div className="w-20 h-20 bg-[#E86B25]/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <Clock className="w-10 h-10 text-[#E86B25]" />
          </div>

          <h1 className="text-3xl font-bold mb-4">认证审核中</h1>

          <p className="text-white/70 mb-8 leading-relaxed">
            您的校友认证正在审核中。通过后即可解锁校友中心全部功能，
            享受更多校友服务和资源对接。
          </p>

          <Link
            to="/"
            className="inline-flex items-center justify-center px-8 py-3 bg-white hover:bg-gray-100 text-[#004085] font-medium rounded-md transition-colors">

            返回首页
          </Link>
        </div>
      </main>
    </div>);

}