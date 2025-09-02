import React from 'react'

function Hero({title,imageUrl}) {
  return (
    <div className='hero container'>
    <div className='banner'>
  <h1>{title}</h1>
  <p>
   Lorem ipsum dolor sit amet consectetur, adipisicing elit. Qui vitae aut perferendis facere dolorum magnam praesentium. Facere, porro. Quae commodi rerum velit quod. Incidunt pariatur delectus veniam harum! Minus iure esse alias? Voluptatibus, esse magni dolores illum rerum similique repellat, fugiat debitis obcaecati modi rem facilis enim, eveniet delectus. Voluptas?
  </p>
    </div>
<div className='banner'>
   <img src={imageUrl} alt="hero" className='animated-image'/>
   <span>
      <img src="/vertor.png" alt="vector" />
   </span>
</div>

    </div>
  )
}

export default Hero