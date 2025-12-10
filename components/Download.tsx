'use client';

import { motion } from 'framer-motion';
import { useOperatingSystem } from '@/hooks/useOperatingSystem';

const downloadLinks = {
  Windows: {
    file: 'Desktop-IDS-Windows.exe',
    url: '/downloads/Desktop-IDS-Windows.exe',
    size: '19MB',
    icon: (
      <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
        <path d="M0 3.449L9.75 2.1v9.451H0m10.949-9.602L24 0v11.4H10.949M0 12.6h9.75v9.451L0 20.699M10.949 12.6H24V24l-12.9-1.801" />
      </svg>
    ),
  },
  Linux: {
    file: 'Desktop-IDS-Linux.AppImage',
    url: '/downloads/Desktop-IDS-Linux.AppImage',
    size: '8.1MB',
    icon: (
      <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12.504 0c-.155 0-.315.008-.48.021-4.226.333-3.105 4.807-3.17 6.298-.076 1.092-.3 1.953-1.05 3.02-.885 1.051-2.127 2.75-2.716 4.521-.278.84-.41 1.684-.287 2.489.035.218.043.442.048.78 0 .815-.333 1.554-.87 2.087-.537.533-1.286.87-2.087.87-.815 0-1.554-.337-2.087-.87-.537-.533-.87-1.272-.87-2.087 0-.267.051-.523.146-.757-.174-.054-.346-.126-.512-.214-1.327-.705-2.034-2.016-2.034-3.209 0-1.193.707-2.504 2.034-3.209.166-.088.338-.16.512-.214-.095-.234-.146-.49-.146-.757 0-.815.333-1.554.87-2.087.537-.533 1.272-.87 2.087-.87.267 0 .523.051.757.146.054-.174.126-.346.214-.512.705-1.327 2.016-2.034 3.209-2.034 1.193 0 2.504.707 3.209 2.034.088.166.16.338.214.512.234-.095.49-.146.757-.146.815 0 1.554.333 2.087.87.537.533.87 1.272.87 2.087 0 .267-.051.523-.146.757.174.054.346.126.512.214 1.327.705 2.034 2.016 2.034 3.209 0 1.193-.707 2.504-2.034 3.209-.166.088-.338.16-.512.214.095.234.146.49.146.757 0 .815-.333 1.554-.87 2.087-.537.533-1.272.87-2.087.87-.815 0-1.554-.337-2.087-.87-.537-.533-.87-1.272-.87-2.087 0-.338.013-.562.048-.78.123-.805-.009-1.649-.287-2.489-.589-1.771-1.831-3.47-2.716-4.521-.75-1.067-.974-1.928-1.05-3.02-.065-1.491 1.056-5.965-3.17-6.298-.165-.013-.325-.021-.48-.021z"/>
      </svg>
    ),
  },
};

