import React from 'react'
import Header from '../components/Header';
import UserPanel from '../components/UserPanel';
import ListaJuegos from '../components/ListaJuegos';

const User = () => {
  return (
    <div>
        <Header/>
        <UserPanel/>
        <ListaJuegos/>
    </div>
  )
}

export default User
