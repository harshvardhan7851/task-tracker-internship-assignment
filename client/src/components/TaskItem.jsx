import React from 'react';
import { Pencil, Trash2, CheckCircle, Circle, Clock } from 'lucide-react';

const TaskItem = ({ task, onEdit, onDelete, onStatusChange }) => {
  const isCompleted = task.status === 'completed';

  const formatDate = (dateString) => {
    if (!dateString) return null;
    const date = new Date(dateString);
    return date.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const isOverdue = task.dueDate && new Date(task.dueDate) < new Date() && !isCompleted;

  return (
    <div className={`p-4 mb-3 rounded-lg border transition-all hover:shadow-md flex items-start gap-4 ${isCompleted ? 'bg-gray-50 border-gray-200' : 'bg-white border-gray-200'}`}>
      <button 
        onClick={() => onStatusChange(task._id, isCompleted ? 'pending' : 'completed')}
        className={`mt-1 flex-shrink-0 transition-colors ${isCompleted ? 'text-green-500 hover:text-green-600' : 'text-gray-400 hover:text-blue-500'}`}
      >
        {isCompleted ? <CheckCircle size={24} /> : <Circle size={24} />}
      </button>

      <div className="flex-grow min-w-0">
        <h3 className={`text-lg font-medium truncate ${isCompleted ? 'text-gray-500 line-through' : 'text-gray-800'}`}>
          {task.title}
        </h3>
        {task.description && (
          <p className={`text-sm mt-1 mb-2 ${isCompleted ? 'text-gray-400' : 'text-gray-600'}`}>
            {task.description}
          </p>
        )}
        
        <div className="flex items-center gap-4 text-xs mt-2">
          {task.dueDate && (
            <span className={`flex items-center gap-1 ${isOverdue ? 'text-red-500 font-medium' : 'text-gray-500'}`}>
              <Clock size={14} />
              {isOverdue ? 'Overdue: ' : 'Due: '}
              {formatDate(task.dueDate)}
            </span>
          )}
          <span className="text-gray-400">
            Created: {formatDate(task.createdAt)}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-2 flex-shrink-0 ml-2">
        <button 
          onClick={() => onEdit(task)}
          className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-full transition-colors"
          title="Edit"
        >
          <Pencil size={18} />
        </button>
        <button 
          onClick={() => onDelete(task._id)}
          className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-full transition-colors"
          title="Delete"
        >
          <Trash2 size={18} />
        </button>
      </div>
    </div>
  );
};

export default TaskItem;
