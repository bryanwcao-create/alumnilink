import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Users,
  CheckCircle2,
  X,
  QrCode
} from 'lucide-react';
import Navbar from '../components/Navbar';
import wechatQR from '../wechat-qr.jpg';

export default function Home() {
  const [showQRModal, setShowQRModal] = useState(false);

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans">
      <Navbar theme="light" />

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-20 grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16 items-center">
        {/* Left Content */}
        <div className="space-y-6 md:space-y-8">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-gray-100 border border-gray-200 text-sm text-gray-600">
            <span className="w-2 h-2 rounded-full bg-[#E86B25]"></span>
            <span>复旦大学管理学院官方平台</span>
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight tracking-tight text-gray-900">
            复旦管院
            <br />
            <span className="text-[#004085]">校友之家</span>
          </h1>

          <div className="space-y-4 text-base md:text-lg text-gray-600 max-w-lg">
            <p>连接你我，共创未来</p>
            <p>
              30秒填表，即可浏览复旦管院校友资源。直接看到联系方式，精准匹配，发起合作。
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-3 sm:space-y-0 sm:space-x-4 pt-4">
            <Link
              to="/apply"
              className="inline-flex items-center justify-center px-6 md:px-8 py-3 md:py-4 bg-[#004085] hover:bg-[#003366] text-white font-bold rounded-md transition-colors text-base md:text-lg">

              立即加入 <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
            <button
              onClick={() => setShowQRModal(true)}
              className="inline-flex items-center justify-center px-6 md:px-8 py-3 md:py-4 bg-white hover:bg-gray-50 text-gray-700 font-medium rounded-md transition-colors border border-gray-300 text-base md:text-lg">

              <Users className="mr-2 w-5 h-5" /> 加入校友群
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-4 md:space-x-6 text-sm text-gray-500 pt-4 md:pt-8">
            <div className="flex items-center">
              <CheckCircle2 className="w-4 h-4 mr-1 text-green-500" /> 连结 30+ 城市
            </div>
            <div className="flex items-center">
              <CheckCircle2 className="w-4 h-4 mr-1 text-green-500" /> 覆盖 10+ 行业
            </div>
            <div className="flex items-center">
              <CheckCircle2 className="w-4 h-4 mr-1 text-green-500" /> AI 智能匹配
            </div>
          </div>
        </div>

        {/* Right Content - Testimonial Cards */}
        <div className="relative w-full max-w-lg mx-auto lg:ml-auto">
          <div className="absolute inset-0 bg-gradient-to-tr from-[#004085]/10 to-transparent rounded-3xl blur-3xl"></div>
          <div className="relative flex flex-col space-y-3 md:space-y-4">
            {/* Main Highlight Card */}
            <div className="bg-white p-4 md:p-6 rounded-2xl border border-gray-200 shadow-xl">
              <div className="flex items-start space-x-3 md:space-x-4">
                <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-gradient-to-br from-[#004085] to-[#0056B3] flex items-center justify-center text-white font-bold text-xl flex-shrink-0">
                  L
                </div>
                <div className="pt-1">
                  <div className="flex items-center space-x-2 mb-1 md:mb-2">
                    <span className="font-bold text-gray-900 text-lg">李明</span>
                    <span className="text-sm text-gray-500">
                      · MBA 1999级
                    </span>
                  </div>
                  <p className="text-gray-600 text-sm md:text-[15px] leading-relaxed line-clamp-2 md:line-clamp-none">
                    "复旦管院的学习经历让我受益终身。现在希望通过校友平台，
                    与更多学弟学妹们建立联系，共同探讨商业发展机会。"
                  </p>
                </div>
              </div>
            </div>

            {/* Smaller Cards - 减少偏移量 */}
            <div className="bg-white p-4 md:p-5 rounded-2xl border border-gray-200 shadow-lg ml-4 md:ml-8">
              <div className="flex items-center space-x-3 md:space-x-4">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-gradient-to-br from-[#1E3A8A] to-[#3B82F6] flex items-center justify-center text-white font-bold text-lg md:text-xl flex-shrink-0">
                  W
                </div>
                <div>
                  <div className="flex items-center space-x-2 mb-1">
                    <span className="font-bold text-gray-900 text-base md:text-lg">王芳</span>
                    <span className="text-sm text-gray-500">
                      · EMBA 2005级
                    </span>
                  </div>
                  <p className="text-gray-500 text-sm line-clamp-1">
                    从事金融投资多年，希望借助校友平台找到志同道合的伙伴...
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white p-4 md:p-5 rounded-2xl border border-gray-200 shadow-lg ml-8 md:ml-16">
              <div className="flex items-center space-x-3 md:space-x-4">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-gradient-to-br from-[#059669] to-[#10B981] flex items-center justify-center text-white font-bold text-lg md:text-xl flex-shrink-0">
                  Z
                </div>
                <div>
                  <div className="flex items-center space-x-2 mb-1">
                    <span className="font-bold text-gray-900 text-base md:text-lg">
                      张伟
                    </span>
                    <span className="text-sm text-gray-500">
                      · 本科 2008级
                    </span>
                  </div>
                  <p className="text-gray-500 text-sm line-clamp-1">
                    创业中，希望对接更多校友资源，寻找合适的合伙人...
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white p-4 md:p-5 rounded-2xl border border-gray-200 shadow-lg ml-12 md:ml-24">
              <div className="flex items-center space-x-3 md:space-x-4">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-gradient-to-br from-[#D97706] to-[#F59E0B] flex items-center justify-center text-white font-bold text-lg md:text-xl flex-shrink-0">
                  C
                </div>
                <div>
                  <div className="flex items-center space-x-2 mb-1">
                    <span className="font-bold text-gray-900 text-base md:text-lg">陈静</span>
                    <span className="text-sm text-gray-500">
                      · MPAcc 2015级
                    </span>
                  </div>
                  <p className="text-gray-500 text-sm line-clamp-1">
                    四大咨询背景，寻找行业前辈指导职业发展方向...
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* QR Code Modal */}
      {showQRModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-in fade-in duration-200 p-4">
          <div className="bg-white rounded-2xl p-6 md:p-8 max-w-sm w-full mx-4 relative shadow-2xl animate-in zoom-in-95 duration-200">
            <button
              onClick={() => setShowQRModal(false)}
              className="absolute top-3 md:top-4 right-3 md:right-4 text-gray-400 hover:text-gray-600 transition-colors p-1">

              <X className="w-5 h-5 md:w-6 md:h-6" />
            </button>

            <div className="text-center">
              <div className="w-14 h-14 md:w-16 md:h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-7 h-7 md:w-8 md:h-8 text-green-600" />
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-2">
                加入校友群
              </h3>
              <p className="text-sm text-gray-500 mb-6 md:mb-8">
                扫码添加校友小助手微信，拉您进入复旦管院校友大家庭，
                先人一步结识优质伙伴。
              </p>

              <div className="bg-gray-50 p-4 md:p-6 rounded-xl border border-gray-100 inline-block mb-4 md:mb-6">
                <img
                  src={wechatQR}
                  alt="微信二维码"
                  className="w-32 h-32 md:w-48 md:h-48 object-contain"
                />
              </div>

              <p className="text-xs text-gray-400">微信号: fudanalumni</p>
            </div>
          </div>
        </div>
      )}
    </div>);
}