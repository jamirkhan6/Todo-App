import React, { useState } from 'react'
import Style from './home.module.css'
import NewTodo from './newtodo';
import Todos from "./todos.jsx";
import { v4 as uuidv4 } from "uuid";

const Home = () => {

    const [todos, setTodos] = useState([])

    const handleNewTodo = (NewTodo) => {
        setTodos ((prevTodos) => {
            return [...prevTodos, { id: uuidv4(), NewTodo }];
        })
    }

    const handleRmvTodo = (id) => {
      setTodos((prevTodos) => {
        const filterTodos = prevTodos.filter((todo) => todo.id !== id);
        return filterTodos;
      });
    };


  return (
    <div className={Style.container}>
      <h1>Make Todo App With FAQs</h1>
      <NewTodo onTodo={handleNewTodo} />
      <Todos todos={todos} onRmvTodo={handleRmvTodo}/>
    </div>
  );
}

export default Home;
