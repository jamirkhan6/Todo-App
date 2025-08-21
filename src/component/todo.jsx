import React from 'react'
import Style from './todo.module.css'
import { useState } from 'react';

const Todo = (props) => {

   const { title, desc } = props.todo;
   const { id } = props;

   const handleClick = () => {
    props.onRmvItem(id);
   };

   const [toggle, setToggle] = useState(false);

  return (
    <article className={Style.todo}>
      <div>
        <h2>{title}</h2>
        {toggle && <p>{desc}</p>}
      </div>
      <div className={Style.divBtn}>
        <button className={Style.btn} onClick={() => {setToggle(!toggle)}}>{toggle ? "Hide Desc" : "Show Desc"}</button>
        <button className={Style.btn} onClick={() => {handleClick(id)}}>DLT</button>
      </div>
    </article>
  );
}

export default Todo
