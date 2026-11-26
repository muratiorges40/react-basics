import React from 'react'
import { Link } from 'react-router-dom'
function NavBar() {
  return (
    <nav className='navbar'>
      <h2>Git Hub Explorer</h2>
     <div>
       <Link to='/'>Home</Link>
        <Link to='/repos'>Repositories</Link>
    </div>
    </nav>
  )
}

export default NavBar