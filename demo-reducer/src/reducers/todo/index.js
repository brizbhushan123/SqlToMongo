const initialState = {
    todo :[]
}
export default function todoReducer(state=initialState,action){

    const {type ,myData} = action
    console.log(type,myData,"done");
    switch (type) {
        case 'ADD':
            {
                state.todo = [myData,...state.todo]
                return {...state}
            }
            break;
    
        default:
            return state
            break;
    }
}