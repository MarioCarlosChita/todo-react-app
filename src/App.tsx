import React, { useState } from "react";
import ListTable, { Task } from "./components/ListTable";

function App() {
  const [tasks, setTask] = useState<Array<Task>>([]);

  const [name, setName] = useState("");

  const onHandlerClicked = (task: Task, checked: boolean) => {
    const updatedTasks = tasks.map((t) =>
      t.id === task.id ? { ...t, isComplete: checked } : t,
    );
    setTask(updatedTasks);
  };

  const onHandlerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let task: Task = {
      id: tasks.length + 1,
      name: name,
      isComplete: false,
    };
    setTask([...tasks, task]);
    setName("");
  };

  return (
    <div>
      <form onSubmit={onHandlerSubmit}>
        <div>
          <label> Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
          ></input>
        </div>
        <div>
          <button type="submit">Add</button>
        </div>
      </form>
      <br></br>
      <div>
        <ListTable tasks={tasks} onClick={onHandlerClicked}></ListTable>
      </div>
    </div>
  );
}

export default App;
