export interface Task {
  id: number;
  name: string;
  isComplete: boolean;
}

interface Props {
  tasks: Array<Task>;
  onClick: (task: Task, checked: boolean) => void;
}

export default function ListTable({ tasks, onClick }: Props) {
  return (
    <div>
      <table>
        <thead>
          <tr>
            <th> Name</th>
            <th> Progress</th>
          </tr>
        </thead>

        <tbody>
          {tasks.map((task) => (
            <tr key={task.id}>
              <td>{task.name}</td>
              <td>
                <input
                  type="checkbox"
                  checked={task.isComplete}
                  onChange={(e) => onClick(task, e.target.checked)}
                ></input>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
