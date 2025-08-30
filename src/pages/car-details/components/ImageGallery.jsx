import React from 'react'

const ImageGallery = ({carInfo}) => {
  return (
    <div>
        <img loading="lazy" className='rounded-t-xl h-[500px] object-cover' src={carInfo?.images[0]?.imageUrl}  alt="" />
    </div>
  )
}

export default ImageGallery