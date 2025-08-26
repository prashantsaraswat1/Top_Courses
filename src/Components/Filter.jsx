import React from 'react'

const Filter = (props) => {

  let filterData = props.filterData;
  let category = props.category;
  let setCategory = props.setCategory;

  // filterData: This is an array containing the categories like "All", "Development", "Business", etc. It is passed from the parent (App.jsx).

  // category: This holds the currently selected category. It is also passed from App.jsx and used to highlight the active button.

  // setCategory: This is a function passed from App.jsx that updates the selected category in the parent component’s state.


  function filterHandler(title) {

    setCategory(title);
  }

  // This function is triggered when any category button is clicked.

  // It updates the category state (via setCategory) with the title of the clicked category.

  // title represents the category (like "All", "Development", etc.).


  // Rendering the Buttons

  return (
    <div className='w-11/12 flex flex-wrap max-w-max space-x-4 mx-auto gap-y-4 py-4 justify-center'>

        {
          filterData.map( (data) => (

            <button className={`text-lg px-2 py-1 rounded-md font-medium text-white bg-black border-2 hover:opacity-50
             transition-all duration-200
             ${
                category === data.title
                  ? " border-white opacity-60"
                  : "border-transparent opacity-40"
              }
             `}
             key={data.id}
             onClick={() => filterHandler(data.title)}>
             {data.title}</button>
          ))
        }

    </div>
  )

  // The button's border and opacity change based on whether it is the currently selected category.

  // If the button corresponds to the selected category (category === data.title), it has a white border and opacity-60.

  // Otherwise, the button has a transparent border and opacity-40.

  // The onClick event on each button calls filterHandler(data.title), passing the title of the clicked category to filterHandler().

  // This changes the selected category, which then triggers a re-render of the component and highlights the active button.
  
}

export default Filter