import { Route, Routes } from "react-router-dom"
import AdminLogin from "../login/AdminLogin"
import Dashboard from "../dashboard/dashboard"
import Protected from "./Protected"
import EditProfile from "../profile/EditProfile"
import ProfileList from "../profile/ProfileList"
import AddQuestion from "../questionBank/AddQuestion"
import SubjectCompo from "../questionBank/SubjectCompo"
import TopicCompo from "../questionBank/TopicCompo"
import SubTopicCompo from "../questionBank/SubTopicCompo"
import TestCompo from "../testComp/TestCompo"




const Menu = ()=>{

    return (
        <>
        <Routes>
            <Route path="/admin" element={<AdminLogin />}> </Route>
            <Route path="admin/dashboard/" element = {<Protected Componentes = {Dashboard}/> }></Route>
            <Route path="admin/editProfile/" element = {<Protected Componentes = {EditProfile}/> }></Route>
            <Route path="admin/profileList/" element = {<Protected Componentes = {ProfileList}/> }></Route>
            <Route path="admin/addQuestion/" element = {<Protected Componentes = {AddQuestion}/> }></Route>
            <Route path="admin/subject/" element = {<Protected Componentes = {SubjectCompo}/> }></Route>
            <Route path="admin/topic" element = {<Protected Componentes = {TopicCompo}/>}></Route>
            <Route path="admin/test" element ={<Protected Componentes={TestCompo}/>}></Route>
            <Route path="admin/sub-topic" element={<Protected Componentes={TestCompo}/>}></Route>
            
        </Routes>
        
        </>
    )

}
export default Menu