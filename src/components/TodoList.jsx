import React, { useState } from "react";

const TodoList = () => {
  const [task, setTask] = useState("");
  const [allTasks, setAllTasks] = useState([]);

  const addTask = () => {
    if (task.trim() === "") return;
    setAllTasks([...allTasks, { id: Date.now(), text: task }]);
    setTask("");
  };

  // delete task functionality
  const deletTask = (id) => {
    setAllTasks(allTasks.filter((task) => task.id !== id));
  };

  //
  return (
    <div>
      <h1 className="font-bold text-2xl">Todo List</h1>
      <div className="flex gap-1 my-4">
        <input
          value={task}
          onChange={(e) => setTask(e.target.value)}
          type="text"
          name="text"
          id="text"
          placeholder="Enter a task"
          className="p-2 border grow rounded "
        />
        <button
          onClick={addTask}
          className="bg-blue-500 rounded px-4 py-2 text-white"
        >
          Add Task
        </button>
      </div>

      {/* show task */}
      <div className="">
        {allTasks.length > 0 ? (
          <ul className="mt-4 space-y-2">
            {allTasks.map((task, index) => (
              <li
                key={index}
                className="flex justify-between items-center gray-200 shadow-sm p-2 "
              >
                <span>{task.text}</span>
                <button
                  onClick={() => deletTask(task.id)}
                  className="bg-red-500 px-2 py-1 rounded text-white"
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-gray-500">No task yet. Add more!</p>
        )}
      </div>
    </div>
  );
};

export default TodoList;
