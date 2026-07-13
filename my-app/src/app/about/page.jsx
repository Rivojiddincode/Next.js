import React from 'react'
import Image from 'next/image'

export const metadata = {
  title: "About Section",
  description: "About bo'limi",
};



const Page = () => {
  return (
    <div>
        <Image
        src="/image.png"
        alt='Img'
        width={400}
        height={400}
        />
    </div>
  )
}

export default Page