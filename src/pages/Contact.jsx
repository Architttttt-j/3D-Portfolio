import React, {useState , useRef, Suspense} from 'react'
import emailjs from '@emailjs/browser'
import { Canvas } from '@react-three/fiber';
import Fox from '../models/Fox'
import Loader from '../components/Loader'



const Contact = () => {
  const formRef = useRef(null);
  const [form , setform] = useState({name : '' , email : '' , message : '' });
  const [isLoading , setIsLoading] = useState(false);
  const [currentAnimation , setCurrentAnimation] = useState('idle')
  const [status , setStatus] = useState('');

  const handleChange = (e) => {
    setform({...form , [e.target.name]:e.target.value })
  };
  const handleFocus = () => {
    setCurrentAnimation('walk');
  };
  const handleBlur = () => {
    setCurrentAnimation('idle');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    emailjs.send(
       import.meta.env.VITE_APP_EMAILJS_SERVICE_ID,
       import.meta.env.VITE_APP_EMAILJS_TEMPLATE_ID,
       {
        from_name : form.name ,
        to_name : 'Archit',
        from_email : form.email ,
        to_email : 'jedgearchit@gmail.com',
        message : form.message
       },

       import.meta.env.VITE_APP_EMAILJS_PUBLIC_KEY,
    ).then(()=>{
      setIsLoading(false);
      setStatus('Message sent successfully!');
      setform({name : '' , email : '' , message : ''});
      setTimeout(() => setStatus(''), 3000);
      setCurrentAnimation('hit');
      
    }).catch((error) => {
      setIsLoading(false);
      setStatus('Failed to send message. Please try again.'); 
      setCurrentAnimation('idle')
    })
  };
  return (
     <section className = "relative flex lg:flex-row flex-col max-container gap-10" >
        <div className="flex-1 min-w-[50%] flex flex-col">
          <h1 className = "head-text">Let's Connect</h1>
          <p className="text-gray-600 mt-2 text-lg">Got a question or proposal, or just want to say hello? Go ahead.</p>
          
          <form className = "w-full flex flex-col gap-7 mt-10 bg-gradient-to-br from-white/90 to-white/70 backdrop-blur-sm p-8 rounded-2xl shadow-lg border border-white/20" onSubmit = {handleSubmit} >
            <label className = "flex flex-col gap-3">
              <span className = "text-black-500 font-semibold text-lg">Your Name</span>
              <input 
                type = "text" 
                name = "name" 
                className = "input bg-white/50 border-2 border-transparent focus:border-blue-500 transition-all duration-300 hover:bg-white/80 rounded-lg px-4 py-3" 
                placeholder = "Name" 
                required 
                value = {form.name}
                onChange={handleChange}
                onFocus = {handleFocus}
                onBlur = {handleBlur}
              />
            </label>

            <label className = "flex flex-col gap-3">
              <span className = "text-black-500 font-semibold text-lg">Email Address</span>
              <input 
                type = "email" 
                name = "email" 
                className = "input bg-white/50 border-2 border-transparent focus:border-blue-500 transition-all duration-300 hover:bg-white/80 rounded-lg px-4 py-3" 
                placeholder = "your.email@example.com" 
                required 
                value = {form.email}
                onChange={handleChange}
                onFocus = {handleFocus}
                onBlur = {handleBlur}
              />
            </label>

            <label className = "flex flex-col gap-3">
              <span className = "text-black-500 font-semibold text-lg">Your Message</span>
              <textarea 
                name = "message" 
                rows = {5} 
                className = "input bg-white/50 border-2 border-transparent focus:border-blue-500 transition-all duration-300 hover:bg-white/80 rounded-lg px-4 py-3 resize-none" 
                placeholder = "Tell me about your project or inquiry..." 
                required 
                value = {form.message}
                onChange={handleChange}
                onFocus = {handleFocus}
                onBlur = {handleBlur}
              />
            </label>

            <button
              type = "submit"
              className = "btn bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold py-3 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
              onFocus={handleFocus}
              onBlur={handleBlur}
              disabled = {isLoading}
            >
              {isLoading ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="inline-block animate-spin">⌛</span>
                  Sending...
                </span>
              ) : (
                'Send Message'
              )}
            </button>

            {status && (
              <div className={`mt-4 p-4 rounded-lg text-center font-semibold transition-all duration-300 animate-in ${
                status.includes('successfully') 
                  ? 'bg-green-100 text-green-800 border border-green-300' 
                  : 'bg-red-100 text-red-800 border border-red-300'
              }`}>
                {status}
              </div>
            )}
          </form>
        </div>

        <div className = "lg:w-1/2 w-full lg:h-auto md:h-[550px] h-[350px]">
          <Canvas
            camera = {{
              position : [0,0,5] , 
              fov : 75 ,
              near : 0.1 , 
              far : 1000
            }}>
              <directionalLight intensity = {2.5} position = {[0,0,1]} />
              <ambientLight intensity = {0.5} />
              <Suspense fallback = {null}>
                <Fox 
                position = {[0.5,0.35,0]}
                rotation = {[12.625,-0.6,0]}
                scale = {[0.5,0.5,0.5]}
                currentAnimation={currentAnimation}
                />
              </Suspense>
          </Canvas>
        </div>
     </section>
  )
}

export default Contact
