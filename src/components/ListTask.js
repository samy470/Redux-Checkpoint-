import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import Task from './Task';
import { setFilter } from '../redux/todoSlice';

const ListTask = () => {
  const { tasks, filter } = useSelector((state) => state.todos);
  const dispatch = useDispatch();

  const getFilteredTasks = () => {
    switch (filter) {
      case 'done':
        return tasks.filter(task => task.isDone);
      case 'not':
        return tasks.filter(task => !task.isDone);
      default:
        return tasks;
    }
  };

  const filteredTasks = getFilteredTasks();

  return (
    <div className="list-task-container">
      <div className="filter-buttons">
        <button
          onClick={() => dispatch(setFilter('all'))}
          className={filter === 'all' ? 'active' : ''}
        >
          All
        </button>
        <button
          onClick={() => dispatch(setFilter('done'))}
          className={filter === 'done' ? 'active' : ''}
        >
          Done
        </button>
        <button
          onClick={() => dispatch(setFilter('not'))}
          className={filter === 'not' ? 'active' : ''}
        >
          Not Done
        </button>
      </div>

      <div className="tasks-list">
        {filteredTasks.length > 0 ? (
          filteredTasks.map(task => (
            <Task key={task.id} task={task} />
          ))
        ) : (
          <p className="no-tasks">No tasks to display</p>
        )}
      </div>
    </div>
  );
};

export default ListTask;