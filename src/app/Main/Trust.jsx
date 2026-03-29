import React from 'react'

function Trust() {
  return (
    <section className="bg-gray-100 py-20 px-6 text-center">
        <h2 className="text-3xl font-bold mb-10">Trusted by Users</h2>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div>
            <h3 className="text-4xl font-bold">10K+</h3>
            <p className="text-gray-600">Users</p>
          </div>
          <div>
            <h3 className="text-4xl font-bold">500+</h3>
            <p className="text-gray-600">Companies</p>
          </div>
          <div>
            <h3 className="text-4xl font-bold">4.9★</h3>
            <p className="text-gray-600">Rating</p>
          </div>
        </div>
      </section>
  )
}

export default Trust