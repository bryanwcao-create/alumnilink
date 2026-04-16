import React from 'react';
import Navbar from '../components/Navbar';
import { Link } from 'react-router-dom';
import { Clock } from 'lucide-react';
export default function Dashboard() {
  return (
    <div className="min-h-screen bg-[#004085] font-sans text-white flex flex-col">
      <Navbar theme="dark" />

      <main className="flex-grow flex items-center justify-center p-4">
        <div className="max-w-md w-full text-center px-4">
          <div className="w-16 h-16 md:w-20 md:h-20 bg-[#E86B25]/10 rounded-full flex items-center justify-center mx-auto mb-4 md:mb-6">
            <Clock className="w-8 h-8 md:w-10 md:h-10 text-[#E86B25]" />
          </div>

          <h1 className="text-2xl md:text-3xl font-bold mb-3 md:mb-4">认证审核中</h1>

          <p className="text-white/70 mb-6 md:mb-8 leading-relaxed">
            您的校友认证正在审核中。通过后即可解锁校友中心全部功能，
            享受更多校友服务和资源对接。
          </p>

          <Link
            to="/"
            className="inline-flex items-center justify-center px-6 md:px-8 py-3 bg-white hover:bg-gray-100 text-[#004085] font-medium rounded-md transition-colors">

            返回首页
          </Link>
        </div>
      </main>
    </div>);

}