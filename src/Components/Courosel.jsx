import mutuku from './img/mutuku.jpeg';
import deno from './img/deno.webp';
import kasee from './img/kasee.webp';
import mwendwa from './img/mwendwa.webp'
import { useState } from 'react';
const Courosel = () => {
   
  return (
    <div 
    id="carouselExample" 
    className="carousel slide row justify-content-center" data-bs-ride="carousel">
        

      
      {/* Indicators */}
      <div className="carousel-indicators">
        <button type="button" data-bs-target="#carouselExample" data-bs-slide-to="0" className="active"></button>
        <button type="button" data-bs-target="#carouselExample" data-bs-slide-to="1"></button>
        <button type="button" data-bs-target="#carouselExample" data-bs-slide-to="2"></button>
      </div>
       {/* Slides */}
      <div className="carousel-inner">
        <div className="carousel-item active">
          <img src={mutuku} className="d-block w-100" height="500px" alt="slide 1" />
        </div>
        <div className="carousel-item">
          <img src={deno} className="d-block w-100" height="600px"  alt="slide 2" />
        </div>
        <div className="carousel-item">
          <img src={kasee} className="d-block w-100" height="650px"  alt="slide 3" />
        </div>
        <div className="carousel-item">
          <img src={mwendwa} className="d-block w-100" height="650px"  alt="slide 4" />
        </div>
      </div>
      {/* Controls */}
      <button className="carousel-control-prev" type="button" data-bs-target="#carouselExample" data-bs-slide="prev">
        <span className="carousel-control-prev-icon "></span>
      </button>

      <button className="carousel-control-next" type="button" data-bs-target="#carouselExample" data-bs-slide="next">
        <span className="carousel-control-next-icon"></span>
      </button>

    </div>
  )
}

export default Courosel