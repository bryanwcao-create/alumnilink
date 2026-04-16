import React from 'react';
import Navbar from '../components/Navbar';
import { Link } from 'react-router-dom';
import { Clock } from 'lucide-react';
export default function Dashboard() {
  return (
    <div className="min-h-screen bg-[#131E29] font-sans text-white flex flex-col">
      <Navbar theme="dark" />

      <main className="flex-grow flex items-center justify-center p-4">
        <div className="max-w-md w-full text-center">
          <div className="w-20 h-20 bg-yellow-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <Clock className="w-10 h-10 text-yellow-500" />
          </div>

          <h1 className="text-3xl font-bold mb-4">申请审核中</h1>

          <p className="text-gray-400 mb-8 leading-relaxed">
            您的申请正在审核中。通过后即可解锁会员中心全部功能，预计 48
            小时内完成。
          </p>

          <Link
            to="/"
            className="inline-flex items-center justify-center px-8 py-3 bg-gray-800 hover:bg-gray-700 text-white font-medium rounded-md transition-colors border border-gray-700">
            
            返回首页
          </Link>
        </div>
      </main>
    </div>);

}