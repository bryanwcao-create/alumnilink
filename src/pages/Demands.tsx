import React from 'react';
import Navbar from '../components/Navbar';
import { MapPin, Eye, Lock, Users } from 'lucide-react';
const INDUSTRIES = [
'全部行业',
'金融/投资',
'咨询/顾问',
'互联网/科技',
'制造/实业',
'房地产/建筑',
'医疗/健康',
'教育/培训',
'零售/消费',
'其他'];

const MOCK_DEMANDS = [
{
  id: 1,
  title: '某头部VC寻找优质早期项目',
  desc: '知名风险投资机构，专注A轮及之前的早期投资，重点关注消费、医疗、企业服务赛道。寻求有潜力的创业项目。',
  tags: ['金融投资', '找项目'],
  location: '全国',
  views: 128,
  locked: true,
  author: 'MBA 2010级'
},
{
  id: 2,
  title: '上市公司寻觅并购标的',
  desc: 'A股上市公司，寻找消费、医疗领域的并购标的。要求营收规模5000万-5亿，净利润为正，有一定增长潜力。',
  tags: ['金融投资', '找项目'],
  location: '全国',
  views: 456,
  locked: true,
  author: 'EMBA 2008级'
},
{
  id: 3,
  title: '创业者寻找技术合伙人',
  desc: '连续创业者，有丰富行业资源和人脉。现寻找有技术背景的合伙人，共同开拓企业服务SaaS赛道。',
  tags: ['创业', '找合伙人'],
  location: '上海',
  views: 312,
  locked: false,
  author: 'MBA 2016级'
},
{
  id: 4,
  title: '知名咨询公司招聘项目经理',
  desc: '国际顶级咨询公司招聘项目经理，要求5年以上咨询经验，擅长战略规划或数字化咨询。',
  tags: ['招聘', '找员工'],
  location: '上海/北京',
  views: 275,
  locked: false,
  author: 'HR校友'
},
{
  id: 5,
  title: '寻找企业服务领域创业导师',
  desc: '早期创业项目，希望找有丰富企业服务经验的前辈担任创业导师，提供战略指导和资源对接。',
  tags: ['创业', '找导师'],
  location: '全国',
  views: 198,
  locked: false,
  author: '本科 2019级'
},
{
  id: 6,
  title: '制造业企业寻求数字化转型服务商',
  desc: '传统制造业企业，年营收10亿+，计划进行数字化转型。寻找有制造业数字化经验的IT服务商合作。',
  tags: ['制造', '找服务'],
  location: '长三角',
  views: 89,
  locked: true,
  author: 'EMBA 2013级'
}];

export default function Demands() {
  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900">
      <Navbar theme="light" />

      <main className="max-w-7xl mx-auto px-4 md:px-8 py-8 md:py-12">
        <div className="mb-8 md:mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4 md:gap-6">
          <div>
            <p className="text-xs font-bold tracking-widest text-gray-500 uppercase mb-2">
              Alumni Needs
            </p>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3 md:mb-4">资源对接</h1>
            <p className="text-sm text-gray-500 max-w-2xl">
              这里汇聚了X商学院校友的真实需求。找资金、找项目、找合伙人、找员工...
              在这里，你的每一个需求都可能促成校友间的合作。
            </p>
          </div>
          <button className="px-6 py-2.5 bg-[#004085] text-white font-medium rounded-md hover:bg-[#003366] transition-colors whitespace-nowrap self-start">
            发布我的需求
          </button>
        </div>

        <div className="mb-8">
          <div className="flex flex-wrap gap-3">
            {INDUSTRIES.map((ind, idx) =>
            <button
              key={idx}
              className={`px-4 py-2 rounded-full text-sm transition-colors ${idx === 0 ? 'bg-[#004085] text-white font-medium' : 'bg-white border border-gray-200 text-gray-600 hover:border-gray-400'}`}>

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
                  className="px-2 py-1 bg-[#004085]/10 text-[#004085] text-xs rounded-md border border-[#004085]/20">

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
                  <Users className="w-3 h-3 mr-1" /> {demand.author}
                </span>
                <span className="flex items-center">
                  <Eye className="w-3 h-3 mr-1" /> {demand.views}
                </span>
              </div>
              {demand.locked ?
              <button className="flex items-center text-xs text-[#004085] font-medium bg-[#004085]/10 px-3 py-1.5 rounded-md hover:bg-[#004085]/20 transition-colors">
                  <Lock className="w-3 h-3 mr-1" /> 认证可见
                </button> :
              <button className="flex items-center text-xs text-[#004085] font-medium bg-[#004085]/10 px-3 py-1.5 rounded-md hover:bg-[#004085]/20 transition-colors">
                  联系TA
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