export default function Download() {
  const detectedOS = useOperatingSystem();
  
  // Determine primary download based on detected OS
  const primaryOS = (detectedOS === 'Windows' || detectedOS === 'Linux') ? detectedOS : 'Windows';
  const primaryDownload = downloadLinks[primaryOS];
  
  // Get the other platform
  const otherOS = primaryOS === 'Windows' ? 'Linux' : 'Windows';
  const otherDownload = downloadLinks[otherOS];
  return (
    <section id="download" className="py-24 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 grid-pattern opacity-20" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-900/10 to-transparent" />
      
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-cyber">Download Desktop IDS</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-2">
            Deploy enterprise-grade intrusion detection on your desktop
          </p>
          {(detectedOS === 'Windows' || detectedOS === 'Linux') && (
            <p className="text-sm text-cyan-400">
              🎯 Detected OS: {detectedOS}
            </p>
          )}
        </motion.div>

        {/* Download Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {/* Primary Download - Detected OS */}
          <motion.div 
            className="cyber-border p-8 rounded-2xl bg-gradient-to-br from-slate-900/50 to-slate-800/50 backdrop-blur-sm relative overflow-hidden"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            whileHover={{ 
              boxShadow: '0 0 40px rgba(0, 240, 255, 0.4)',
              scale: 1.02
            }}
          >
            {/* Animated border effect */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 via-blue-500/20 to-cyan-500/20"
              animate={{
                backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "linear"
              }}
            />

            <div className="flex flex-col items-center text-center gap-6 relative z-10">
              <motion.div 
                className="text-cyan-400"
                whileHover={{ scale: 1.1, rotate: 360 }}
                transition={{ duration: 0.6 }}
              >
                {primaryDownload.icon}
              </motion.div>
              
              <div>
                <h3 className="text-2xl font-bold text-white mb-2">
                  {primaryOS}
                </h3>
                <p className="text-sm text-gray-400 mb-1">{primaryDownload.file}</p>
                <p className="text-xs text-cyan-400">{primaryDownload.size}</p>
              </div>
              
              <motion.a
                href={primaryDownload.url}
                download={primaryDownload.file}
                className="w-full relative px-8 py-4 bg-gradient-to-r from-cyan-600 to-blue-600 rounded-lg font-semibold text-lg flex items-center justify-center gap-2 overflow-hidden"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <svg className="w-6 h-6 relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                <span className="relative z-10">Download Now</span>
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-blue-400"
                  initial={{ x: '-100%' }}
                  whileHover={{ x: 0 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.a>
            </div>

            {/* Corner accents */}
            <div className="absolute top-0 right-0 w-24 h-24 border-t-2 border-r-2 border-cyan-500/30 rounded-tr-2xl" />
            <div className="absolute bottom-0 left-0 w-24 h-24 border-b-2 border-l-2 border-cyan-500/30 rounded-bl-2xl" />
          </motion.div>

          {/* Other Platform */}
          <motion.div 
            className="cyber-border p-8 rounded-2xl bg-gradient-to-br from-slate-900/50 to-slate-800/50 backdrop-blur-sm relative overflow-hidden"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            whileHover={{ 
              boxShadow: '0 0 40px rgba(0, 240, 255, 0.4)',
              scale: 1.02
            }}
          >
            {/* Animated border effect */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 via-blue-500/20 to-cyan-500/20"
              animate={{
                backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "linear"
              }}
            />

            <div className="flex flex-col items-center text-center gap-6 relative z-10">
              <motion.div 
                className="text-cyan-400"
                whileHover={{ scale: 1.1, rotate: 360 }}
                transition={{ duration: 0.6 }}
              >
                {otherDownload.icon}
              </motion.div>
              
              <div>
                <h3 className="text-2xl font-bold text-white mb-2">
                  {otherOS}
                </h3>
                <p className="text-sm text-gray-400 mb-1">{otherDownload.file}</p>
                <p className="text-xs text-cyan-400">{otherDownload.size}</p>
              </div>
              
              <motion.a
                href={otherDownload.url}
                download={otherDownload.file}
                className="w-full relative px-8 py-4 bg-gradient-to-r from-cyan-600 to-blue-600 rounded-lg font-semibold text-lg flex items-center justify-center gap-2 overflow-hidden"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <svg className="w-6 h-6 relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                <span className="relative z-10">Download Now</span>
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-blue-400"
                  initial={{ x: '-100%' }}
                  whileHover={{ x: 0 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.a>
            </div>

            {/* Corner accents */}
            <div className="absolute top-0 right-0 w-24 h-24 border-t-2 border-r-2 border-cyan-500/30 rounded-tr-2xl" />
            <div className="absolute bottom-0 left-0 w-24 h-24 border-b-2 border-l-2 border-cyan-500/30 rounded-bl-2xl" />
          </motion.div>
        </div>

        {/* System Requirements */}
        <motion.div 
          className="mt-12 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <p className="text-sm text-cyan-400/60">
            Version 2.0.0 • Windows 10+, Linux (Ubuntu 20.04+)
          </p>
        </motion.div>
      </div>
    </section>
  );
}
