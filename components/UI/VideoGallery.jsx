import React from 'react'

export default function VideoGallery({ videos }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {videos.map((video) => (
            <div key={video.id} className="bg-[#0f1d3a] rounded-xl overflow-hidden shadow-md border border-slate-200 border-t-4 border-t-[#162d59] hover:border-t-orange-500 hover:shadow-xl transition-all duration-300">
                <div className="relative aspect-video w-full">
                    <iframe 
                        src={video.src} 
                        title={video.title}
                        className="absolute inset-0 w-full h-full"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                        allowFullScreen
                    ></iframe>
                </div>
                
            </div>
        ))}
    </div>
  )
}
