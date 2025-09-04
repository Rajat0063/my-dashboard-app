// src/components/pages/TasksContent.jsx

const TasksContent = ({ tasksData, handleMoveTask }) => {
    const Column = ({ title, tasks, color, columnId }) => (
      <div className={`p-4 rounded-xl shadow-lg bg-white`}>
        <div className={`flex justify-between items-center mb-4 border-b-2 pb-2`} style={{ borderColor: color }}>
          <h3 className="text-xl font-bold text-zinc-800">{title}</h3>
        </div>
        <div className="space-y-4">
          {tasks.map((task) => (
            <div key={task.id} className="bg-zinc-100 rounded-lg p-3 group">
              <div className="flex items-start">
                <img src={task.userImage} alt="User" className="h-8 w-8 rounded-full flex-shrink-0" />
                <p className="text-sm text-zinc-700 ml-3">{task.text}</p>
              </div>
               <div className="mt-2 pt-2 border-t border-zinc-200 flex justify-end space-x-2 text-xs">
                {columnId === 'todo' && (
                    <button onClick={() => handleMoveTask(task.id, 'todo', 'inProgress')} className="font-semibold text-blue-600 hover:text-blue-800">Start Task &rarr;</button>
                )}
                {columnId === 'inProgress' && (
                    <button onClick={() => handleMoveTask(task.id, 'inProgress', 'done')} className="font-semibold text-green-600 hover:text-green-800">Mark as Done ✓</button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  
    return (
      <main className="flex-1 overflow-x-hidden overflow-y-auto bg-zinc-100 p-4 sm:p-6 md:p-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-zinc-800">My Tasks</h1>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Column title="To do" tasks={tasksData.todo} color="#818cf8" columnId="todo" />
          <Column title="In progress" tasks={tasksData.inProgress} color="#fcd34d" columnId="inProgress" />
          <Column title="Done" tasks={tasksData.done} color="#4ade80" columnId="done" />
        </div>
      </main>
    );
};

export default TasksContent;