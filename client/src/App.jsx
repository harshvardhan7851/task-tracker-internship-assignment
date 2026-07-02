import React, { useState, useEffect } from 'react';
import { Toaster, toast } from 'react-hot-toast';
import { getTasks, createTask, updateTask, deleteTask } from './api';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import { CheckSquare, SlidersHorizontal } from 'lucide-react';

function App() {
  const [tasks, setTasks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [editingTask, setEditingTask] = useState(null);
  
  // Filters and Sorting
  const [statusFilter, setStatusFilter] = useState('all');
  const [sortOption, setSortOption] = useState('createdAt');

  useEffect(() => {
    fetchTasks();
  }, [statusFilter, sortOption]);

  const fetchTasks = async () => {
    setIsLoading(true);
    try {
      const data = await getTasks(statusFilter, sortOption);
      setTasks(data);
    } catch (error) {
      toast.error('Failed to load tasks');
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddTask = async (taskData) => {
    const newTask = await createTask(taskData);
    setTasks(prev => [newTask, ...prev]);
    toast.success('Task added successfully');
  };

  const handleUpdateTask = async (id, taskData) => {
    const updatedTask = await updateTask(id, taskData);
    setTasks(prev => prev.map(task => task._id === id ? updatedTask : task));
    setEditingTask(null);
    toast.success('Task updated successfully');
  };

  const handleDeleteTask = async (id) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await deleteTask(id);
        setTasks(prev => prev.filter(task => task._id !== id));
        toast.success('Task deleted successfully');
      } catch (error) {
        toast.error('Failed to delete task');
      }
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      const updatedTask = await updateTask(id, { status: newStatus });
      setTasks(prev => prev.map(task => task._id === id ? updatedTask : task));
      toast.success(`Task marked as ${newStatus}`);
    } catch (error) {
      toast.error('Failed to update status');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8 font-sans">
      <Toaster position="top-right" />
      
      <div className="max-w-3xl mx-auto">
        <header className="flex items-center gap-3 mb-8 pb-4 border-b border-gray-200">
          <div className="bg-blue-600 p-2 rounded-lg">
            <CheckSquare className="text-white h-6 w-6" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Task Tracker</h1>
        </header>

        <TaskForm 
          onTaskAdded={handleAddTask} 
          editingTask={editingTask}
          onTaskUpdated={handleUpdateTask}
          onCancelEdit={() => setEditingTask(null)}
        />

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
            <h2 className="text-xl font-semibold text-gray-800">Your Tasks</h2>
            
            <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
              <div className="flex items-center gap-2 text-sm text-gray-600 bg-gray-100 px-3 py-1.5 rounded-md">
                <SlidersHorizontal size={16} />
                <span className="font-medium">Filter:</span>
                <select 
                  value={statusFilter} 
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="bg-transparent border-none focus:ring-0 cursor-pointer text-gray-800 font-medium"
                >
                  <option value="all">All</option>
                  <option value="pending">Pending</option>
                  <option value="completed">Completed</option>
                </select>
              </div>

              <div className="flex items-center gap-2 text-sm text-gray-600 bg-gray-100 px-3 py-1.5 rounded-md">
                <span className="font-medium">Sort:</span>
                <select 
                  value={sortOption} 
                  onChange={(e) => setSortOption(e.target.value)}
                  className="bg-transparent border-none focus:ring-0 cursor-pointer text-gray-800 font-medium"
                >
                  <option value="createdAt">Newest First</option>
                  <option value="dueDate">Due Date</option>
                </select>
              </div>
            </div>
          </div>

          <TaskList 
            tasks={tasks} 
            isLoading={isLoading}
            onEdit={setEditingTask}
            onDelete={handleDeleteTask}
            onStatusChange={handleStatusChange}
          />
        </div>
      </div>
    </div>
  );
}

export default App;
