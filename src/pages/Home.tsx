import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  MessageSquare,
  Briefcase,
  Users,
  CheckCircle2,
  X,
  QrCode,
  GraduationCap,
  Building,
  Globe,
  Award } from
'lucide-react';
import Navbar from '../components/Navbar';
export default function Home() {
  const [showQRModal, setShowQRModal] = useState(false);
  return (
    <div className="min-h-screen bg-[#8B1E3F] text-white font-sans selection:bg-red-500 selection:text-white relative">
      <Navbar theme="dark" />

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-8 py-20 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Left Content */}
        <div className="space-y-8">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-sm text-white/80">
            <span className="w-2 h-2 rounded-full bg-red-400"></span>
            <span>复旦大学管理学院官方平台</span>
          </div>

          <h1 className="text-6xl md:text-7xl font-bold leading-tight tracking-tight">
            复旦管院
            <br />
            <span className="text-red-400">校友之家</span>
          </h1>

          <div className="space-y-4 text-lg text-white/70 max-w-lg">
            <p>连接你我，共创未来</p>
            <p>
              这里是复旦管院校友的专属平台。了解校友动态、对接商业资源、参与校友活动，
              共同书写管院人的精彩篇章。
            </p>
          </div>

          <div className="flex items-center space-x-4 pt-4">
            <Link
              to="/apply"
              className="inline-flex items-center justify-center px-8 py-4 bg-white hover:bg-gray-100 text-[#8B1E3F] font-bold rounded-md transition-colors text-lg">

              立即加入 <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
            <button
              onClick={() => setShowQRModal(true)}
              className="inline-flex items-center justify-center px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-medium rounded-md transition-colors border border-white/20 text-lg">

              <Users className="mr-2 w-5 h-5" /> 加入校友群
            </button>
          </div>

          <div className="flex items-center space-x-6 text-sm text-white/50 pt-8">
            <div className="flex items-center">
              <CheckCircle2 className="w-4 h-4 mr-1 text-red-400" /> 覆盖全球
              30+ 城市
            </div>
            <div className="flex items-center">
              <CheckCircle2 className="w-4 h-4 mr-1 text-red-400" /> 10万+
              校友会员
            </div>
            <div className="flex items-center">
              <CheckCircle2 className="w-4 h-4 mr-1 text-red-400" /> 丰富的
              校友活动
            </div>
          </div>
        </div>

        {/* Right Content - Testimonial Cards */}
        <div className="relative w-full max-w-lg ml-auto">
          <div className="absolute inset-0 bg-gradient-to-tr from-red-500/20 to-transparent rounded-3xl blur-3xl"></div>
          <div className="relative flex flex-col space-y-4">
            {/* Main Highlight Card */}
            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl border border-white/20 shadow-xl">
              <div className="flex items-start space-x-4">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#8B1E3F] to-[#A52A4A] flex items-center justify-center text-white font-bold text-2xl flex-shrink-0">
                  L
                </div>
                <div className="pt-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <span className="font-bold text-white text-xl">李明</span>
                    <span className="text-sm text-white/60">
                      · MBA 1999级
                    </span>
                  </div>
                  <p className="text-white/80 text-[15px] leading-relaxed">
                    "复旦管院的学习经历让我受益终身。现在希望通过校友平台，
                    与更多学弟学妹们建立联系，共同探讨商业发展机会。"
                  </p>
                </div>
              </div>
            </div>

            {/* Smaller Cards */}
            <div className="bg-white/10 backdrop-blur-sm p-5 rounded-2xl border border-white/20 shadow-lg ml-8">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#1E3A8A] to-[#3B82F6] flex items-center justify-center text-white font-bold text-xl flex-shrink-0">
                  W
                </div>
                <div>
                  <div className="flex items-center space-x-2 mb-1">
                    <span className="font-bold text-white text-lg">王芳</span>
                    <span className="text-sm text-white/60">
                      · EMBA 2005级
                    </span>
                  </div>
                  <p className="text-white/60 text-sm">
                    从事金融投资多年，希望借助校友平台找到志同道合的伙伴...
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-sm p-5 rounded-2xl border border-white/20 shadow-lg ml-16">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#059669] to-[#10B981] flex items-center justify-center text-white font-bold text-xl flex-shrink-0">
                  Z
                </div>
                <div>
                  <div className="flex items-center space-x-2 mb-1">
                    <span className="font-bold text-white text-lg">
                      张伟
                    </span>
                    <span className="text-sm text-white/60">
                      · 本科 2008级
                    </span>
                  </div>
                  <p className="text-white/60 text-sm">
                    创业中，希望对接更多校友资源，寻找合适的合伙人...
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-sm p-5 rounded-2xl border border-white/20 shadow-lg ml-24">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#D97706] to-[#F59E0B] flex items-center justify-center text-white font-bold text-xl flex-shrink-0">
                  C
                </div>
                <div>
                  <div className="flex items-center space-x-2 mb-1">
                    <span className="font-bold text-white text-lg">陈静</span>
                    <span className="text-sm text-white/60">
                      · MPAcc 2015级
                    </span>
                  </div>
                  <p className="text-white/60 text-sm">
                    四大咨询背景，寻找行业前辈指导职业发展方向...
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* QR Code Modal */}
      {showQRModal &&
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl p-8 max-w-sm w-full mx-4 relative shadow-2xl animate-in zoom-in-95 duration-200">
            <button
            onClick={() => setShowQRModal(false)}
            className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors">

              <X className="w-6 h-6" />
            </button>

            <div className="text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-red-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                加入校友群
              </h3>
              <p className="text-sm text-gray-500 mb-8">
                扫码添加校友小助手微信，拉您进入复旦管院校友大家庭，
                第一时间获取校友资讯和活动信息。
              </p>

              <div className="bg-gray-50 p-6 rounded-xl border border-gray-100 inline-block mb-6">
                <QrCode className="w-48 h-48 text-gray-800" />
              </div>

              <p className="text-xs text-gray-400">微信号: fudanalumni</p>
            </div>
          </div>
        </div>
      </div>
    );

}