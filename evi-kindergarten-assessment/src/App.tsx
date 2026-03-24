import React, { useState } from 'react';
import { Sidebar } from '@/components/Sidebar';
import { EditCommentScreen } from '@/components/EditCommentScreen';
import { CommentLibraryScreen } from '@/components/CommentLibraryScreen';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('edit');

  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar currentScreen={currentScreen} setCurrentScreen={setCurrentScreen} />
      <main className="flex-1 ml-64 overflow-auto">
        {currentScreen === 'edit' ? <EditCommentScreen /> : <CommentLibraryScreen />}
      </main>
    </div>
  );
}
