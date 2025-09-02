import React from 'react'

function Biography({imageUrl}) {
  return (
    <div className='container biography'>
  <div className='banner'>
    <img src={imageUrl} alt="about" />

  </div>
  <div className='banner'>
    <p>Biography</p>
    <h3>who are u</h3>
    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Magni minima possimus sunt iusto. Sequi pariatur dignissimos obcaecati aspernatur ex possimus ipsa in ad soluta, at corporis repellendus laboriosam tenetur similique. Quod atque earum quibusdam alias beatae ducimus, cumque id blanditiis ab. Perferendis, vero deserunt. Quas error soluta officiis hic repudiandae?</p>
    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
    <p>Lorem ipsum dolor sit amet.</p>
    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Nemo ad expedita fuga iusto eius, perspiciatis minus. Placeat fuga voluptate quae ut cum provident nisi ab dignissimos exercitationem nemo? Officia reiciendis ad distinctio voluptates voluptatum? Eos.</p>
    <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quam, ratione.</p>
    <p>Lorem, ipsum dolor.</p>
  </div>
    </div>
  )
}

export default Biography