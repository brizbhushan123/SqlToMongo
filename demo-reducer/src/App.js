// App.js
import React from 'react';
import { useSelector, useDispatch } from 'react-redux'
import { addTodoAction } from './reducers/action/index'
const App = () => {
const dispatch = useDispatch()
const todos = useSelector(function(state){
  return state
});
console.log(todos,'awani');
  function handleInput(){

  }
  function addTodo(){
    
    dispatch(addTodoAction("my first todo"))
  }
  return (
    <>
    <input input={handleInput}/>
    <button onClick={addTodo} >Add Todo</button>
    </>
  );
};

export default App;
