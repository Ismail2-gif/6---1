import { useTodoStore } from "../../store/todoStore"
import "./style.css"

const TodoItem = ( {todo} ) => {

    const removeTodo = useTodoStore(state => state.removeTodo)
    const toggleTodo = useTodoStore(state => state.toggleTodo)

    return(
        <div className="todo-item">
            <input type="checkbox" checked="todo.isCompleted"  onChange={() => toggleTodo(todo.id)}/>
            <span style={{ textDecoration: todo.isCompleted ? "line-through" : "none"}}>{todo.text}</span>
            <button onClick={() => removeTodo(todo.id)}>удалить</button>
        </div>
    )


}

export default TodoItem;