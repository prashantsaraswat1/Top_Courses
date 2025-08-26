import { useEffect, useState } from 'react'
import './App.css'
import {apiUrl, filterData} from "./Data";
import Navbar from './Components/Navbar';
import Filter from './Components/Filter';
import Cards from './Components/Cards';
import { toast } from 'react-toastify';
import Spinner from './Components/Spinner';

const App = () => {

  const [courses, setCourses] = useState(null);

  const [loading, setLoading] =useState(true);

  const [category, setCategory] = useState(filterData[0].title);

  // courses: Will hold course data fetched from the API.

  // loading: Controls whether the Spinner is shown.

  // category: Currently selected category for filtering (default is "All").


  // Fetching Data

  async function fetchData () {

    setLoading(true);     // Show spinner while loading

    try {

      let response = await fetch(apiUrl);     // Fetch data from API
      let output = await response.json();     // Convert response to JSON

      // For output

      setCourses(output.data);                // Save course data to state
    }

    catch(error) {
      toast.error("Error Occured");           // Show error if fetch fails
    }

    setLoading(false);                        // Hide spinner after done

  }

  // useEffect

  useEffect(() => {

    fetchData();
  }, [])

  // It Runs fetchData() once after the component mounts.
  
  
  // Render UI

  return (
    <div className='min-h-screen flex flex-col bg-[#403c54]'>

      <div>

        <Navbar/>
        
      </div>

      <div className='bg-[#403c54]'>

        <div>

          <Filter filterData = {filterData} category={category} setCategory={setCategory}/>

        </div>

        <div className='w-11/12 max-w-[1200px] min-h-[50vh] mx-auto flex flex-wrap justify-center items-center'>

          {

            loading ? (<Spinner/>) : (<Cards courses={courses} category={category}/>)

          }

        </div>

      </div>

    </div>
  );

  // Always shows Navbar and Filter.

  // Shows Spinner until loading is false.

  // Then shows Cards component with data.

}

export default App
