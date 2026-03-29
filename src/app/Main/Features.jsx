import { FastForward, ShieldCheck, TabletSmartphone } from 'lucide-react'
import React from 'react'

function Features() {
    const features = [
            { title: "Fast", desc: "Optimized for speed and performance", icon:<FastForward />  },
            { title: "Responsive", desc: "Works on all devices", icon:<TabletSmartphone /> },
            { title: "Clean UI", desc: "Modern and minimal design", icon:<ShieldCheck /> },
          ]
  return (
    <section className="py-20 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12">
          Features
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((f, i) => (
            <div key={i} className="p-6 border rounded-2xl shadow-sm hover:shadow-lg transition duration-300">
              <h3 className="text-xl font-semibold mb-2 flex gap-x-1">{f.icon}{f.title}</h3>
              <p className="text-gray-600">{f.desc}</p>
            </div>
          ))}
        </div>
        
      </section>
  )
}

export default Features