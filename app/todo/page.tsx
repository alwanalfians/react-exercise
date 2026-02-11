"use client";
import { useState } from "react";
import PageTitle from "../utils/pageTitle";

export default function ToDo() {
  PageTitle("Simple To Do App");

  const [todoList, setTodoList] = useState<string[]>([]);

  const addTask = (task: string) => {
    if (task.trim().length !== 0) {
      setTodoList([...todoList, task]);
    } else {
      alert("Task cannot be empty");
    }
  };

  const deleteTask = (index: number) => {
    const newList = todoList.filter((_, id) => id !== index);

    setTodoList(newList);
  };

  const editTask = (index: number, newTask: string) => {
    const newList = todoList.map((task, id) => (id === index ? newTask : task));

    setTodoList(newList);
  };

  const handleEditTask = (index: number, currentTask: string) => {
    const newTask = prompt("Edit task", currentTask) as string;

    if (newTask !== null && newTask.trim().length > 0) {
      editTask(index, newTask);
    } else if (newTask !== null) {
      alert("Task cannot be empty");
    }
  };

  return (
    <div className="flex min-h-screen font-sans">
      <main className="flex flex-col p-24">
        <h1 className="text-4xl font-bold text-gray-900">Simple To Do</h1>
        <div className="mt-12">
          <div className="flex">
            <input
              type="text"
              placeholder="Enter a new task"
              className="border border-gray-300 rounded-md p-2 px-4 mr-4"
              id="new-task-input"
              onKeyDownCapture={(e) => {
                const input = e.target as HTMLInputElement;
                const value = input.value.trim();
                if (e.key === "Enter") {
                  addTask(value);
                  input.value = "";
                }
              }}
            />
            <button
              className="bg-blue-500 text-white px-4 py-2 rounded-md cursor-pointer hover:bg-blue-600"
              id="add-task-button"
              onClick={() => {
                const input = document.getElementById(
                  "new-task-input",
                ) as HTMLInputElement;

                const value = input.value.trim();

                addTask(value);
                input.value = "";
              }}
            >
              Add Task
            </button>
          </div>
          <ul className="mt-8 space-y-4">
            {todoList.length === 0
              ? "no tasks yet"
              : todoList.map((task, index) => (
                  <li key={index} className="flex justify-between">
                    <span>- {task}</span>
                    <div className="flex">
                      <button>
                        <span
                          className="text-green-500 hover:underline mr-4"
                          onClick={() => handleEditTask(index, task)}
                        >
                          edit
                        </span>
                      </button>
                      <button
                        className="text-red-500 hover:underline"
                        onClick={() => deleteTask(index)}
                      >
                        x
                      </button>
                    </div>
                  </li>
                ))}
          </ul>
        </div>
      </main>
    </div>
  );
}
