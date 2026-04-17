import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, ChevronLeft, ChevronRight } from 'lucide-react';
const GRADUATE_TYPES = [
'本科',
'硕士',
'MBA',
'EMBA',
'MPAcc',
'博士',
'EDP/高层管理培训'];

const INDUSTRIES = [
'金融/投资',
'咨询/顾问',
'互联网/科技',
'制造/实业',
'房地产/建筑',
'医疗/健康',
'教育/培训',
'零售/消费',
'能源/化工',
'媒体/娱乐',
'其他'];

const RESOURCE_TAGS = [
'资金资源',
'项目资源',
'人脉资源',
'技术资源',
'渠道资源',
'场地资源',
'专业服务',
'其他'];

const NEED_TAGS = [
'找资金',
'找项目',
'找合伙人',
'找员工',
'找供应商',
'找客户',
'找合作',
'其他'];

export default function Apply() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [selectedResources, setSelectedResources] = useState<string[]>([]);
  const [selectedNeeds, setSelectedNeeds] = useState<string[]>([]);
  const toggleTag = (tag: string, type: 'resource' | 'need') => {
    if (type === 'resource') {
      setSelectedResources((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
      );
    } else {
      setSelectedNeeds((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
      );
    }
  };
  const handleNext = () => setStep((s) => Math.min(s + 1, 3));
  const handlePrev = () => setStep((s) => Math.max(s - 1, 1));
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/success');
  };
  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900 pb-12 md:pb-20">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 py-8 md:py-10 text-center px-4">
        <p className="text-sm font-bold tracking-[0.2em] text-gray-400 uppercase mb-3">
          Alumni Registration
        </p>
        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight">
          校友认证申请
        </h1>
        <p className="text-base text-gray-500 mt-4 max-w-lg mx-auto leading-relaxed px-4">
          填写以下信息完成校友认证，解锁更多校友服务和资源。
          <br />
          请填写真实的校友信息，以便我们为您匹配合适的校友资源。
        </p>
      </header>

      <main className="max-w-3xl mx-auto px-4 mt-8 md:mt-12">
        {/* Progress Indicator */}
        <div className="flex items-center justify-center mb-8 md:mb-16">
          <StepIndicator current={step} number={1} label="基本信息" />
          <div
            className={`w-16 md:w-32 h-0.5 mx-2 md:mx-4 transition-colors duration-300 ${step >= 2 ? 'bg-[#004085]' : 'bg-gray-200'}`}>
          </div>
          <StepIndicator current={step} number={2} label="资源与需求" />
          <div
            className={`w-16 md:w-32 h-0.5 mx-2 md:mx-4 transition-colors duration-300 ${step >= 3 ? 'bg-[#004085]' : 'bg-gray-200'}`}>
          </div>
          <StepIndicator current={step} number={3} label="个人介绍" />
        </div>

        {/* Form Container */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-10">
          <form
            onSubmit={
            step === 3 ?
            handleSubmit :
            (e) => {
              e.preventDefault();
              handleNext();
            }
            }>

            {/* Step 1: Basic Info */}
            {step === 1 &&
            <div className="space-y-6 md:space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <h2 className="text-xl md:text-2xl font-bold border-b border-gray-100 pb-3 md:pb-4 mb-6 md:mb-8 text-gray-800">
                  基本信息
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8">
                  <div className="space-y-3">
                    <label className="block text-sm font-semibold text-gray-700">
                      姓名 <span className="text-[#004085]">*</span>
                    </label>
                    <input
                    required
                    type="text"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#004085] focus:border-[#004085] focus:bg-white outline-none transition-all"
                    placeholder="您的真实姓名" />

                  </div>
                  <div className="space-y-3">
                    <label className="block text-sm font-semibold text-gray-700">
                      微信 <span className="text-[#004085]">*</span>
                    </label>
                    <input
                    required
                    type="text"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#004085] focus:border-[#004085] focus:bg-white outline-none transition-all"
                    placeholder="WeChat ID" />

                  </div>
                  <div className="space-y-3 md:col-span-2">
                    <label className="block text-sm font-semibold text-gray-700">
                      邮箱 <span className="text-[#004085]">*</span>
                    </label>
                    <input
                    required
                    type="email"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#004085] focus:border-[#004085] focus:bg-white outline-none transition-all"
                    placeholder="your@email.com" />

                  </div>
                  <div className="space-y-3">
                    <label className="block text-sm font-semibold text-gray-700">
                      手机号码
                    </label>
                    <input
                    type="tel"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#004085] focus:border-[#004085] focus:bg-white outline-none transition-all"
                    placeholder="您的手机号" />

                  </div>
                  <div className="space-y-3">
                    <label className="block text-sm font-semibold text-gray-700">
                      学历类型 <span className="text-[#004085]">*</span>
                    </label>
                    <select className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#004085] focus:border-[#004085] focus:bg-white outline-none transition-all appearance-none">
                      <option>请选择学历类型...</option>
                      {GRADUATE_TYPES.map((type) => <option key={type}>{type}</option>)}
                    </select>
                  </div>
                  <div className="space-y-3">
                    <label className="block text-sm font-semibold text-gray-700">
                      毕业年份 <span className="text-[#004085]">*</span>
                    </label>
                    <input
                    required
                    type="text"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#004085] focus:border-[#004085] focus:bg-white outline-none transition-all"
                    placeholder="如：2015" />

                  </div>
                  <div className="space-y-3">
                    <label className="block text-sm font-semibold text-gray-700">
                      专业
                    </label>
                    <input
                    type="text"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#004085] focus:border-[#004085] focus:bg-white outline-none transition-all"
                    placeholder="如：工商管理" />

                  </div>
                  <div className="space-y-3 md:col-span-2">
                    <label className="block text-sm font-semibold text-gray-700">
                      当前公司/机构
                    </label>
                    <input
                    type="text"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#004085] focus:border-[#004085] focus:bg-white outline-none transition-all"
                    placeholder="Company Name" />

                  </div>
                  <div className="space-y-3">
                    <label className="block text-sm font-semibold text-gray-700">
                      职位
                    </label>
                    <input
                    type="text"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#004085] focus:border-[#004085] focus:bg-white outline-none transition-all"
                    placeholder="您的职位" />

                  </div>
                  <div className="space-y-3">
                    <label className="block text-sm font-semibold text-gray-700">
                      所在行业
                    </label>
                    <select className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#004085] focus:border-[#004085] focus:bg-white outline-none transition-all appearance-none">
                      <option>请选择行业...</option>
                      {INDUSTRIES.map((ind) => <option key={ind}>{ind}</option>)}
                    </select>
                  </div>
                  <div className="space-y-3 md:col-span-2">
                    <label className="block text-sm font-semibold text-gray-700">
                      所在城市
                    </label>
                    <input
                    type="text"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#004085] focus:border-[#004085] focus:bg-white outline-none transition-all"
                    placeholder="如：上海、北京" />

                  </div>
                </div>
              </div>
            }

            {/* Step 2: Resources & Needs */}
            {step === 2 &&
            <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <h2 className="text-2xl font-bold border-b border-gray-100 pb-4 mb-8 text-gray-800">
                  资源与需求
                </h2>

                <div className="space-y-5">
                  <label className="block text-base font-semibold text-gray-800">
                    我能提供的资源{' '}
                    <span className="text-sm text-gray-400 font-normal ml-2">
                      (可多选)
                    </span>
                  </label>
                  <div className="flex flex-wrap gap-3">
                    {RESOURCE_TAGS.map((tag) =>
                  <button
                    key={tag}
                    type="button"
                    onClick={() => toggleTag(tag, 'resource')}
                    className={`px-5 py-2.5 rounded-lg text-sm font-medium border transition-all duration-200 ${selectedResources.includes(tag) ? 'bg-[#004085]/10 border-[#004085] text-[#004085] shadow-sm' : 'bg-white border-gray-200 text-gray-600 hover:border-gray-300 hover:bg-gray-50'}`}>

                      {tag}
                    </button>
                  )}
                  </div>
                </div>

                <div className="space-y-5">
                  <label className="block text-base font-semibold text-gray-800">
                    我寻求的资源{' '}
                    <span className="text-sm text-gray-400 font-normal ml-2">
                      (可多选)
                    </span>
                  </label>
                  <div className="flex flex-wrap gap-3">
                    {NEED_TAGS.map((tag) =>
                  <button
                    key={tag}
                    type="button"
                    onClick={() => toggleTag(tag, 'need')}
                    className={`px-5 py-2.5 rounded-lg text-sm font-medium border transition-all duration-200 ${selectedNeeds.includes(tag) ? 'bg-[#004085]/10 border-[#004085] text-[#004085] shadow-sm' : 'bg-white border-gray-200 text-gray-600 hover:border-gray-300 hover:bg-gray-50'}`}>

                      {tag}
                    </button>
                  )}
                  </div>
                </div>

                <div className="space-y-3 pt-4 border-t border-gray-100">
                  <label className="block text-sm font-semibold text-gray-700">
                    请简要描述您的业务和核心需求
                  </label>
                  <textarea
                  rows={5}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#004085] focus:border-[#004085] focus:bg-white outline-none transition-all resize-none"
                  placeholder="例如：我在一家私募基金担任投资经理，专注于科技领域的股权投资。希望通过校友平台认识更多管院校友，尤其是创业或有融资需求的朋友...">
                </textarea>
                </div>
              </div>
            }

            {/* Step 3: Intro & Submit */}
            {step === 3 &&
            <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <h2 className="text-2xl font-bold border-b border-gray-100 pb-4 mb-8 text-gray-800">
                  个人介绍
                </h2>

                <div className="space-y-3">
                  <label className="block text-sm font-semibold text-gray-700">
                    个人/机构介绍
                  </label>
                  <p className="text-sm text-gray-500 mb-3">
                    这段介绍将展示在您的校友主页，是让其他校友快速了解您的窗口。
                  </p>
                  <textarea
                  rows={8}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#004085] focus:border-[#004085] focus:bg-white outline-none transition-all resize-none"
                  placeholder="例如：X商学院MBA 2015级，现任某互联网公司副总裁。先后在咨询、投资领域积累了丰富经验，欢迎与各位校友交流探讨。">
                </textarea>
                </div>

                <div className="flex items-start space-x-4 bg-[#004085]/5 p-5 rounded-xl border border-[#004085]/20">
                  <input
                  type="checkbox"
                  id="terms"
                  required
                  className="mt-1 w-5 h-5 text-[#004085] rounded border-gray-300 focus:ring-[#004085] cursor-pointer" />

                  <label
                  htmlFor="terms"
                  className="text-sm text-gray-700 leading-relaxed cursor-pointer">

                    我已阅读并同意
                    <a
                    href="#"
                    className="text-[#004085] hover:underline mx-1 font-medium">

                      校友平台服务条款
                    </a>
                    和
                    <a
                    href="#"
                    className="text-[#004085] hover:underline mx-1 font-medium">

                      隐私政策
                    </a>
                    。我承诺所填信息真实有效，并同意平台将我的校友信息展示给其他认证校友，以促进校友间的交流与合作。
                  </label>
                </div>
              </div>
            }

            {/* Footer Navigation */}
            <div className="mt-12 pt-8 border-t border-gray-100 flex items-center justify-between">
              {step > 1 ?
              <button
                type="button"
                onClick={handlePrev}
                className="px-8 py-3 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors inline-flex items-center">

                  <ChevronLeft className="w-5 h-5 mr-1" /> 上一步
                </button> :

              <div></div>
              }

              {step < 3 ?
              <button
                type="submit"
                className="px-10 py-3 bg-[#004085] text-white font-medium rounded-lg hover:bg-[#A52A4A] transition-colors inline-flex items-center shadow-md">

                  下一步 <ChevronRight className="w-5 h-5 ml-1" />
                </button> :

              <button
                type="submit"
                className="px-10 py-3 bg-[#004085] text-white font-bold rounded-lg hover:bg-[#A52A4A] transition-colors inline-flex items-center shadow-md">

                  提交认证 Submit
                </button>
              }
            </div>
          </form>
        </div>
      </main>
    </div>);

}
function StepIndicator({
  current,
  number,
  label



}: {current: number;number: number;label: string;}) {
  const isActive = current >= number;
  const isCompleted = current > number;
  return (
    <div className="flex flex-col items-center">
      <div
        className={`w-10 h-10 rounded-full flex items-center justify-center text-base font-bold transition-all duration-300 ${isActive ? 'bg-[#004085] text-white shadow-md scale-110' : 'bg-gray-100 text-gray-400 border border-gray-200'}`}>

        {isCompleted ? <Check className="w-5 h-5" /> : number}
      </div>
      <span
        className={`text-sm mt-3 font-semibold transition-colors duration-300 ${isActive ? 'text-gray-900' : 'text-gray-400'}`}>

        {label}
      </span>
    </div>);

}