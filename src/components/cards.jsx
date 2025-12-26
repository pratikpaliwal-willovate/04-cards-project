import { Bookmark } from 'lucide-react'

const cards = (props) => {
  return (
     
      <div className="card">
       <div>
         <div className="top">
          <img src={props.brandLogo} />
          <button>Save<Bookmark size = {25} /></button>
        </div>    
  <div className = "center">
          <h3>{props.company}<span>{props.datePosted}</span></h3>
          <h2>{props.post}</h2>
          <div className='tags'>
            <h4>{props.tag1}</h4>
            <h4>{props.tag2}</h4>
          </div>
        </div> 
       </div>
        <div className="bottom">
          <div>
            <div>
              <h3>${props.pay}/Hr</h3>
              <p>{props.location}, India</p>
            </div>
            <button>Apply Now</button>
          </div>
        </div>
      </div>
      
  
  )
}

export default cards
