import React, { useRef, useState } from 'react'

function App() {
  const [counter, setcounter] = useState(0)
  const counterRef = useRef(0)
  // console.log("counterRef", counterRef);
  console.log("Component render");

  const incrementRef = () => {
    counterRef.current = counterRef.current + 1
    console.log("counterRef.current", counterRef.current);

  }
  return (
    <div>
      <div>
        Counter
      </div>
      {counter}
      <button onClick={() => setcounter(counter + 1)}>
        State +
      </button>
      <button onClick={() => incrementRef()}>
        Use Ref +
      </button>

    </div>
  )
}

export default App

// import { Route, Routes } from 'react-router'
// import Home from './Pages/Home'
// import About from "./Pages/About"
// import Dashboard from './admin-panel/Dashboard'
// import AdminProducts from './admin-panel/AdminProducts'
// import Settings from './admin-panel/Settings'
// import Login from './Pages/Login'
// import ProtectedRoute from './components/ProtectedRoute'
// import AdminLayout from './admin-panel/AdminLayout'

// function App() {

//   return (
//     <>
//       <Routes>
//         <Route index element={<Home />} />
//         <Route path="about" element={<About />} />
//         <Route path="login" element={<Login />} />

//         <Route path="admin" element={<AdminLayout />}>
//           <Route index element={<Dashboard />} />
//           <Route path="products" element={
//             <ProtectedRoute>
//               <AdminProducts />
//             </ProtectedRoute>
//           } />
//           <Route path="settings" element={
//             <ProtectedRoute>
//               <Settings />
//             </ProtectedRoute>
//           } />

//         </Route>

//         {/* <Route path="admin" element={<Dashboard />}>
//           <Route index element={<Home />} />
//           <Route path="products" element={<AdminProducts />} />
//         </Route> */}


//       </Routes>
//     </>
//   )
// }

// export default App
