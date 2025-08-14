import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Lock, Loader } from "lucide-react";
import { Link } from "react-router-dom";
import Input from "../component/Input";
//import { useAuthStore } from "../store/authStore";

const LoginPage = () => {
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
  const isLoading = false;
	//const { login, isLoading, error } = useAuthStore();

	const handleLogin = async (e) => {
		e.preventDefault();
	
	};

	return (
		<motion.div
			 initial={{opacity: 0,y:20}}
    animate={{opacity: 1,y:0}}
    transition={{duration: 0.5}}
    
    >
    <div className='p-8'>
        <h2 className='text-3xl font-bold mb-6 text-center bg-gradient-to-r from-blue-400 to-emerald-500
        text-transparent bg-clip-text'>
           Login
        </h2>

				<form onSubmit={handleLogin}>
					<Input
						icon={Mail}
						type='email'
						placeholder='Email Address'
						value={email}
						onChange={(e) => setEmail(e.target.value)}
					/>

					<Input
						icon={Lock}
						type='password'
						placeholder='Password'
						value={password}
						onChange={(e) => setPassword(e.target.value)}
					/>

					<div className='flex items-center mb-6'>
						<Link to='/forgot-password' className='text-sm text-green-400 hover:underline'>
							Forgot password?
						</Link>
					</div>
				
					 <motion.button className='mt-5 w-full py-3 px-4 bg-gradient-to-r from-violet-500 to-emerald-600 text-white 
						font-bold rounded-lg shadow-lg hover:from-violet-600
						hover:to-emerald-700 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:ring-offset-2
						 focus:ring-offset-gray-900 transition duration-200'
						whileHover={{ scale: 1.02 }}
						whileTap={{ scale: 0.98 }}
						type='submit'
            disabled={isLoading}
						
         >
           {isLoading ? <Loader className='w-6 h-6 animate-spin   mx-auto' /> : "Login"}
        </motion.button>
				</form>
          
			</div>
			<div className='px-8 py-4 flex justify-center'>
				<p className='text-sm text-gray-400'>
					Don't have an account?{" "}
					<Link to='/signup' className='text-green-400 hover:underline'>
						Sign up
					</Link>
				</p>
			</div>
		</motion.div>
	);
};
export default LoginPage;