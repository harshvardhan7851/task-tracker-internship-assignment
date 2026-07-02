import React from 'react';
import TaskItem from './TaskItem';
import { ListTodo } from 'lucide-react';

const TaskList = ({ tasks, onEdit, onDelete, onStatusChange, isLoading }) => {
  if (isLoading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (tasks.length === 0) {
    return (
      <div className="text-center py-16 px-4 bg-gray-50 rounded-lg border border-dashed border-gray-300">
        <ListTodo className="mx-auto h-12 w-12 text-gray-400 mb-3" />
        <h3 className="text-lg font-medium text-gray-900">No tasks found</h3>
        <p className="text-gray-500 mt-1">Get started by creating a new task above.</p>
      </div>
    );
  }

  return (
    <div className="space-y-1">
      {tasks.map((task) => (
        <TaskItem 
          key={task._id} 
          task={task} 
          onEdit={onEdit} 
          onDelete={onDelete}
          onStatusChange={onStatusChange}
        />
      ))}
    </div>
  );
};

export default TaskList;
