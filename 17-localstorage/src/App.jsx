import React from 'react'

const App = () => {

  const user = {
    name: "Gyan",
    age: 24,
    city: "Delhi"
  }

  localStorage.setItem("user", JSON.stringify(user));

  const data = localStorage.getItem("user");
  console.log(data);
  // Four item is is very neccessary in local storage 
  // 1. Key
  // 2. Value
  // 3. setItem
  // 4. getItem
  // 5. localStorage is used to store data in the browser
  // 6. Data is stored in the form of string
  // 7. We can use JSON.stringify() to convert object to string
  // 8. We can use JSON.parse() to convert string to object
  // 9. localStorage data is persistent even after closing the browser
  // 10. localStorage has a limit of 5MB
  // 11. localStorage is synchronous
  // 12. localStorage is not secure, so do not store sensitive data in it
  // 13. localStorage is accessible from any page on the same domain
  // 14. Key means the name of the item you want to store
  // 15. Value means the data you want to store
  // 16. setItem is used to store data in localStorage
  // 17. getItem is used to retrieve data from localStorage
  
  return (
    <div>
      App
    </div>
  )
}

export default App
