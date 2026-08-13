import React from 'react'

const Card = () => {
  return (
    <div>
       <div className="w-100 mt-2 p-3">
         <div className="">
          <div className="col-sm-3">
            <div className="card shadow">

            <img
              src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38"
              style={{
              height: "250px",
              objectFit: "cover"
              
            }}
            className='rounded-3'
              alt="Pizza"
            />

            <div className="card-body">
              <h5 className="card-title">Delicious Pizza</h5>

              <p className="card-text">
                Fresh and delicious pizza with cheese and vegetables.
              </p>

              <h5 className="text-danger">$10.99</h5>

              <button className="btn btn-primary mt-2">
                Order Now
              </button>
            </div>

           </div>
          </div>
        </div>
      </div>   
    </div>
  )
}

export default Card
