import React from "react"
import { useState } from "react"
import SkillBadge from "./SkillBadge"


function StudentCard({name, age, course, location, bio, skills}) {
    const [showBio, setShowBio] = useState(true)
    const [favorite, setFavorite] = useState(true)


    function handleShowBio() {
        setShowBio(!showBio)
        
    }

    function handleFavorite() {
        setFavorite(!favorite)  
    }

    let level;

    if (skills.length <= 3) {
        level = "Beginner";
    } else if (skills.length <=5) {
        level = "Intermediate"
    } else {
        level = "Advanced";
    }



  return (

        
            <div className='student_card'>
                <h2>{name}</h2>
                <p>Age: {age} </p>
                <p>Course: {course} </p>
                <p>Location: {location} </p>
                {showBio && <p> Bio: {bio} </p> }
                <button onClick={handleShowBio}> {showBio ? "Hide Bio" : "Show Bio"}  </button>
                <h2>Skills:</h2>

                {skills.map((skill, index) => (
                    <SkillBadge key={index} skill={skill} />
                ))}


                <p>Level: {level}</p>
                {favorite && <p> ⭐ Favorite Student</p>}  

                <button onClick={handleFavorite}>{ favorite ? "Remove Favorite" : "Mark Favorite" }  </button>

                
            
        </div>

       

        
     
  )
}

export default StudentCard