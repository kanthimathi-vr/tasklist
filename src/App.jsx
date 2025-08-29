import React from 'react';
import TaskList from './TaskList';

function App() {
  const tasks = [
    "Finish React homework",
    "Read about Tailwind",
    "Buy groceries",
    "Walk the dog",
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-200 to-blue-300 flex items-center justify-center">
      <TaskList tasks={tasks} />
    </div>
  );
}

export default App;
