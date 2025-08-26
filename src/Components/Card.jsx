import React from 'react'
import {FcLike, FcLikePlaceholder} from "react-icons/fc";
import { toast } from 'react-toastify';

const Card = (props) => {
  let course = props.course;     // Course data for the individual course
  let lickedCourses = props.lickedCourses;     // List of liked courses (course IDs)
  let setLickedCourses = props.setLickedCourses;     // Function to update liked courses

  // course: This is the course data passed from the parent component (Cards.jsx). It contains information like the course title,
  //  description, and image URL.

  // likedCourses: This is an array of course IDs that have been liked by the user. It is passed down from the parent component
  //  to keep track of liked courses.

  // setLikedCourses: This is a function passed from the parent component (Cards.jsx) that allows updating the likedCourses array.


  function clickHandler() {

    if(lickedCourses.includes(course.id)) {

      // It means it licked already or from starting

      setLickedCourses( (prev) => prev.filter( (cid) => (cid !== course.id) ) );      // Remove from liked list
      toast.warning("Like Removed");         // Show a notification for unliking
    }

    else {

      // It means It not Licked from starting 
      // which means we should have to insert courses in licked courses

      if(lickedCourses.lenght === 0 ) {
        setLickedCourses([course.id]);
      }
      
      else {
        // Non empty From starting

        setLickedCourses( (prev) => [...prev, course.id]);       // Add to liked list
      }

      toast.success("Licked Successfully");       // Show a notification for liking
    }
  }

  // If the likedCourses array already contains the course.id, it means the course is already liked, so the function removes
  //  it from the likedCourses list and shows a warning toast message ("Like Removed").

  // If the course.id is not in the likedCourses list, it means the course is not liked, so the function adds it to the
  //  likedCourses array and shows a success toast message ("Licked Successfully").


  // Rendering the Course Card

  return (
    <div className='bg-[#271931] bg-opacity-80 w-[300px] rounded-md overflow-hidden'>

        <div className='relative'>

          <img src={course.image.url} alt='Course Image'></img>

          {/* This renders the image of the course. The image URL is taken from the course.image.url property passed to the Card component. */}


          <div className='rounded-full w-[40px] h-[40px] bg-white absolute right-2 bottom-[-12px] grid place-items-center'>

            <button onClick={clickHandler}>

              {

                lickedCourses.includes(course.id) ? (<FcLike fontSize={"1.75rem"}/>) : (<FcLikePlaceholder fontSize={"1.75rem"}/>) 

              }

            </button>

          </div>

          {/* The button is positioned absolutely at the bottom right of the course image. It has a circular background (rounded-full class).

          Icon Logic:

          If the course is already liked (i.e., likedCourses contains course.id), the filled heart icon (FcLike) is displayed.

          If the course is not liked, the outline heart icon (FcLikePlaceholder) is displayed.

          When the button is clicked, the clickHandler() function is triggered to either add or remove the course from the liked list. */}


        </div>    

        <div className='p-4'>

          <p className='text-white text-lg font-semibold leading-6'>{course.title}</p>

          <p className='mt-2 text-white'>

            {

              course.description.lenght > 100 ? (course.description.substr(0, 100)) + "..." : (course.description)

            }

          </p>

          {/* Course Title: This displays the title of the course in a white, bold font (font-semibold).

          Course Description:

          If the course description is longer than 100 characters, it is truncated and "..." is appended to the end.

          Otherwise, the full description is displayed. */}
          

        </div>
    </div>
  )
}

export default Card