
import { Route,Routes } from "react-router-dom"
import FloatingShape from "./component/FloatingShape"
import SignUpPage from "./pages/SignUpPage"
import LoginPage from "./pages/LoginPage"
import EmailVerificationPage from "./pages/EmailVerificationPage"

function App() {
 

  return (
      <div className="min-h-screen bg-gradient-to-br from-blue-900 via-sky-700 via-sky-500 to-cyan-300 flex items-center justify-center relative overflow-hidden">
         <FloatingShape color='bg-sky-400' size='w-64 h-64' top='-5%' left='10%' delay={0}/>
         <FloatingShape color='bg-sky-300' size='w-48 h-48' top='70%' left='80%' delay={5}/>
         <FloatingShape color='bg-cyan-300' size='w-32 h-32' top='40%' left='-10%' delay={2}/>
         <FloatingShape color='bg-blue-400' size='w-40 h-40' top='60%' left='20%' delay={3}/>
         <FloatingShape color='bg-sky-200' size='w-24 h-24' top='20%' left='70%' delay={4}/>

        <Routes>
            <Route path="/" element={"Home"}/>
            <Route path="/signup" element={<SignUpPage/>}/>
            <Route path="/login" element={<LoginPage/>}/>
            <Route path="/verify-email" element={<EmailVerificationPage/>}/>
        </Routes>

      </div>
   
  )
}

export default App
