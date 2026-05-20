import { createStore,combineReducers } from "redux";
import todoReducer from "./todo/index"
const store = createStore(combineReducers({
    todoReducer
}))

export default store