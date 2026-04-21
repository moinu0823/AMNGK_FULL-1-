'use client'
import { motion } from 'framer-motion'
export default function Home() {
  return (
    <main style={{display:'flex',height:'100vh',alignItems:'center',justifyContent:'center',background:'#000',color:'#fff'}}>
      <motion.h1 initial={{opacity:0}} animate={{opacity:1}}>
        AMNGK SaaS Platform
      </motion.h1>
    </main>
  )
}
