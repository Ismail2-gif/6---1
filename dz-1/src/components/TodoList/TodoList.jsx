import TodoItem from "../TodoItem/TodoItem";
import { useTodoStore } from "../../store/todoStore";
import { useState } from "react";
import "./style.css"

const TodoList = () => {
    const todos = useTodoStore(state => state.todos)
    const addTodo = useTodoStore(state => state.addTodo)
    const [text, setText] = useState("")


    const handlAdd = () => {
        if(text.trim() !== "") {
            addTodo(text)
            setText("")
        }
    }

    return(
        <div >
            <div className="todo-list">
                <input  value={text} placeholder="новая задача" onChange={(e) => setText(e.target.value)}/>
                <button onClick={handlAdd}>добавить</button>
            </div>
            <div>
                {todos.map(todo => (<TodoItem key={todo.id} todo={todo} />))}
            </div>
        </div>
    )
}

export default TodoList;