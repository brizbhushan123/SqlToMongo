import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import HeaderSection from "./HeaderSection";
import FooterSection from "./FooterSection";
import SideMenuSection from "./SideMenuSection";
import Layout, { Content } from "antd/es/layout/layout";
import { adminProfile } from "../../../actions/admin/adminProfileActions";
const Protected = (props)=>{
const navigate = useNavigate();
const dispatch = useDispatch();
const {Componentes} = props
const token = useSelector((state) =>state.authentication.token);
const isLoggedIn = useSelector((state) =>state.authentication.isLoggedIn);
useEffect(()=>{
  if(token){
    dispatch(adminProfile());
  }else{
    const oldToken = localStorage.getItem('token');
      if (oldToken) {
        dispatch(adminProfile());
      }
  }
},[token]);

useEffect(()=>{
  if(isLoggedIn == true){
    navigate("/admin/dashboard");
  }else{
    navigate("/admin/");
  }
},[isLoggedIn])
    return (
        <>
        <Layout style={{ minHeight: '100vh' }}>
      <HeaderSection />
      <Layout>
        <SideMenuSection />
        <Layout style={{ padding: '0 24px 24px' }}>
          <Content
            style={{
              background: '#fff',
              padding: 24,
              margin: 0,
              minHeight: 280,
            }}
          >
            <Componentes />
          </Content>
        </Layout>
      </Layout>
      <FooterSection />
    </Layout>
        </>
    )
}
export default Protected;