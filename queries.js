/*------------------------------ Starter Code ------------------------------*/

const dotenv = require('dotenv');
dotenv.config();

const mongoose = require('mongoose');
const Todo = require('./models/todo.js');

const User = require('./models/user.js');

const connect = async () => {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log('Connected to MongoDB');
  await runQueries();

  await mongoose.disconnect();
  console.log('Disconnected from MongoDB');
  process.exit();
};

connect();

/*----------------------------- Query Functions -----------------------------*/

const createTodo = async () => {
  const todoData = {
    text: 'learn React',
    isComplete: false,
  };
  const todo = await Todo.create(todoData);
  console.log('New todo:', todo);
};

const findTodos = async () => {
  const todos = await Todo.find({}).populate('assignee');
  console.log('All todos:', todos);
};

const createSubtask = async () => {
  // Assume that the todo we want to create a
  // sub-task for has the following id:
  const todoId = "68e2e8246cf8d814554ef384";
  // Look up the todo by id, assign the returned object to `todo`
  const todo = await Todo.findById(todoId);

  const subtaskData = {
    text: "Learn how props work",
    isComplete: false,
  };

  // Push the new sub-task data into the subtasks array on the todo:
  const subtask = todo.subtasks.push(subtaskData);
  // Save the parent document:
  await todo.save();
  console.log("Modified todo:", todo);
};

const findSubtask = async () => {
  const todoId = '68e2e8246cf8d814554ef384';
  const subtaskId = '68e2e84a04cd3c34c3b5c36b';

  const todo = await Todo.findById(todoId);
  const subtask = todo.subtasks.id(subtaskId);

  console.log('Subdocument:', subtask);
};

const removeSubtask = async () => {
  const todoId = '68e2e8246cf8d814554ef384';
  const subtaskId = '68e2e84a04cd3c34c3b5c36b';

  const todo = await Todo.findById(todoId);
  todo.subtasks.pull(subtaskId);
  await todo.save();

  console.log('Updated document:', todo);
}

const updateSubtask = async () => {
  const todoId = '68e2e8246cf8d814554ef384';
  const subtaskId = '68e2f9a0193defac63307c46';

  const todo = await Todo.findById(todoId);
  const subtask = todo.subtasks.id(subtaskId);

  subtask.isComplete = true;
  await todo.save();

  console.log('Updated document:', todo);
};

const findParentAndRemoveSubtask = async () => {
  const foundTodo = await Todo.findOne({
    'subtasks.text': 'Learn how props work'
  });

  const foundSubtask = foundTodo.subtasks.find((subtask) => {
    return subtask.text === 'Learn how props work'
  });

  foundSubtask.deleteOne();

  await foundTodo.save();
  console.log('Updated todo', foundTodo);
};

const createUser = async () => {
  const userData = {
    name: 'Alex',
    email: 'alex@mail.com',
  };
  const user = await User.create(userData);
  console.log('New user:', user);
};

const assignTodo = async () => {
  const todoId = '68e2e8246cf8d814554ef384';
  const userId = '68e32ae8c9b3c5c65a236280';

  const updatedTodo = await Todo.findByIdAndUpdate(
    todoId,
    {assignee: userId},
    {new: true}
  );

  console.log('Updated document:', updatedTodo);
};

/*------------------------------- Run Queries -------------------------------*/

const runQueries = async () => {
  console.log("Queries running.");
  await findTodos();
};
