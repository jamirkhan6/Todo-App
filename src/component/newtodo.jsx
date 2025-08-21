import React, { useState } from 'react'
import Style from './newtodo.module.css'

const Newtodo = (props) => {

    const [todo, setTodo] = useState({title : "", desc : ""});
    const {title, desc} = todo;

    const handleInputChange = (event) => {
        const name = event.target.name;
        setTodo((fuckingTodo) => {
            return {...fuckingTodo, [name] : event.target.value}
        })
    }
    
    const handleSubmit = (event) => {
        event.preventDefault();
        props.onTodo(todo);
        setTodo({title: "", desc: "" });
    }

  return (
    <form className={Style.form} onSubmit={handleSubmit}>
      <div className={Style["form-field"]}>
        <label htmlFor="title">New Title : </label>
        <input type="text" id="title" name="title" value={title} onChange={handleInputChange}/>
      </div>
      <div className={Style["form-field"]}>
        <label htmlFor="desc">New Desc : </label>
        <textarea type="text" name="desc" id="desc" value={desc} onChange={handleInputChange}></textarea>
      </div>
      <button type='submit'>Add Todo</button>
    </form>
  );
}

export default Newtodo
