import React, { useState } from 'react';
import { 
  Home, 
  List, 
  Settings, 
  FileText, 
  BarChart2, 
  Users, 
  Shield, 
  ChevronRight, 
  Menu,
  LayoutDashboard,
  PenTool,
  BookOpen
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface SidebarProps {
  currentScreen: string;
  setCurrentScreen: (screen: string) => void;
}

export function Sidebar({ currentScreen, setCurrentScreen }: SidebarProps) {
  return (
    <div className="w-64 bg-white h-screen border-r border-gray-200 flex flex-col fixed left-0 top-0 z-10 font-sans">
      {/* Logo Area */}
      <div className="p-4 flex items-center gap-3 border-b border-gray-100">
        <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">
          K
        </div>
        <div>
          <h1 className="text-sm font-bold text-gray-800">EVI 行政管理平台</h1>
          <p className="text-[10px] text-gray-500">中華基督教會元朗堂真光幼稚園</p>
        </div>
      </div>

      {/* User Profile */}
      <div className="p-4 bg-gray-50 m-2 rounded-lg flex items-center gap-3">
        <div className="w-10 h-10 bg-pink-200 rounded-full flex items-center justify-center text-pink-600 font-bold">
          A
        </div>
        <div>
          <p className="text-xs font-bold text-gray-700">admin</p>
          <p className="text-[10px] text-gray-500">系統管理員</p>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto py-2">
        <NavItem icon={<Home size={18} />} label="主頁面" />
        
        <div className="px-4 py-2 text-[10px] text-gray-400 font-bold mt-2">基本設置</div>
        <NavItem icon={<List size={18} />} label="評估任務列表" />
        <NavItem icon={<LayoutDashboard size={18} />} label="自動化總評" />
        <NavItem icon={<Settings size={18} />} label="分值方案設定" />

        <div className="px-4 py-2 text-[10px] text-gray-400 font-bold mt-2">進行評分</div>
        <NavItem 
          icon={<PenTool size={18} />} 
          label="進行評估" 
          active={currentScreen === 'edit'} 
          onClick={() => setCurrentScreen('edit')}
        />
        <NavItem icon={<FileText size={18} />} label="生成評量報告" />
        <NavItem icon={<BarChart2 size={18} />} label="評估表現分析" />
        
        {/* New Link for the Library View */}
        <NavItem 
          icon={<BookOpen size={18} />} 
          label="校本評語庫" 
          active={currentScreen === 'library'}
          onClick={() => setCurrentScreen('library')}
          className="text-blue-600"
        />

        <div className="px-4 py-2 text-[10px] text-gray-400 font-bold mt-2">帳號管理</div>
        <NavItem icon={<Users size={18} />} label="教職員管理" />
        <NavItem icon={<Shield size={18} />} label="權限管理" />
      </div>
    </div>
  );
}

function NavItem({ icon, label, active, onClick, className }: { icon: React.ReactNode, label: string, active?: boolean, onClick?: () => void, className?: string }) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "w-full flex items-center gap-3 px-6 py-3 text-sm transition-colors text-left",
        active ? "text-blue-600 bg-blue-50 border-r-2 border-blue-600" : "text-gray-600 hover:bg-gray-50",
        className
      )}
    >
      {icon}
      <span>{label}</span>
    </button>
  );
}
