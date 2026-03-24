import React, { useState, useEffect } from "react";
import {
  Search,
  Filter,
  Plus,
  MoreHorizontal,
  Edit2,
  Trash2,
  Tag,
  AlertTriangle,
  X,
  FileText,
  Upload,
  Download,
  GripVertical,
  ChevronDown,
  Check,
  Bold,
  Italic,
  Underline,
  List,
  Type,
  Loader2,
  Sparkles,
  Rocket,
} from "lucide-react";
import { cn } from "@/lib/utils";

const CATEGORIES = [
  "體能與健康",
  "語文",
  "幼兒數學",
  "大自然與生活",
  "個人與群體",
  "藝術與創意",
  "未分類 / 其他",
];

const CATEGORY_STYLES: Record<string, string> = {
  體能與健康: "bg-green-100 text-green-700",
  語文: "bg-blue-100 text-blue-700",
  幼兒數學: "bg-purple-100 text-purple-700",
  大自然與生活: "bg-emerald-100 text-emerald-700",
  個人與群體: "bg-orange-100 text-orange-700",
  藝術與創意: "bg-pink-100 text-pink-700",
  "未分類 / 其他": "bg-gray-100 text-gray-600",
};

export function CommentLibraryScreen() {
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const [isUpgrading, setIsUpgrading] = useState(false);
  const [addModalTab, setAddModalTab] = useState<"single" | "batch">("single");
  const [mode, setMode] = useState<"basic" | "advanced">("basic"); // Default to basic for demo flow
  const [editingComment, setEditingComment] = useState<{
    content: string;
    category: string;
  } | null>(null);

  const handleEdit = (content: string, category: string) => {
    setEditingComment({ content, category });
    setEditModalOpen(true);
  };

  const handleModeSwitch = (newMode: "basic" | "advanced") => {
    if (newMode === "advanced" && mode === "basic" && !isUpgrading) {
      setShowUpgradeModal(true);
    } else {
      setMode(newMode);
    }
  };

  const handleUpgrade = () => {
    setShowUpgradeModal(false);
    setMode("advanced");
    setIsUpgrading(true);
    // Simulate progress if needed, or just keep it static as requested
  };

  return (
    <div className="p-8 bg-gray-50 min-h-screen font-sans h-screen flex flex-col relative">
      {/* Progress Banner */}
      {isUpgrading && (
        <div className="absolute top-0 left-0 right-0 bg-blue-50 border-b border-blue-100 px-8 py-3 flex items-center justify-center gap-3 z-40 animate-in slide-in-from-top duration-300">
          <Loader2 className="animate-spin text-blue-600" size={18} />
          <span className="text-sm font-medium text-blue-800">
            🤖 AI 正在為您的歷史評語進行分類... (已完成 45%)
          </span>
          <div className="w-32 h-1.5 bg-blue-200 rounded-full overflow-hidden">
            <div className="h-full bg-blue-600 w-[45%] rounded-full" />
          </div>
        </div>
      )}

      {/* Header & Action Bar */}
      <div
        className={cn(
          "mb-6 flex-none transition-all",
          isUpgrading ? "mt-12" : "",
        )}
      >
        <h1 className="text-xl font-bold text-gray-800 mb-4">校本評語庫</h1>

        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 flex flex-wrap gap-4 justify-between items-center">
          {/* Left: Mode Toggle, Search & Filter */}
          <div className="flex gap-3 flex-1 min-w-[300px] items-center">
            {/* Mode Toggle */}
            <div className="bg-gray-100 p-1 rounded-lg flex items-center gap-1 flex-none">
              <button
                onClick={() => handleModeSwitch("basic")}
                className={cn(
                  "px-3 py-1.5 rounded-md text-xs font-medium transition-all flex items-center gap-1",
                  mode === "basic"
                    ? "bg-white text-gray-800 shadow-sm"
                    : "text-gray-500 hover:text-gray-700",
                )}
              >
                簡易版
              </button>
              <button
                onClick={() => handleModeSwitch("advanced")}
                className={cn(
                  "px-3 py-1.5 rounded-md text-xs font-medium transition-all flex items-center gap-1",
                  mode === "advanced"
                    ? "bg-white text-blue-600 shadow-sm"
                    : "text-gray-500 hover:text-gray-700",
                )}
              >
                進階版
              </button>
            </div>

            <div className="relative flex-1 max-w-md">
              <Search
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                size={18}
              />
              <input
                type="text"
                placeholder="搜尋評語..."
                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              />
            </div>

            {mode === "advanced" && (
              <div className="relative animate-in fade-in zoom-in-95 duration-200">
                <select className="appearance-none bg-white border border-gray-200 rounded-lg pl-4 pr-10 py-2 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer hover:border-gray-300 transition-colors">
                  <option>全部範疇</option>
                  {CATEGORIES.map((cat) => (
                    <option key={cat}>{cat}</option>
                  ))}
                </select>
                <Filter
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
                  size={14}
                />
              </div>
            )}
          </div>

          {/* Right: Actions */}
          <div className="flex gap-3">
            <button
              onClick={() => setAddModalOpen(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 shadow-sm transition-all"
            >
              <Plus size={16} /> 新增優異評語
            </button>
            <button
              onClick={() => setAddModalOpen(true)}
              className="bg-white hover:bg-blue-50 text-blue-600 border border-blue-200 px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 transition-all"
            >
              <Plus size={16} /> 新增一般評語
            </button>
            <button
              onClick={() => setAddModalOpen(true)}
              className="bg-white hover:bg-gray-50 text-gray-600 border border-gray-200 px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 transition-all"
            >
              <Plus size={16} /> 新增仍需努力評語
            </button>
          </div>
        </div>
      </div>

      {/* Kanban Board */}
      <div className="flex-1 overflow-hidden min-h-0">
        <div className="grid grid-cols-3 gap-6 h-full">
          {/* Column 1: Excellent */}
          <BoardColumn
            title="🌟 優異 (Excellent)"
            color="bg-yellow-50"
            borderColor="border-yellow-200"
            headerColor="text-yellow-700"
          >
            <CommentCard
              mode={mode}
              category="體能與健康"
              content="該幼兒能熟練地運用剪刀，手眼協調能力佳，能沿著複雜的曲線進行剪裁，邊緣整齊。"
              onDelete={() => setDeleteModalOpen(true)}
              onEdit={() =>
                handleEdit(
                  "該幼兒能熟練地運用剪刀，手眼協調能力佳，能沿著複雜的曲線進行剪裁，邊緣整齊。",
                  "體能與健康",
                )
              }
            />
            <CommentCard
              mode={mode}
              category="語文"
              content="能自信地運用完整的句子表達自己的想法，詞彙豐富，並能主動與同伴分享生活趣事。"
              onDelete={() => setDeleteModalOpen(true)}
              onEdit={() =>
                handleEdit(
                  "能自信地運用完整的句子表達自己的想法，詞彙豐富，並能主動與同伴分享生活趣事。",
                  "語文",
                )
              }
            />
          </BoardColumn>

          {/* Column 2: Average */}
          <BoardColumn
            title="⚖️ 一般 (Average)"
            color="bg-gray-50"
            borderColor="border-gray-200"
            headerColor="text-gray-700"
          >
            <CommentCard
              mode={mode}
              category="幼兒數學"
              content="能辨別基本的幾何圖形（如圓形、正方形），但在辨別相似圖形（如長方形與正方形）時偶爾需要提示。"
              onDelete={() => setDeleteModalOpen(true)}
              onEdit={() =>
                handleEdit(
                  "能辨別基本的幾何圖形（如圓形、正方形），但在辨別相似圖形（如長方形與正方形）時偶爾需要提示。",
                  "幼兒數學",
                )
              }
            />
            <CommentCard
              mode={mode}
              category={isUpgrading ? "未分類 / 其他" : "個人與群體"}
              content="願意參與群體活動，但在與同伴發生衝突時，仍需老師介入協助調解。"
              onDelete={() => setDeleteModalOpen(true)}
              onEdit={() =>
                handleEdit(
                  "願意參與群體活動，但在與同伴發生衝突時，仍需老師介入協助調解。",
                  isUpgrading ? "未分類 / 其他" : "個人與群體",
                )
              }
            />
          </BoardColumn>

          {/* Column 3: Needs Improvement */}
          <BoardColumn
            title="🎯 仍需努力 (Needs Improvement)"
            color="bg-red-50"
            borderColor="border-red-200"
            headerColor="text-red-700"
          >
            <CommentCard
              mode={mode}
              category="科學與科技"
              content="對探索活動興趣一般，較少主動觀察事物的變化，建議多鼓勵其參與簡單的科學小實驗。"
              onDelete={() => setDeleteModalOpen(true)}
              onEdit={() =>
                handleEdit(
                  "對探索活動興趣一般，較少主動觀察事物的變化，建議多鼓勵其參與簡單的科學小實驗。",
                  "科學與科技",
                )
              }
            />
            <CommentCard
              mode={mode}
              category="藝術與創意"
              content="在使用美勞工具（如膠水、畫筆）時控制力較弱，需要更多的手部肌肉訓練。"
              onDelete={() => setDeleteModalOpen(true)}
              onEdit={() =>
                handleEdit(
                  "在使用美勞工具（如膠水、畫筆）時控制力較弱，需要更多的手部肌肉訓練。",
                  "藝術與創意",
                )
              }
            />
          </BoardColumn>
        </div>
      </div>

      {/* Upgrade Confirmation Modal */}
      {showUpgradeModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden p-6 space-y-6">
            <div className="flex items-center gap-3 text-blue-600">
              <Sparkles size={28} className="fill-blue-100" />
              <h3 className="text-xl font-bold text-gray-900">
                升級至進階版校本評語庫？
              </h3>
            </div>

            <div className="space-y-4">
              <p className="text-gray-600 leading-relaxed">
                啟用進階版後，系統的 AI
                將會自動讀取您目前庫內的所有評語，並為它們標上對應的「六大範疇」標籤。
              </p>
              <p className="text-gray-600 leading-relaxed">
                有了這些標籤，日後生成結表評語時，AI
                將能更精準地模仿您的校本語氣！
              </p>
              <p className="text-xs text-gray-400 italic bg-gray-50 p-3 rounded-lg border border-gray-100">
                (若評語較多，AI 分析可能需要 1-2 分鐘，期間您可以繼續瀏覽網頁)
              </p>
            </div>

            <div className="flex gap-3 pt-2 justify-end">
              <button
                onClick={() => setShowUpgradeModal(false)}
                className="px-5 py-2.5 text-sm font-medium text-gray-600 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
              >
                取消
              </button>
              <button
                onClick={handleUpgrade}
                className="px-5 py-2.5 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all flex items-center gap-2"
              >
                <Rocket size={16} /> 立即升級
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-sm overflow-hidden p-6 text-center space-y-4">
            <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto text-red-600">
              <AlertTriangle size={24} />
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900">刪除評語</h3>
              <p className="text-sm text-gray-500 mt-2">
                確定要刪除這條評語嗎？此動作無法復原。
              </p>
            </div>
            <div className="flex gap-3 pt-2">
              <button
                onClick={() => setDeleteModalOpen(false)}
                className="flex-1 px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                取消
              </button>
              <button
                onClick={() => setDeleteModalOpen(false)}
                className="flex-1 px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-lg hover:bg-red-700 transition-colors"
              >
                確定刪除
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add New Comment Modal */}
      {addModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh]">
            <div className="p-4 border-b border-gray-100 flex justify-between items-center">
              <h3 className="font-bold text-lg text-gray-800">新增評語</h3>
              <button
                onClick={() => setAddModalOpen(false)}
                className="hover:bg-gray-100 p-1 rounded transition-colors text-gray-500"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-1 bg-gray-50 m-4 rounded-lg flex">
              <button
                onClick={() => setAddModalTab("single")}
                className={cn(
                  "flex-1 py-2 text-sm font-medium rounded-md transition-all flex items-center justify-center gap-2",
                  addModalTab === "single"
                    ? "bg-white text-blue-600 shadow-sm"
                    : "text-gray-500 hover:text-gray-700",
                )}
              >
                <FileText size={16} /> 單一新增
              </button>
              <button
                onClick={() => setAddModalTab("batch")}
                className={cn(
                  "flex-1 py-2 text-sm font-medium rounded-md transition-all flex items-center justify-center gap-2",
                  addModalTab === "batch"
                    ? "bg-white text-blue-600 shadow-sm"
                    : "text-gray-500 hover:text-gray-700",
                )}
              >
                <Upload size={16} /> 批量新增
              </button>
            </div>

            <div className="p-6 pt-0 flex-1 overflow-y-auto">
              {addModalTab === "single" ? (
                <div className="space-y-4">
                  <div className="space-y-2">
                    <textarea
                      className="w-full h-48 p-4 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none resize-none"
                      placeholder="請在此貼上或輸入評語內容..."
                    />
                    <p className="text-xs text-gray-500 flex items-center gap-1.5">
                      <span className="text-yellow-500">💡</span> 系統的 AI
                      將會自動為這段評語分析並標記對應的範疇。
                    </p>
                  </div>
                  <button
                    onClick={() => setAddModalOpen(false)}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2.5 rounded-lg text-sm font-medium shadow-sm transition-all"
                  >
                    儲存並讓 AI 自動分類
                  </button>
                </div>
              ) : (
                <div className="space-y-6 py-4">
                  <div className="text-center space-y-2">
                    <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center mx-auto text-blue-600 mb-2">
                      <FileText size={24} />
                    </div>
                    <p className="text-sm text-gray-600">
                      下載 Excel 範本，填寫多條評語後上傳。
                      <br />
                      系統 AI 將為所有評語自動分類。
                    </p>
                    <button className="text-blue-600 text-sm font-medium hover:underline flex items-center justify-center gap-1 mx-auto">
                      <Download size={14} /> 下載 Excel 範本
                    </button>
                  </div>

                  <div className="border-2 border-dashed border-gray-200 rounded-xl p-8 text-center hover:border-blue-400 hover:bg-blue-50/50 transition-all cursor-pointer group">
                    <Upload
                      className="mx-auto text-gray-400 group-hover:text-blue-500 mb-3"
                      size={32}
                    />
                    <p className="text-sm text-gray-500 group-hover:text-blue-600">
                      拖曳檔案至此或點擊上傳
                    </p>
                    <p className="text-xs text-gray-400 mt-1">
                      支援 .xlsx, .xls 格式
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Edit Comment Modal */}
      {editModalOpen && editingComment && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh]">
            <div className="p-4 border-b border-gray-100 flex justify-between items-center">
              <h3 className="font-bold text-lg text-gray-800">編輯評語</h3>
              <button
                onClick={() => setEditModalOpen(false)}
                className="hover:bg-gray-100 p-1 rounded transition-colors text-gray-500"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-6 flex-1 overflow-y-auto space-y-5">
              {/* Text Editor Area */}
              <div className="border border-gray-200 rounded-lg overflow-hidden focus-within:ring-2 focus-within:ring-blue-500 focus-within:border-transparent transition-all">
                {/* Toolbar */}
                <div className="bg-gray-50 border-b border-gray-200 p-2 flex items-center gap-1">
                  <button
                    className="p-1.5 hover:bg-gray-200 rounded text-gray-600 transition-colors"
                    title="Bold"
                  >
                    <Bold size={16} />
                  </button>
                  <button
                    className="p-1.5 hover:bg-gray-200 rounded text-gray-600 transition-colors"
                    title="Italic"
                  >
                    <Italic size={16} />
                  </button>
                  <button
                    className="p-1.5 hover:bg-gray-200 rounded text-gray-600 transition-colors"
                    title="Underline"
                  >
                    <Underline size={16} />
                  </button>
                  <div className="w-px h-4 bg-gray-300 mx-1"></div>
                  <button
                    className="p-1.5 hover:bg-gray-200 rounded text-gray-600 transition-colors"
                    title="Text Color"
                  >
                    <Type size={16} />
                  </button>
                  <button
                    className="p-1.5 hover:bg-gray-200 rounded text-gray-600 transition-colors"
                    title="Bullet List"
                  >
                    <List size={16} />
                  </button>
                </div>

                {/* Text Area */}
                <textarea
                  className="w-full h-48 p-4 text-sm text-gray-800 leading-relaxed outline-none resize-none"
                  defaultValue={editingComment.content}
                />
              </div>

              {/* Category Tag Settings */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">
                  評語範疇
                </label>
                <div className="relative">
                  <select
                    defaultValue={editingComment.category}
                    className="w-full appearance-none bg-white border border-gray-200 rounded-lg pl-4 pr-10 py-2.5 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer hover:border-gray-300 transition-colors"
                  >
                    {CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
                    size={16}
                  />
                </div>
              </div>
            </div>

            {/* Footer Actions */}
            <div className="p-4 border-t border-gray-100 bg-gray-50 flex justify-end gap-3">
              <button
                onClick={() => setEditModalOpen(false)}
                className="px-4 py-2 text-sm font-medium text-gray-600 bg-white border border-gray-200 rounded-lg hover:bg-gray-100 transition-colors"
              >
                取消
              </button>
              <button
                onClick={() => setEditModalOpen(false)}
                className="px-6 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 shadow-sm transition-colors"
              >
                儲存
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function BoardColumn({
  title,
  color,
  borderColor,
  headerColor,
  children,
}: {
  title: string;
  color: string;
  borderColor: string;
  headerColor: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "flex flex-col h-full rounded-xl border overflow-hidden",
        color,
        borderColor,
      )}
    >
      <div
        className={cn(
          "p-4 font-bold text-sm border-b",
          borderColor,
          headerColor,
        )}
      >
        {title}
      </div>
      <div className="flex-1 p-4 overflow-y-auto space-y-3">{children}</div>
    </div>
  );
}

function CommentCard({
  category,
  content,
  onDelete,
  onEdit,
  mode,
}: {
  category: string;
  content: string;
  onDelete: () => void;
  onEdit: () => void;
  mode: "basic" | "advanced";
}) {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(category);

  // Close dropdown when clicking outside would be handled by a global listener in a real app,
  // but for this demo we'll just rely on the toggle.

  return (
    <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 hover:shadow-md transition-shadow group cursor-pointer flex gap-3 relative z-0 hover:z-10">
      {/* Drag Handle */}
      <div className="text-gray-300 cursor-grab mt-1 hover:text-gray-500 transition-colors">
        <GripVertical size={16} />
      </div>

      <div className="flex-1 min-w-0">
        {mode === "advanced" && (
          <div className="relative flex justify-between items-start mb-2 animate-in fade-in slide-in-from-top-1 duration-200">
            <button
              onClick={(e) => {
                e.stopPropagation();
                setIsDropdownOpen(!isDropdownOpen);
              }}
              className={cn(
                "text-[10px] px-2 py-0.5 rounded-full font-medium flex items-center gap-1 hover:opacity-80 transition-opacity",
                CATEGORY_STYLES[selectedCategory] ||
                  "bg-gray-100 text-gray-700",
              )}
            >
              <Tag size={10} /> {selectedCategory}{" "}
              <ChevronDown size={10} className="opacity-50" />
            </button>

            {isDropdownOpen && (
              <div className="absolute top-full left-0 mt-1 w-40 bg-white rounded-lg shadow-xl border border-gray-100 py-1 z-50 animate-in fade-in zoom-in-95 duration-150">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedCategory(cat);
                      setIsDropdownOpen(false);
                    }}
                    className={cn(
                      "w-full text-left px-3 py-2 text-xs hover:bg-gray-50 transition-colors flex items-center gap-2",
                      cat === selectedCategory
                        ? "text-blue-600 font-medium bg-blue-50"
                        : "text-gray-600",
                    )}
                  >
                    <div className="w-3 flex-none">
                      {cat === selectedCategory && <Check size={12} />}
                    </div>
                    <span>{cat}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
        <p className="text-sm text-gray-700 leading-relaxed mb-4 line-clamp-3">
          {content}
        </p>
        <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onEdit();
            }}
            className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors"
            title="編輯"
          >
            <Edit2 size={14} />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onDelete();
            }}
            className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors"
            title="刪除"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
