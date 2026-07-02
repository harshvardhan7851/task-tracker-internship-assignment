import Task from '../models/Task.js';

// Get all tasks (with optional filtering and sorting)
export const getTasks = async (req, res) => {
  try {
    const { status, sort } = req.query;
    
    // Filtering
    const filter = {};
    if (status && status !== 'all') {
      filter.status = status;
    }
    
    // Sorting
    let sortOption = {};
    if (sort === 'dueDate') {
      sortOption.dueDate = 1; // Ascending
    } else if (sort === 'createdAt') {
      sortOption.createdAt = -1; // Descending (newest first)
    } else {
      sortOption.createdAt = -1; // Default
    }

    const tasks = await Task.find(filter).sort(sortOption);
    res.status(200).json(tasks);
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

// Create a new task
export const createTask = async (req, res) => {
  try {
    const { title, description, dueDate } = req.body;
    
    if (!title || title.trim() === '') {
      return res.status(400).json({ message: 'Title is required' });
    }
    
    const newTask = new Task({
      title,
      description,
      dueDate,
    });
    
    const savedTask = await newTask.save();
    res.status(201).json(savedTask);
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

// Update a task
export const updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;
    
    const updatedTask = await Task.findByIdAndUpdate(id, updates, { new: true, runValidators: true });
    
    if (!updatedTask) {
      return res.status(404).json({ message: 'Task not found' });
    }
    
    res.status(200).json(updatedTask);
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

// Delete a task
export const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;
    
    const deletedTask = await Task.findByIdAndDelete(id);
    
    if (!deletedTask) {
      return res.status(404).json({ message: 'Task not found' });
    }
    
    res.status(200).json({ message: 'Task deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};
