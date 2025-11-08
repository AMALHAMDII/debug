import { useState } from 'react'

function Profile({ name, bio }) {
  return (
    <div>
      <h2>{name}</h2>
      <p>{bio}</p>
    </div>
  )
}

function App() {
  const [show, setShow] = useState(false)
  const person = {
    fullName: "Amalyne",
    bio: "Développeuse passionnée",
  }

  
  const toggleShow = () => {
    setShow(!show)  
  }

  return (
    <div>
      <h1>Application de Débogage</h1>
      <button onClick={toggleShow}>Afficher le profil</button>
      {show && <Profile name={person.fullName} bio={person.bio} />}
    </div>
  )
}

export default App
