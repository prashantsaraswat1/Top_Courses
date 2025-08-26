import React, { useState } from 'react'
import Card from './Card';

const Cards = (props) => {

    let courses = props.courses;
    let category = props.category;

    // courses: This is the entire course data passed from the parent component (App.jsx), which contains a list of courses
    //  categorized by title (e.g., "Development", "Design").

    // category: This is the currently selected category, such as "All" or "Development". It determines which set of courses
    //  will be displayed.


    const [lickedCourses, setLickedCourses] = useState([]);

    // likedCourses: This state holds an array of course.id values that represent the courses that have been liked by the user.
    //  Initially, it's an empty array.

    // setLikedCourses: This function allows you to update the likedCourses state when a user likes or unlikes a course.


    // Returns you a list of all courses recieved from the API response

    function getCourses() {

        if(category === "All") {

            let allCourses = [];
            Object.values(courses).forEach( array => {
                array.forEach(courseData => {
                    allCourses.push(courseData);
                })

            })

            return allCourses;

        }

        else {

            // We only passes the data or array of specific Category
            
            return courses[category];
        }
    }

    // This function determines which set of courses should be displayed based on the selected category.

    // When the category is "All":

    // It loops through all the categories in courses using Object.values(courses) and collects every individual course from all categories into one big list, allCourses.

    // When a specific category is selected (e.g., "Development", "Design"):

    // It simply returns the courses that belong to that category (accessed via courses[category]).


    // Rendering the Courses:

  return (

    <div className='flex flex-wrap justify-center gap-4 mb-4'>

        {
            getCourses().map( (course) => (
                <Card key={course.id} course={course} lickedCourses={lickedCourses} setLickedCourses={setLickedCourses}/>
            ))
        }

    </div>
  )

  //   This div is responsible for rendering the course cards in a flexible, wrapped layout. The gap-4 mb-4 classes (from TailwindCSS)
  //  provide spacing between the cards.

  //   getCourses().map((course) => ( ... )):
  
  //   For each course in the filtered (or all) courses returned by getCourses(), a Card component is created and rendered.

  //   Each Card receives:

  //   key={course.id}: This is a unique key for each card (React requires unique keys for components in lists).

  //   course={course}: The course data (like title, image, description, etc.).

  //   likedCourses={likedCourses}: Passes the current list of liked courses so each card can know whether it’s liked or not.

  //   setLikedCourses={setLikedCourses}: Allows each card to update the list of liked courses when the like button is clicked.
  
}

export default Cards