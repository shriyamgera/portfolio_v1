import React, { useState } from 'react'
import Heading from '../UI elements/Heading'
import profileImage from '../Assets/Images/profile.png'


export const AboutMe = () => {

  const [isHovered, setisHovered] = useState(false)
  return (
    <div className=' text-lightest_slate font-[20px]' id='about'>
        <Heading index={'01'} title={"About Me"}/>
        <div  className='flex mt-8 flex-col lg:flex-row gap-12 items-center'>
            <div className=' max-w-[540px]'>
            <p>
        Hello! I'm a <span className='text-primary'>software engineer</span> in Delhi who likes building things end to end and making sure they work.
        At Belzabar I build backend logic for a visual code-flow platform and the UI and API test automation around it, with
        <span className='text-primary'> Playwright, Postman and Mabl</span>.
        <br/><br/> Before that I spent about 2.5 years building <span className='text-primary'>React and React Native</span> apps: a point-of-sale app, an AI itinerary planner, and faster, leaner front ends.
        <br/><br/> Lately I've been going deeper into applied AI. For GKod I <span className='text-primary'>fine-tuned my own small code model</span> on a laptop and built the whole app around it, with evals, RAG and CI. I'm looking for a team where I can own features from idea to production.<br/><br/>
        Here are a few technologies I've been working with recently:

        <ul className='grid grid-cols-2 gap-1 font-mono mt-4'>
            <li><span className='text-primary'>&#9656;</span> JavaScript / TypeScript</li>
            <li><span className='text-primary'>&#9656;</span> React</li>
            <li><span className='text-primary'>&#9656;</span> React Native</li>
            <li><span className='text-primary'>&#9656;</span> Node.js</li>
            <li><span className='text-primary'>&#9656;</span> Python</li>
            <li><span className='text-primary'>&#9656;</span> FastAPI</li>
            <li><span className='text-primary'>&#9656;</span> PostgreSQL + pgvector</li>
            <li><span className='text-primary'>&#9656;</span> Fine-tuning (LoRA, MLX)</li>
            <li><span className='text-primary'>&#9656;</span> RAG</li>
            <li><span className='text-primary'>&#9656;</span> Playwright</li>
            <li><span className='text-primary'>&#9656;</span> Docker</li>
            <li><span className='text-primary'>&#9656;</span> GitHub Actions</li>
        </ul>
      </p>
            </div>
            <div 
            
            onMouseEnter={
              ()=>{setisHovered(true)}
            }

            onMouseLeave={
              ()=>{setisHovered(false)}
            }
            
             className='relative'>
            <div class={` ${isHovered ? `translate-x-1 translate-y-1` : `translate-x-0 translate-y-0`} duration-300 absolute top-4 -right-4 -bottom-4 left-4 border-2 border-primary`}></div>
            <div className={`${isHovered ?`-translate-x-1  -translate-y-1 `:`-translate-x-0 -translate-y-0`} duration-300`}> 
                <img src={profileImage} alt='Profile' className=' opacity-100  max-h-[300px] duration-300'/>
                </div>
            </div>
        </div>
    </div>
  )
}
