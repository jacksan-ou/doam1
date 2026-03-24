import React, { useState } from 'react';
import { 
  ChevronLeft, 
  Maximize2, 
  Minimize2, 
  MoreHorizontal, 
  Bold, 
  Italic, 
  Underline, 
  AlignLeft, 
  AlignCenter, 
  AlignRight, 
  List, 
  ListOrdered,
  Image,
  Link,
  Save,
  Bookmark,
  Sparkles,
  Languages,
  X,
  HelpCircle,
  Check
} from 'lucide-react';
import { cn } from '@/lib/utils';

export function EditCommentScreen() {
  const [isTranslationModalOpen, setIsTranslationModalOpen] = useState(false);
  const [isAICommentModalOpen, setIsAICommentModalOpen] = useState(false);

  return (
    <div className="p-8 bg-gray-50 min-h-screen font-sans">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-xl font-bold text-gray-800 mb-4">編輯評語</h1>
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
          <div className="flex justify-between items-start">
            <div className="space-y-2">
              <p className="text-sm text-gray-600">考核任務名稱 (中文)：上午幼兒望班_上學期總評</p>
              <p className="text-sm text-gray-600">班級：幼兒班 上午幼兒望班望班</p>
              <div className="flex items-center gap-2 mt-2">
                <span className="text-sm font-bold text-gray-800">當前學生：陳芊淳</span>
                <ChevronLeft className="w-4 h-4 text-blue-500 rotate-180 cursor-pointer" />
              </div>
            </div>
            <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-1.5 rounded text-sm transition-colors">
              返回
            </button>
          </div>
        </div>
      </div>

      {/* Assessment Table Mockup (Simplified) */}
      <div className="bg-white rounded-t-lg shadow-sm border border-gray-200 mb-6 overflow-hidden">
        <div className="flex justify-end p-2 gap-2 bg-gray-50 border-b border-gray-200">
          <button className="bg-blue-500 text-white text-xs px-3 py-1.5 rounded flex items-center gap-1">
            <Sparkles size={12} /> 收起所有範疇
          </button>
          <button className="bg-blue-500 text-white text-xs px-3 py-1.5 rounded flex items-center gap-1">
            <Maximize2 size={12} /> 展開所有範疇
          </button>
          <button className="bg-blue-500 text-white text-xs px-3 py-1.5 rounded flex items-center gap-1">
            <Languages size={12} /> 同步AI評語
          </button>
        </div>
        <div className="text-sm">
          {/* Mock Rows */}
          <div className="grid grid-cols-[1fr_80px_1fr] border-b border-gray-100">
            <div className="bg-green-50/50 p-3 font-medium text-gray-700">能運用四肢爬行並繞過障礙物</div>
            <div className="p-3 text-center border-l border-r border-gray-100">4</div>
            <div className="p-3"></div>
          </div>
          <div className="grid grid-cols-[1fr_80px_1fr] border-b border-gray-100">
            <div className="bg-green-50/50 p-3 font-medium text-gray-700">能於遠距離上手投擲物件</div>
            <div className="p-3 text-center border-l border-r border-gray-100">4</div>
            <div className="p-3"></div>
          </div>
          <div className="grid grid-cols-[1fr_80px_1fr] border-b border-gray-100">
            <div className="bg-purple-50/50 p-3 font-medium text-gray-700 flex items-center gap-2">
              <span className="text-xs">▼</span> 能掌握小肌肉操作基礎技巧
            </div>
            <div className="p-3 text-center border-l border-r border-gray-100">4</div>
            <div className="p-3"></div>
          </div>
        </div>
      </div>

      {/* Editor Section */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="p-4 border-b border-gray-100 flex justify-between items-center">
          <h2 className="font-bold text-gray-800">表現評語</h2>
          <div className="flex gap-2">
            <button 
              onClick={() => setIsAICommentModalOpen(true)}
              className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1.5 rounded text-sm flex items-center gap-1 transition-colors"
            >
              <Sparkles size={14} /> AI評語
            </button>
            <button 
              onClick={() => setIsTranslationModalOpen(true)}
              className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1.5 rounded text-sm flex items-center gap-1 transition-colors"
            >
              <Languages size={14} /> 翻譯及語氣
            </button>
          </div>
        </div>

        {/* Toolbar */}
        <div className="p-2 border-b border-gray-100 flex items-center gap-1 flex-wrap bg-gray-50/50">
          <ToolbarButton icon={<Bold size={16} />} />
          <ToolbarButton icon={<Italic size={16} />} />
          <ToolbarButton icon={<Underline size={16} />} />
          <div className="w-px h-4 bg-gray-300 mx-1" />
          <select className="text-xs border border-gray-300 rounded px-2 py-1 bg-white">
            <option>新細明體, serif</option>
          </select>
          <select className="text-xs border border-gray-300 rounded px-2 py-1 bg-white">
            <option>12pt</option>
          </select>
          <div className="w-px h-4 bg-gray-300 mx-1" />
          <ToolbarButton icon={<AlignLeft size={16} />} />
          <ToolbarButton icon={<AlignCenter size={16} />} />
          <ToolbarButton icon={<AlignRight size={16} />} />
          <div className="w-px h-4 bg-gray-300 mx-1" />
          <ToolbarButton icon={<List size={16} />} />
          <ToolbarButton icon={<ListOrdered size={16} />} />
        </div>

        {/* Text Area */}
        <div className="p-4 min-h-[300px]">
          <textarea 
            className="w-full h-full min-h-[300px] resize-none outline-none text-sm leading-relaxed text-gray-700"
            defaultValue={`在藝術與創意方面，芊淳展現出活潑而富表現力的天賦；她不僅能自信地唱多首兒歌，更常主動融入律動與肢體表達，使音樂成為自然流露的語言；在視覺創作上，她熟練運用蠟筆進行構圖，並樂於探索拼貼、拓印等多元素材，在自主完成美勞任務的過程中，持續深化對色彩、節奏與空間關係的感知與創造能力。

在體能與健康發展上，芊淳已具備穩健的大肌肉協調能力—無論是伸展身體、穿越障礙，或準確投擲至指定距離，動作皆流暢且具方向感與空間判斷力；小肌肉操作亦展現高度成熟度：貼紙定位準確、輕鬆開合膠水瓶蓋、摺紙線條整齊，手眼協調與雙手分工能力日趨靈巧；日常自理如洗手步驟、穿脫鞋具、餐後清潔等，皆能獨立、有序且穩定進行。

在個人與群體互動中，芊淳表現積極投入：她喜歡參與活動、樂於合作遊戲，並能真誠地融入角色，情緒平穩且能適當表達感受。為了進一步幫助她更主動、自在地與人互動，建議家長可以在常玩「打招呼」的模擬遊戲（例如模擬在門口迎賓、電梯相遇等），並多給予鼓勵，逐步培養她與人連結的自信與意願。`}
          />
        </div>

        {/* Footer Actions */}
        <div className="p-4 border-t border-gray-100 flex justify-between items-center bg-gray-50/30">
          <div className="flex gap-3">
            <button className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded text-sm font-medium flex items-center gap-2 shadow-sm transition-all hover:shadow-md">
              <Save size={16} /> 保存
            </button>
            
            {/* NEW BUTTON: Bookmark */}
            <button className="bg-white hover:bg-gray-50 text-blue-600 border border-blue-200 px-4 py-2 rounded text-sm font-medium flex items-center gap-2 shadow-sm transition-all hover:border-blue-300">
              <Bookmark size={16} className="fill-blue-50" /> 收藏至校本評語庫
            </button>
          </div>
          <div className="text-xs text-gray-400 flex items-center gap-1">
            385 字 <span className="text-gray-300">|</span> tiny
          </div>
        </div>
      </div>

      {/* Translation Settings Modal */}
      {isTranslationModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            {/* Modal Header */}
            <div className="bg-blue-600 p-4 flex justify-between items-center text-white">
              <h3 className="font-bold flex items-center gap-2">
                <Languages size={18} /> 翻譯及語氣
              </h3>
              <button onClick={() => setIsTranslationModalOpen(false)} className="hover:bg-blue-700 p-1 rounded transition-colors">
                <X size={20} />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">語言 (Language)</label>
                  <select className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none">
                    <option>繁體中文 (書面語)</option>
                    <option>English</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">語氣 (Tone)</label>
                  <select className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none">
                    <option>專業、正面鼓勵</option>
                    <option>溫婉、親切</option>
                    <option>客觀、直接</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-4 border-t border-gray-100 bg-gray-50 flex justify-end gap-3">
              <button 
                onClick={() => setIsTranslationModalOpen(false)}
                className="px-4 py-2 text-sm text-gray-600 hover:bg-gray-200 rounded transition-colors"
              >
                取消
              </button>
              <button 
                onClick={() => setIsTranslationModalOpen(false)}
                className="px-6 py-2 text-sm bg-blue-600 text-white rounded hover:bg-blue-700 shadow-sm transition-all"
              >
                確認生成
              </button>
            </div>
          </div>
        </div>
      )}

      {/* AI Comment Settings Modal */}
      {isAICommentModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200 flex flex-col max-h-[90vh]">
            {/* Modal Header */}
            <div className="bg-white p-4 border-b border-gray-200 flex justify-between items-center">
              <h3 className="font-bold text-lg text-gray-800">AI評語</h3>
              <button onClick={() => setIsAICommentModalOpen(false)} className="hover:bg-gray-100 p-1 rounded transition-colors text-gray-500">
                <X size={20} />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto flex-1 space-y-6">
              
              {/* Generated Comment Preview */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label className="text-sm font-medium text-gray-700">評語</label>
                </div>
                <div className="bg-gray-50 border border-gray-200 rounded-lg p-3 text-sm text-gray-600 leading-relaxed h-32 overflow-y-auto">
                  在藝術與創意方面，芊淳展現出活潑而富表現力的天賦；她不僅能自信地唱多首兒歌，更常主動融入律動與肢體表達...
                </div>
              </div>

              {/* Category Sorting */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">評語範疇 (拖拉排序)</label>
                <div className="flex flex-wrap gap-2">
                  {['個人與群體', '體能與健康', '藝術與創意', '語文', '早期數學', '科學與科技'].map((tag, i) => (
                    <div key={i} className="bg-blue-50 text-blue-700 border border-blue-200 px-3 py-1 rounded-full text-xs cursor-move flex items-center gap-1">
                      {tag} <X size={10} className="hover:text-blue-900 cursor-pointer" />
                    </div>
                  ))}
                </div>
              </div>

              {/* Student Description */}
              <div className="space-y-3">
                <label className="text-sm font-medium text-gray-700">學生描述 (選填)</label>
                <input type="text" placeholder="學生性格" className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none" />
                <input type="text" placeholder="課堂表現" className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none" />
                <input type="text" placeholder="社交表現" className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none" />
              </div>

              <div className="border-t border-gray-100 pt-4 space-y-4">
                {/* Learning Trend Logic */}
                <div className="flex items-start gap-2">
                  <input 
                    type="checkbox" 
                    id="learning-trend" 
                    className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500 mt-0.5" 
                  />
                  <label htmlFor="learning-trend" className="text-sm font-medium text-gray-700 leading-relaxed">
                    綜合學期的表現進程，生成「學習趨勢與進步或退步」描述
                  </label>
                </div>

                {/* Improvement Suggestion Logic */}
                <div className="flex items-start gap-2">
                  <input 
                    type="checkbox" 
                    id="ai-suggestion" 
                    className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500 mt-0.5" 
                  />
                  <label htmlFor="ai-suggestion" className="text-sm font-medium text-gray-700 leading-relaxed">
                    提出改善建議
                    <span className="text-gray-600 font-normal ml-1">
                      (只針對表現低於
                      <select className="border border-gray-300 rounded px-1 py-0.5 text-xs bg-white focus:ring-2 focus:ring-blue-500 outline-none mx-1 align-middle">
                        <option>完全掌握</option>
                        <option>大部分掌握</option>
                        <option>小部分掌握</option>
                        <option>未能掌握</option>
                      </select>
                      的評估項提出)
                    </span>
                  </label>
                </div>

                {/* Word Count Control */}
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2">
                    <label className="text-sm font-medium text-gray-700">評語字數</label>
                    <div className="group relative">
                      <HelpCircle size={14} className="text-gray-400 cursor-help" />
                      {/* Tooltip */}
                      <div className="absolute left-0 bottom-full mb-2 w-80 p-4 bg-gray-800 text-white text-xs rounded-lg shadow-xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-20 leading-relaxed">
                        <p className="mb-2"><span className="font-bold text-blue-300">簡潔版 (約 300 字) :</span> 每個範疇只引用描述寫 1 個最佳評估項。</p>
                        <p className="mb-2"><span className="font-bold text-blue-300">標準版 (約 500 字) :</span> 每個範疇會引用描述 2 個最佳評估項，但用字會盡量精簡。</p>
                        <p><span className="font-bold text-blue-300">詳盡版 (約 700 字或以上) :</span> 每個範疇會詳細引用描述 2 個最佳評估項。</p>
                        <div className="absolute left-2 top-full w-0 h-0 border-l-4 border-r-4 border-t-4 border-l-transparent border-r-transparent border-t-gray-800"></div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex gap-4">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="radio" name="wordCount" className="text-blue-600 focus:ring-blue-500" />
                      <span className="text-sm text-gray-700">簡潔版</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="radio" name="wordCount" className="text-blue-600 focus:ring-blue-500" defaultChecked />
                      <span className="text-sm text-gray-700">標準版</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="radio" name="wordCount" className="text-blue-600 focus:ring-blue-500" />
                      <span className="text-sm text-gray-700">詳盡版</span>
                    </label>
                  </div>
                </div>
              </div>

            </div>

            {/* Modal Footer */}
            <div className="p-4 border-t border-gray-100 bg-gray-50 flex justify-end gap-3">
              <button 
                onClick={() => setIsAICommentModalOpen(false)}
                className="px-4 py-2 text-sm text-gray-600 hover:bg-gray-200 rounded transition-colors"
              >
                取消
              </button>
              <button 
                onClick={() => setIsAICommentModalOpen(false)}
                className="px-6 py-2 text-sm bg-blue-600 text-white rounded hover:bg-blue-700 shadow-sm transition-all"
              >
                生成 AI 評語
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function ToolbarButton({ icon }: { icon: React.ReactNode }) {
  return (
    <button className="p-1.5 text-gray-600 hover:bg-gray-200 rounded transition-colors">
      {icon}
    </button>
  );
}
