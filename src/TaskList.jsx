import React from 'react';

const TaskList = ({ tasks = [] }) => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-lg max-w-md mx-auto mt-16">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">📝 Task List</h2>
      {tasks.length === 0 ? (
        <p className="text-gray-500">No tasks available.</p>
      ) : (
        <ul className="list-disc list-inside space-y-2 text-gray-700">
          {tasks.map((task, index) => (
            <li key={index} className="hover:text-indigo-600 transition">
              {task}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default TaskList;
