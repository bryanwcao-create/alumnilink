import React from 'react';
import Navbar from '../components/Navbar';
import { GraduationCap, Users, Globe, Award } from 'lucide-react';
export default function About() {
  return (
    <div className="min-h-screen bg-white font-sans text-gray-900">
      <Navbar theme="light" />

      <main className="max-w-3xl mx-auto px-4 md:px-8 py-12 md:py-20">
        <p className="text-xs font-bold tracking-widest text-gray-500 uppercase mb-4 text-center">
          About
        </p>
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8 md:mb-12 text-center leading-tight">
          百年学府，商学重镇
          <br />
          复旦管院，与你同行
        </h1>

        <div className="prose prose-lg prose-gray mx-auto">
          <p className="text-gray-600 leading-relaxed mb-6">
            复旦大学管理学院自<span className="font-semibold">1917年</span>创设商科以来，已走过百余年历程。
            作为中国顶尖商学院之一，我们始终致力于培养具有国际视野、创新精神和领导力的商业人才。
          </p>

          <p className="text-gray-600 leading-relaxed mb-6">
            无论你是毕业于本科、硕士、MBA、EMBA还是MPAcc，
            <strong>每一位管院学子都是这个大家庭的重要成员。</strong>
            校友们遍布全球各地，在各行各业发挥着重要作用。
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6 my-8 md:my-12">
            <div className="text-center p-6 bg-gray-50 rounded-xl">
              <GraduationCap className="w-10 h-10 text-[#004085] mx-auto mb-3" />
              <div className="text-2xl font-bold text-gray-900">1917</div>
              <div className="text-sm text-gray-500">创院历史</div>
            </div>
            <div className="text-center p-6 bg-gray-50 rounded-xl">
              <Users className="w-10 h-10 text-[#004085] mx-auto mb-3" />
              <div className="text-2xl font-bold text-gray-900">10万+</div>
              <div className="text-sm text-gray-500">校友会员</div>
            </div>
            <div className="text-center p-6 bg-gray-50 rounded-xl">
              <Globe className="w-10 h-10 text-[#004085] mx-auto mb-3" />
              <div className="text-2xl font-bold text-gray-900">30+</div>
              <div className="text-sm text-gray-500">全球城市</div>
            </div>
            <div className="text-center p-6 bg-gray-50 rounded-xl">
              <Award className="w-10 h-10 text-[#004085] mx-auto mb-3" />
              <div className="text-2xl font-bold text-gray-900">顶尖</div>
              <div className="text-sm text-gray-500">商学院排名</div>
            </div>
          </div>

          <blockquote className="border-l-4 border-[#E86B25] pl-6 py-2 my-8 bg-[#E86B25]/5 italic text-gray-700">
            "这里的每一位校友，都承载着'博学而笃志，切问而近思'的校训精神。我们希望通过校友平台，
            让这种精神代代相传，让每一位管院人都能找到属于自己的归属。"
          </blockquote>

          <p className="text-gray-600 leading-relaxed mb-6">
            复旦管院校友中心平台旨在为广大校友提供：
          </p>

          <ul className="list-disc pl-6 text-gray-600 leading-relaxed space-y-2 mb-6">
            <li>校友信息检索与互联互通</li>
            <li>商业资源与需求的精准对接</li>
            <li>校友活动信息发布与参与</li>
            <li>校友企业展示与合作机会</li>
            <li>终身学习与职业发展支持</li>
          </ul>

          <div className="bg-gray-50 p-8 rounded-xl mt-12 mb-8 border border-gray-100">
            <h3 className="text-xl font-bold mb-4">我们的使命</h3>
            <p className="text-gray-600 leading-relaxed">
              搭建校友之间、校友与学院之间的沟通桥梁，
              打造资源共享、合作共赢的校友生态圈。
              无论你身在何处，复旦管院永远是你的坚实后盾。
            </p>
          </div>

          <p className="text-center text-gray-500 mt-12">
            —— 复旦大学管理学院校友中心
          </p>
        </div>
      </main>
    </div>);

}