import { Navigate,Route, Routes } from "react-router-dom"
import Layout from "./Layout/Layout"
import { lazy } from "react"



const Home =lazy(()=>import('../src/pages/Home'))
const About = lazy(()=>import('../src/pages/About'))
const Pricing = lazy(()=>import('../src/pages/Pricing'))
const Products=lazy(()=>import('../src/pages/Products'))
const Resources=lazy(()=>import('../src/pages/Resources'))
const ErrorPage =lazy(()=>import('../src/pages/ErrorPage'))



const App = () => {
  return (
   <Layout>
    <Routes>
       <Route path="/" element={<Home/>}/>
       <Route path="/about" element={<About/>}/>
       <Route path="/pricing" element={<Pricing/>}/>
       <Route path="/products" element={<Products/>}/> 
       <Route path="resources" element={<Resources/>}/>
       <Route path="/not found" element={<ErrorPage/>}/> 
       <Route path="*" element={<Navigate to={"/notfound"}/>} />
    </Routes>  
   </Layout>
  )
}

export default App