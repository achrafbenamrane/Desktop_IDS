'use client';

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
        <path d="M12.504 0c-.155 0-.315.008-.48.021-4.226.333-3.105 4.807-3.17 6.298-.076 1.092-.3 1.953-1.05 3.02-.885 1.051-2.127 2.75-2.716 4.521-.278.84-.41 1.684-.287 2.489a2.99 2.99 0 00-.048.78c0 .815.333 1.554.87 2.087.537.533 1.286.87 2.087.87.815 0 1.554-.337 2.087-.87.537-.533.87-1.272.87-2.087 0-.267-.051-.523-.146-.757.174-.054.346-.126.512-.214 1.327-.705 2.034-2.016 2.034-3.209 0-1.193-.707-2.504-2.034-3.209a3.996 3.996 0 00-.512-.214c.095-.234.146-.49.146-.757 0-.815-.333-1.554-.87-2.087-.537-.533-1.272-.87-2.087-.87-.267 0-.523.051-.757.146-.054-.174-.126-.346-.214-.512-.705-1.327-2.016-2.034-3.209-2.034z" />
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
    <section id="download" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-900/10 to-transparent" />
      
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient">Download Desktop IDS</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Get started with enterprise-grade intrusion detection for your desktop
          </p>
        </div>

        {/* Primary Download - Detected OS */}
        <div className="glass-effect p-8 rounded-2xl mb-8 hover:bg-white/10 transition-all duration-300">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="text-purple-400">
                {primaryDownload.icon}
              </div>
              <div className="text-left">
                <p className="text-sm text-gray-400 mb-1">
                  {detectedOS === 'Windows' || detectedOS === 'Linux' ? 'Detected OS:' : 'Recommended for'}
                </p>
                <h3 className="text-2xl font-bold text-white mb-1">
                  {primaryOS}
                </h3>
                <p className="text-sm text-gray-400">{primaryDownload.file} • {primaryDownload.size}</p>
              </div>
            </div>
            
            <a
              href={primaryDownload.url}
              download={primaryDownload.file}
              className="group relative px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg font-semibold text-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/50 flex items-center gap-2"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Download Now
              <span className="absolute inset-0 rounded-lg bg-gradient-to-r from-purple-400 to-pink-400 opacity-0 group-hover:opacity-20 blur transition-opacity" />
            </a>
          </div>
        </div>

        {/* Other Platform */}
        <div>
          <h3 className="text-xl font-semibold text-gray-300 mb-4 text-center">
            Other Platforms
          </h3>
          <div className="max-w-2xl mx-auto">
            <a
              href={otherDownload.url}
              download={otherDownload.file}
              className="glass-effect p-6 rounded-xl hover:bg-white/10 transition-all duration-300 hover:scale-105 flex items-center justify-between group"
            >
              <div className="flex items-center gap-4">
                <div className="text-purple-400 group-hover:text-pink-400 transition-colors">
                  {otherDownload.icon}
                </div>
                <div>
                  <h4 className="font-semibold text-white">{otherOS}</h4>
                  <p className="text-sm text-gray-400">{otherDownload.file} • {otherDownload.size}</p>
                </div>
              </div>
              <svg className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
            </a>
          </div>
        </div>

        {/* System Requirements */}
        <div className="mt-12 text-center">
          <p className="text-sm text-gray-500">
            Version 2.0.0 • Windows 10+, Linux (Ubuntu 20.04+)
          </p>
        </div>
      </div>
    </section>
  );
}
