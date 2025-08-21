import React from 'react'
import Style from './todos.module.css'
import Todo from './todo'

const Todos = (props) => {
    console.log(props.todos)
  return (
    <section className={Style.todos}>
      {props.todos.map((todo) => (
        <Todo todo={todo.NewTodo} key={todo.id} id={todo.id} onRmvItem={props.onRmvTodo}/>
      ))}
    </section>
  );
}

export default Todos
