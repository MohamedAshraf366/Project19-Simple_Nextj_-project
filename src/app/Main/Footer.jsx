import Link from 'next/link'
import React from 'react'

function Footer() {
  return (
    <footer className="bg-black text-white py-6 text-center">
        <p>
          COPYRIGHT © 2026 <Link href={'https://github.com/MohamedAshraf366?tab=repositories'} className=" hover:text-white hover:underline transition duration-300 font-bold">Mohaned Ashraf.</Link> All Rights Reserved.
        </p>
    </footer>

  )
}

export default Footer