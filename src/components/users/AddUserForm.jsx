import React,{useState} from 'react'
import Button from '../common/Button'
import Input from '../common/Input'
function AddUserForm({getUsers}) {
    const [name,setName] = useState("")
    const [email,setEmail] = useState("")
    const addUser = () => {
        fetch('http://localhost:3001/user',{
            method:'POST',
            headers:{
                'Content-Type':'application/json'
            },
            body:JSON.stringify({name,email})
        })
        .then(response => response.json())
        .then(() => {
            getUsers()
            setEmail("")
            setName("")
        })
    }
  return (
    <div clasName="form-card">
        <h2>Add User</h2>
      <Input
        type="text"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <Input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <Button text="Add User" 
      color="green"
      onClick={addUser} />
    </div>
  )
}

export default AddUserForm