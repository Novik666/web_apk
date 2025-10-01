import React from 'react'
import { motion } from "motion/react"

const Navar = () => {
  return(
    
   <motion.div className="navbar navbar-expand-lg fixed-top shadow"
   initial={{opacity: 0, y:-50}}
   animate={{opacity: 1, y:0}}
   transition={{delay: 0.3}}
   >
    <div className="container">
      <div className="logo">
        <a href="#">Ingenieria<span> Informatica</span></a>
      </div>
      
      <div className="collapse navbar-collapse justify-content-center" id="navbarNav">
        <ul className="navbar-nav">
        </ul>
      </div>
    </div>
   </motion.div>
  )
}

export default Navar

