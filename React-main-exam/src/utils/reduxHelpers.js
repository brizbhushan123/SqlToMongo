
export const setLoading = (state)=>{
    Object.assign(state,{
        status:'Loadding',
        error:null
    })
}
export const setError = (state,action)=>{
  const message = action.error || {};
    Object.assign(state,{
        status:'Failed',
        error:message || 'samething went wrong'
    })
}
export const setSuccess = (state,additionalState={})=>{
    Object.assign(state,{
        status:'succeeded',
        ...additionalState,
    })
}
