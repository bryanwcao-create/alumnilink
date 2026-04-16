import React from 'react';
import Navbar from '../components/Navbar';
import { MapPin, Eye, Lock } from 'lucide-react';
const INDUSTRIES = [
'全部行业',
'餐饮/零售',
'房产/建筑',
'IT/互联网',
'金融/投资',
'教育/移民',
'物流/供应链',
'医疗/健康',
'专业服务',
'其他'];

const MOCK_DEMANDS = [
{
  id: 1,
  title: '寻找澳洲本地具备DA审批经验的建筑设计师',
  desc: '我们在悉尼有多个中小型住宅开发项目，需要一位熟悉当地Council审批流程，能高效出图并协助拿DA的建筑设计师。',
  tags: ['房产/建筑', '找服务'],
  location: 'Sydney',
  views: 128,
  locked: true
},
{
  id: 2,
  title: '国内知名连锁餐饮品牌出海，寻找澳洲联营伙伴',
  desc: '国内头部茶饮品牌，计划年内在悉尼、墨尔本开设首批直营店。寻找在本地有丰富选址经验和运营团队的伙伴合作。',
  tags: ['餐饮/零售', '找合伙人'],
  location: 'Australia',
  views: 456,
  locked: true
},
{
  id: 3,
  title: '电商卖家寻找靠谱的海外仓及尾程派送资源',
  desc: '主营大件家居类目，每月约20条高柜到港。需要悉尼和墨尔本的海外仓提供拆柜、仓储及一件代发服务。',
  tags: ['物流/供应链', '找供应商'],
  location: 'Sydney/Melbourne',
  views: 312,
  locked: true
},
{
  id: 4,
  title: '寻求澳洲本地KOL/网红合作进行产品推广',
  desc: '新上市的智能家电产品，希望对接澳洲本地生活方式、科技数码类的KOL进行评测和带货合作。',
  tags: ['IT/互联网', '找渠道'],
  location: 'Australia',
  views: 275,
  locked: true
},
{
  id: 5,
  title: '高净值客户寻求稳健的固收类理财产品',
  desc: '手头有闲置资金，希望寻找澳洲本地合规、收益稳定的固定收益类投资项目或基金，谢绝高风险投资。',
  tags: ['金融/投资', '找项目'],
  location: 'Australia',
  views: 198,
  locked: true
},
{
  id: 6,
  title: '医疗器械进口商寻找公立/私立医院采购渠道',
  desc: '独家代理多款欧美先进医疗器械，已获TGA认证。希望对接澳洲各大医院的采购负责人或医疗设备经销商。',
  tags: ['医疗/健康', '找客户'],
  location: 'Australia',
  views: 89,
  locked: true
}];

export default function Demands() {
  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900">
      <Navbar theme="light" />

      <main className="max-w-7xl mx-auto px-8 py-12">
        <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-xs font-bold tracking-widest text-gray-500 uppercase mb-2">
              Demand Matching
            </p>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">需求对接</h1>
            <p className="text-sm text-gray-500 max-w-2xl">
              这里汇聚了全澳华人老板的真实需求。找资金、找项目、找合伙人、找渠道...
              在这里，你的每一个需求都有可能成为促成合作的契机。
            </p>
          </div>
          <button className="px-6 py-2.5 bg-yellow-500 text-[#131E29] font-medium rounded-md hover:bg-yellow-400 transition-colors whitespace-nowrap">
            发布我的需求
          </button>
        </div>

        <div className="mb-8">
          <div className="flex flex-wrap gap-3">
            {INDUSTRIES.map((ind, idx) =>
            <button
              key={idx}
              className={`px-4 py-2 rounded-full text-sm transition-colors ${idx === 0 ? 'bg-[#131E29] text-white font-medium' : 'bg-white border border-gray-200 text-gray-600 hover:border-gray-400'}`}>
              
                {ind}
              </button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {MOCK_DEMANDS.map((demand) =>
          <div
            key={demand.id}
            className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow flex flex-col h-full">
            
              <div className="flex-grow">
                <div className="flex gap-2 mb-3">
                  {demand.tags.map((tag, i) =>
                <span
                  key={i}
                  className="px-2 py-1 bg-blue-50 text-blue-600 text-xs rounded-md border border-blue-100">
                  
                      {tag}
                    </span>
                )}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2">
                  {demand.title}
                </h3>
                <p className="text-sm text-gray-500 line-clamp-3 mb-4">
                  {demand.desc}
                </p>
              </div>

              <div className="pt-4 border-t border-gray-100 flex items-center justify-between mt-auto">
                <div className="flex items-center space-x-4 text-xs text-gray-400">
                  <span className="flex items-center">
                    <MapPin className="w-3 h-3 mr-1" /> {demand.location}
                  </span>
                  <span className="flex items-center">
                    <Eye className="w-3 h-3 mr-1" /> {demand.views}
                  </span>
                </div>
                {demand.locked &&
              <button className="flex items-center text-xs text-yellow-600 font-medium bg-yellow-50 px-3 py-1.5 rounded-md hover:bg-yellow-100 transition-colors">
                    <Lock className="w-3 h-3 mr-1" /> 会员可见
                  </button>
              }
              </div>
            </div>
          )}
        </div>

        <div className="mt-12 text-center">
          <button className="px-8 py-3 bg-white border border-gray-300 text-gray-700 font-medium rounded-md hover:bg-gray-50 transition-colors">
            查看更多需求
          </button>
        </div>
      </main>
    </div>);

}