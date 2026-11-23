import React,{useState} from 'react'

function EditUserForm({user, onUpdate, onCancel}) {
    const [name, setName] = React.useState(user.name)
    const [email, setEmail] = React.useState(user.email)
  return (
    <div className="form-card">
      <h2>Edit User</h2>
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
      <Button text="Save" color="blue" onClick={() => onUpdate({id: user.id, name, email})} />
      <Button text="Cancel" color="gray" onClick={onCancel} />
    </div>
  )
}

export default EditUserForm