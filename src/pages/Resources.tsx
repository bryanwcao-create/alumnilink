import React from 'react';
import Navbar from '../components/Navbar';
import { MapPin, Eye, Lock } from 'lucide-react';
const CATEGORIES = [
'全部',
'找资金',
'找项目',
'找合伙人',
'找渠道',
'找供应商',
'找客户',
'找场地',
'找服务'];

const MOCK_PROJECTS = [
{
  id: 1,
  title: '悉尼下北岸优质餐饮生意转让',
  desc: '位于悉尼下北岸繁华商业街，稳定客源，年营业额150万+，带全套设备和酒牌。因店主回国诚意转让。',
  tags: ['餐饮', '生意转让', '悉尼'],
  location: 'Sydney',
  views: 342,
  locked: true
},
{
  id: 2,
  title: '澳洲本土护肤品牌寻求国内代理',
  desc: '澳洲制造，主打天然有机成分，已在本地多家药房上架。现寻求有实力的国内渠道商合作，开拓中国市场。',
  tags: ['零售', '寻找渠道', '美妆护肤'],
  location: 'Melbourne',
  views: 512,
  locked: true
},
{
  id: 3,
  title: '墨尔本东区开发地块寻找资金方',
  desc: '带批文的联排别墅开发项目，预计利润率20%+。寻求资金方合作，可提供固定回报或利润分成。',
  tags: ['房地产', '寻找资金', '墨尔本'],
  location: 'Melbourne',
  views: 289,
  locked: true
},
{
  id: 4,
  title: '跨境电商SaaS工具寻求天使轮融资',
  desc: '专为澳洲本地卖家打造的ERP系统，已积累100+付费客户。出让10%股份，融资金额50万澳币。',
  tags: ['IT/互联网', '寻求融资', 'SaaS'],
  location: 'Sydney',
  views: 890,
  locked: true
},
{
  id: 5,
  title: '布里斯班大型仓储中心招租/合作',
  desc: '全新现代化仓库，总面积5000平米，带卸货平台。可整租或分租，也欢迎物流公司洽谈深度合作。',
  tags: ['物流', '场地出租', '布里斯班'],
  location: 'Brisbane',
  views: 156,
  locked: true
},
{
  id: 6,
  title: '成熟留学移民中介寻求合伙人',
  desc: '持牌中介，深耕行业8年。因业务扩张，寻求有丰富行业经验或人脉资源的合伙人加入，共同发展。',
  tags: ['教育/移民', '寻找合伙人', '全澳'],
  location: 'Australia',
  views: 421,
  locked: true
}];

export default function Resources() {
  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900">
      <Navbar theme="light" />

      <main className="max-w-7xl mx-auto px-8 py-12">
        <div className="mb-12">
          <p className="text-xs font-bold tracking-widest text-gray-500 uppercase mb-2">
            Opportunities
          </p>
          <h1 className="text-4xl font-bold text-gray-900 mb-8">项目机会</h1>

          <div className="flex flex-wrap gap-3">
            {CATEGORIES.map((cat, idx) =>
            <button
              key={idx}
              className={`px-4 py-2 rounded-md text-sm transition-colors ${idx === 0 ? 'bg-yellow-500 text-[#131E29] font-medium' : 'bg-white border border-gray-200 text-gray-600 hover:border-yellow-500 hover:text-yellow-600'}`}>
              
                {cat}
              </button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {MOCK_PROJECTS.map((project) =>
          <div
            key={project.id}
            className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow flex flex-col h-full">
            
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
                    <MapPin className="w-3 h-3 mr-1" /> {project.location}
                  </span>
                  <span className="flex items-center">
                    <Eye className="w-3 h-3 mr-1" /> {project.views}
                  </span>
                </div>
                {project.locked &&
              <button className="flex items-center text-xs text-yellow-600 font-medium bg-yellow-50 px-3 py-1.5 rounded-md hover:bg-yellow-100 transition-colors">
                    <Lock className="w-3 h-3 mr-1" /> 会员可见
                  </button>
              }
              </div>
            </div>
          )}
        </div>
      </main>
    </div>);

}