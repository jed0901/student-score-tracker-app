import React from 'react';
import { PlusIcon, UndoIcon, DownloadIcon, UploadIcon, ResetIcon } from './icons';

interface HeaderProps {
  onAddStudent: () => void;
  onUndo: () => void;
  canUndo: boolean;
  onExport: () => void;
  onImportClick: () => void;
  onReset: () => void;
  isAdding: boolean;
}

const Header: React.FC<HeaderProps> = ({ onAddStudent, onUndo, canUndo, onExport, onImportClick, onReset, isAdding }) => {
  return (
    <header className="bg-white dark:bg-slate-800 shadow-md sticky top-0 z-10">
      <div className="container mx-auto px-4 sm:px-6 md:px-8 py-4 flex justify-between items-center">
        <h1 className="text-xl sm:text-2xl font-bold text-indigo-600 dark:text-indigo-400">
          <i className="fas fa-user-graduate mr-2"></i>
          학생 점수 관리 시스템
        </h1>
        <div className="flex items-center gap-2">
           <button
            onClick={onImportClick}
            title="데이터 가져오기 (JSON)"
            className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-700 rounded-md hover:bg-slate-200 dark:hover:bg-slate-600 focus:outline-none focus:ring-2 focus:ring-slate-500 focus:ring-offset-2 dark:focus:ring-offset-slate-800 transition-colors"
          >
            <UploadIcon className="w-4 h-4" />
            <span className="hidden sm:inline">가져오기</span>
          </button>
           <button
            onClick={onExport}
            title="데이터 내보내기 (JSON)"
            className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-700 rounded-md hover:bg-slate-200 dark:hover:bg-slate-600 focus:outline-none focus:ring-2 focus:ring-slate-500 focus:ring-offset-2 dark:focus:ring-offset-slate-800 transition-colors"
          >
            <DownloadIcon className="w-4 h-4" />
            <span className="hidden sm:inline">내보내기</span>
          </button>
          <button
            onClick={onUndo}
            disabled={!canUndo}
            title="마지막 작업 실행 취소"
            className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-700 rounded-md hover:bg-slate-200 dark:hover:bg-slate-600 focus:outline-none focus:ring-2 focus:ring-slate-500 focus:ring-offset-2 dark:focus:ring-offset-slate-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <UndoIcon className="w-4 h-4" />
            <span className="hidden sm:inline">실행 취소</span>
          </button>
           <button
            onClick={onReset}
            title="모든 데이터 초기화"
            className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-700 rounded-md hover:bg-red-100 dark:hover:bg-red-900/50 hover:text-red-600 dark:hover:text-red-400 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 dark:focus:ring-offset-slate-800 transition-colors"
          >
            <ResetIcon className="w-4 h-4" />
            <span className="hidden sm:inline">초기화</span>
          </button>
          <button
            onClick={onAddStudent}
            disabled={isAdding}
            className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-white bg-indigo-600 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 dark:focus:ring-offset-slate-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <PlusIcon className="w-4 h-4" />
            <span className="hidden sm:inline">학생 추가</span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;