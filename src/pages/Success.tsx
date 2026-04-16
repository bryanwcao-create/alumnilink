import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, QrCode } from 'lucide-react';
export default function Success() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4 font-sans">
      <div className="bg-white p-10 rounded-2xl shadow-sm border border-gray-100 max-w-md w-full text-center animate-in zoom-in-95 duration-500">
        <div className="w-20 h-20 bg-[#004085]/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-10 h-10 text-[#004085]" />
        </div>

        <h1 className="text-2xl font-bold text-gray-900 mb-2">认证申请已提交</h1>
        <p className="text-sm text-gray-500 mb-8">Application Submitted</p>

        <div className="bg-gray-50 rounded-lg p-6 mb-8 text-left border border-gray-100">
          <p className="text-sm text-gray-700 leading-relaxed mb-4">
            您的校友认证申请已成功提交！我们将在{' '}
            <span className="font-semibold text-gray-900">1-3个工作日内</span>{' '}
            完成审核。
          </p>
          <p className="text-sm text-gray-500 leading-relaxed">
            审核结果将通过邮件发送给您，请留意查收（请检查垃圾邮件箱）。通过后即可登录浏览校友平台，发起校友互联。
          </p>
        </div>

        <div className="border-t border-gray-100 pt-8 mb-8">
          <div className="inline-flex items-center justify-center w-40 h-40 bg-gray-100 rounded-xl border-2 border-dashed border-gray-300 mb-4">
            <div className="text-center text-gray-400">
              <QrCode className="w-8 h-8 mx-auto mb-2 opacity-50" />
              <span className="text-xs">二维码占位</span>
            </div>
          </div>
          <p className="text-sm font-medium text-gray-700">
            扫码添加校友小助手微信，了解更多校友服务
          </p>
        </div>

        <Link
          to="/"
          className="block w-full py-3 px-4 bg-[#004085] hover:bg-[#A52A4A] text-white font-medium rounded-md transition-colors">

          返回首页
        </Link>
      </div>
    </div>);

}