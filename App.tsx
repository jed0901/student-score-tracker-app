import React, { useState, useEffect, useCallback, useRef } from 'react';
import type { Student } from './types';
import Header from './components/Header';
import StudentCard from './components/StudentCard';
import AddStudentCard from './components/AddStudentCard';
import { PlusIcon } from './components/icons';

const App: React.FC = () => {
  const [students, setStudents] = useState<Student[]>([]);
  const [previousStudents, setPreviousStudents] = useState<Student[] | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Load students from localStorage on initial render
  useEffect(() => {
    try {
      const savedStudents = localStorage.getItem('student-score-tracker');
      if (savedStudents) {
        setStudents(JSON.parse(savedStudents));
      }
    } catch (error) {
      console.error("저장된 학생 데이터를 불러오는 데 실패했습니다:", error);
    }
  }, []);

  // Save students to localStorage whenever they change
  useEffect(() => {
    try {
      localStorage.setItem('student-score-tracker', JSON.stringify(students));
    } catch (error) {
      console.error("학생 데이터를 저장하는 데 실패했습니다:", error);
    }
  }, [students]);

  const updateStateAndUndo = useCallback((newState: Student[] | ((prevState: Student[]) => Student[])) => {
    setStudents(prevState => {
      setPreviousStudents(prevState); // 현재 상태를 undo를 위해 저장
      if (typeof newState === 'function') {
        return newState(prevState);
      }
      return newState;
    });
  }, []);

  const handleAddStudent = () => {
    setIsAdding(true);
  };

  const handleSaveNewStudents = (names: string[]) => {
    const newStudents: Student[] = names.map((name, index) => ({
      id: `student-${Date.now()}-${index}`,
      name: name.trim(),
      count: 0,
      history: [],
    }));

    if (newStudents.length > 0) {
      updateStateAndUndo(prev => [...newStudents, ...prev]);
    }
    setIsAdding(false);
  };
  
  const handleCancelAddStudent = () => {
    setIsAdding(false);
  };

  const handleUpdateStudent = useCallback((updatedStudent: Student) => {
    updateStateAndUndo(prev =>
      prev.map(s => (s.id === updatedStudent.id ? updatedStudent : s))
    );
  }, [updateStateAndUndo]);

  const handleDeleteStudent = useCallback((studentId: string) => {
    if (window.confirm("정말로 이 학생을 삭제하시겠습니까? 모든 기록이 사라집니다.")) {
      updateStateAndUndo(prev => prev.filter(s => s.id !== studentId));
    }
  }, [updateStateAndUndo]);

  const handleUndo = () => {
    if (previousStudents) {
      setStudents(previousStudents);
      setPreviousStudents(null); // 한 번만 실행 취소 가능
    }
  };
  
  const handleExportData = () => {
    try {
      const dataStr = JSON.stringify(students, null, 2);
      const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
      
      const exportFileDefaultName = `student_data_${new Date().toISOString().slice(0,10)}.json`;
      
      const linkElement = document.createElement('a');
      linkElement.setAttribute('href', dataUri);
      linkElement.setAttribute('download', exportFileDefaultName);
      linkElement.click();
    } catch (error) {
      console.error("데이터 내보내기에 실패했습니다:", error);
      alert("데이터 내보내기에 실패했습니다.");
    }
  };

  const handleImportData = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const text = e.target?.result;
        if (typeof text === 'string') {
          const importedStudents: Student[] = JSON.parse(text);
          // Basic validation
          if (Array.isArray(importedStudents) && importedStudents.every(s => s.id && s.name && typeof s.count === 'number' && Array.isArray(s.history))) {
            if (window.confirm("데이터를 가져오면 현재 데이터가 덮어씌워집니다. 계속하시겠습니까?")) {
              updateStateAndUndo(importedStudents);
              alert("데이터를 성공적으로 가져왔습니다.");
            }
          } else {
            throw new Error("Invalid file format");
          }
        }
      } catch (error) {
        console.error("데이터 가져오기에 실패했습니다:", error);
        alert("데이터 파일이 유효하지 않거나 읽는 데 실패했습니다.");
      } finally {
        // Reset file input to allow importing the same file again
        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
      }
    };
    reader.readAsText(file);
  };

  const handleResetData = () => {
    if (window.confirm("정말로 모든 학생 데이터를 초기화하시겠습니까? 이 작업은 되돌릴 수 없습니다.")) {
        updateStateAndUndo([]);
        alert("모든 데이터가 초기화되었습니다.");
    }
  };
  
  const triggerFileInput = () => {
    fileInputRef.current?.click();
  }

  return (
    <div className="min-h-screen font-sans">
      <Header
        onAddStudent={handleAddStudent}
        onUndo={handleUndo}
        canUndo={previousStudents !== null}
        onExport={handleExportData}
        onImportClick={triggerFileInput}
        onReset={handleResetData}
        isAdding={isAdding}
      />
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleImportData}
        className="hidden"
        accept="application/json"
      />
      <main className="p-4 sm:p-6 md:p-8">
        {students.length > 0 || isAdding ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {isAdding && (
              <AddStudentCard onSave={handleSaveNewStudents} onCancel={handleCancelAddStudent} />
            )}
            {students.map(student => (
              <StudentCard
                key={student.id}
                student={student}
                onUpdate={handleUpdateStudent}
                onDelete={handleDeleteStudent}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 px-6 bg-white dark:bg-slate-800 rounded-lg shadow-md">
            <h2 className="text-2xl font-semibold text-slate-600 dark:text-slate-300 mb-4">학생 데이터가 없습니다.</h2>
            <p className="text-slate-500 dark:text-slate-400 mb-6">오른쪽 상단의 '학생 추가' 버튼을 눌러 첫 학생을 등록해보세요.</p>
            <button
              onClick={handleAddStudent}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 dark:focus:ring-offset-slate-900 transition-colors"
            >
              <PlusIcon className="w-5 h-5" />
              학생 추가하기
            </button>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;