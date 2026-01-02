import React from 'react'
import { Link } from 'react-router-dom'
import {arrow} from '../../assets/icons'

const InfoBox =  ({text , link , btnText}) => (
    <div className="info-box">
        <p className = "font-medium sm:text-xl text-center">{text}</p>
        < Link to = {link} className = "neo-brutalism-white neo-btn">
            {btnText}
            <img src = {arrow} className = "w-4 h-4 object-contain" />
        </Link>
    </div>
)

const renderContent = {
    1:(
        <h1 className = "sm:text-xl sm:leading-snug text-center neo-brutalism-blue py-4 px-8 text-white mx-5">
            Hi , I am <span className = "font-semibold">Archit</span>👋
        </h1>
    ),
    2: (
        <h1>
        <InfoBox 
        text = "Currently An Engineering undergraduate at VIT Pune, curious about tech and problem-solving"
        link = "/about"
        btnText="Learn more"
        />
        </h1>
    ) ,
    3 : (
        <h1>
        <InfoBox 
        text = "Here are a few projects I’ve worked on."
        link = "/projects"
        btnText="Portfolio"
        />
        </h1>
    ) , 
    4: (
        <h1>
        <InfoBox 
        text = "Let’s connect and explore opportunities together."
        link = "/contact"
        btnText=" "
        />
        </h1>
    ),
}


const HomeInfo = ({currentStage}) => {
  return renderContent[currentStage] || null ;
  
}

export default HomeInfo
