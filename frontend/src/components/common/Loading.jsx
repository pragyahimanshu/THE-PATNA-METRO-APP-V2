import { motion } from 'framer-motion'
import { TrainFront } from 'lucide-react'

function LoadingScreen() {
  return (
    <div className="loading-screen">
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="loading-content"
      >
        <div className="loading-mark">
          <TrainFront size={30} />
        </div>
        <div className="loading-brand">PATNA METRO</div>
        <div className="loading-tag">Move through Patna. Without the guesswork.</div>
        <div className="loading-bar-wrap">
          <motion.div
            className="loading-bar"
            initial={{ width: '0%' }}
            animate={{ width: '100%' }}
            transition={{ duration: 1.2 }}
          />
        </div>
      </motion.div>
    </div>
  )
}

export default LoadingScreen
