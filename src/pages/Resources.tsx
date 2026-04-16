import React from 'react';
import Navbar from '../components/Navbar';
import { MapPin, Eye, Lock, Users } from 'lucide-react';
const CATEGORIES = [
'全部',
'创业项目',
'投资机会',
'合作需求',
'人才招聘',
'场地资源',
'其他'];

const MOCK_PROJECTS = [
{
  id: 1,
  title: '某消费品牌寻求融资及渠道合作',
  desc: '新兴消费品牌，主打健康零食，已在天猫、抖音建立稳定渠道，年GMV过亿。寻求5000万人民币融资用于新品研发和渠道扩张。',
  tags: ['消费', '融资', '上海'],
  location: '上海',
  views: 342,
  locked: true,
  author: 'MBA 2018级'
},
{
  id: 2,
  title: 'AI教育项目寻找技术合伙人',
  desc: '针对K12的AI个性化学习产品，已完成MVP验证，获得天使轮融资。现寻找有技术背景的合伙人加入，共同打造下一代教育科技产品。',
  tags: ['教育科技', '创业', '北京'],
  location: '北京',
  views: 512,
  locked: true,
  author: '本科 2020级'
},
{
  id: 3,
  title: '某医疗器械企业寻求全国经销商',
  desc: '专注于康复医疗器械，国家高新技术企业，拥有多项专利。现寻求全国各地经销商合作，提供完善的培训和市场支持。',
  tags: ['医疗', '招商', '全国'],
  location: '全国',
  views: 289,
  locked: true,
  author: 'EMBA 2015级'
},
{
  id: 4,
  title: '新能源项目寻找战略投资者',
  desc: '氢能产业链项目，已完成A轮融资，估值3亿。重点布局氢燃料电池系统研发，寻求有产业背景的战略投资者。',
  tags: ['新能源', '融资', '苏州'],
  location: '苏州',
  views: 890,
  locked: true,
  author: 'MBA 2012级'
},
{
  id: 5,
  title: '知名咨询公司寻猎高级顾问',
  desc: '全球top咨询公司寻猎具有战略、数字化咨询经验的高级顾问。要求5年以上咨询经验，985/211背景优先。',
  tags: ['招聘', '咨询', '上海'],
  location: '上海',
  views: 156,
  locked: false,
  author: '硕士 2019级'
},
{
  id: 6,
  title: '联合办公空间寻求优质创业项目入驻',
  desc: '位于上海核心商圈的联合办公空间，配套完善，氛围优良。现寻求优质早期创业项目入驻，提供优惠的办公租金和创业服务。',
  tags: ['场地', '创业', '上海'],
  location: '上海',
  views: 421,
  locked: false,
  author: 'MPAcc 2017级'
}];

export default function Resources() {
  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900">
      <Navbar theme="light" />

      <main className="max-w-7xl mx-auto px-4 md:px-8 py-8 md:py-12">
        <div className="mb-8 md:mb-12">
          <p className="text-xs font-bold tracking-widest text-gray-500 uppercase mb-2">
            Alumni Opportunities
          </p>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 md:mb-8">校友动态</h1>

          <div className="flex flex-wrap gap-2 md:gap-3">
            {CATEGORIES.map((cat, idx) =>
            <button
              key={idx}
              className={`px-3 md:px-4 py-2 rounded-md text-sm transition-colors ${idx === 0 ? 'bg-[#004085] text-white font-medium' : 'bg-white border border-gray-200 text-gray-600 hover:border-[#004085] hover:text-[#004085]'}`}>

              {cat}
            </button>
          )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {MOCK_PROJECTS.map((project) =>
          <div
            key={project.id}
            className="bg-white rounded-xl border border-gray-200 p-4 md:p-6 hover:shadow-lg transition-shadow flex flex-col h-full">

            <div className="flex-grow">
              <div className="flex gap-2 mb-3">
                {project.tags.map((tag, i) =>
                <span
                  key={i}
                  className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-md">

                  {tag}
                </span>
              )}
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2">
                {project.title}
              </h3>
              <p className="text-sm text-gray-500 line-clamp-3 mb-4">
                {project.desc}
              </p>
            </div>

            <div className="pt-4 border-t border-gray-100 flex items-center justify-between mt-auto">
              <div className="flex items-center space-x-4 text-xs text-gray-400">
                <span className="flex items-center">
                  <Users className="w-3 h-3 mr-1" /> {project.author}
                </span>
                <span className="flex items-center">
                  <Eye className="w-3 h-3 mr-1" /> {project.views}
                </span>
              </div>
              {project.locked ?
              <button className="flex items-center text-xs text-[#004085] font-medium bg-[#004085]/10 px-3 py-1.5 rounded-md hover:bg-[#004085]/20 transition-colors">
                  <Lock className="w-3 h-3 mr-1" /> 认证可见
                </button> :
              <button className="flex items-center text-xs text-[#004085] font-medium bg-[#004085]/10 px-3 py-1.5 rounded-md hover:bg-[#004085]/20 transition-colors">
                  查看详情
                </button>
              }
            </div>
          </div>
        )}
        </div>
      </main>
    </div>);

}