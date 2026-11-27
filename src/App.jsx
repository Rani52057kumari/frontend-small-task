import { useState } from 'react'
import './App.css'

function App() {

  // const initialStudents = [
  //   { id: 1, name: "Aarav Sharma", email: "aarav@gmail.com", marks: 85, status: "Active" },
  //   { id: 2, name: "Priya Patel", email: "priya@gmail.com", marks: 92, status: "Active" },
  //   { id: 3, name: "Rahul Verma", email: "rahul@gmail.com", marks: 65, status: "Inactive" },
  //   { id: 4, name: "Sneha Gupta", email: "sneha@gmail.com", marks: 78, status: "Active" },
  //   { id: 5, name: "Aditya Singh", email: "aditya@gmail.com", marks: 55, status: "Inactive" },
  //   { id: 6, name: "Neha Kumari", email: "neha@gmail.com", marks: 88, status: "Active" }
  // ];


  // useEffect(()=>{
  //   console.log("trying");
    
  // },[])

  const [count, setCount] = useState(0)

  return (
    <>
    <h1>Count: {count}</h1>
    <button onClick={()=>setCount(count + 1)}>Increes+</button>

    <table>
      <tr>
        <th>ID</th>
        <th>Name</th>
        <th>Email</th>
        <th>Marks</th>
        <th>Status</th>
        
      </tr>
      <tr>
        <td>1</td>
        <td>Aarav Sharma</td>
        <td>aarav@gmail.com</td>
        <td>85</td>
        <td>Active</td>
      </tr>

      <tr>
        <td>2</td>
        <td>Priya Patel</td>
        <td>priya@gmail.com</td>
        <td>92</td>
        <td>Active</td>
      </tr>

      <tr>
        <td>3</td>
        <td>Rahul Verma</td>
        <td>rahul@gmail.com</td>
        <td>65</td>
        <td>Inactive</td>
      </tr>

      <tr>
        <td>4</td>
        <td>Sneha Gupta</td>
        <td>sneha@gmail.com</td>
        <td>78</td>
        <td>Active</td>
      </tr>

      <tr>
        <td>5</td>
        <td>Aditya Singh</td>
        <td>aditya@gmail.com</td>
        <td>55</td>
        <td>Inactive</td>
      </tr>

      <tr>
        <td>6</td>
        <td>Neha Kumari</td>
        <td>neha@gmail.com</td>
        <td>88</td>
        <td>Active</td>
      </tr>

    </table>

    <input type='text' placeholder='Enter data' value/>
    </>
  )
}

export default App
