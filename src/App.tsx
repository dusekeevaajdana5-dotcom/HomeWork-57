import UserForm from './components/UserForm/UserForm.tsx'
import Users from './components/Users/Users.tsx'
import type { User } from './types.ts'
import { useState } from "react";


const App = () => {

    const [users, setUsers] = useState<User[]>([
        {
            id:'1',
            name: 'Aidana',
            email: 'dusekeevaajdana5@gmail.com',
            category: 'Admin'
        },
        {
            id:'2',
            name: 'Elena',
            email: 'Elenatext@gmail.com',
            category: 'User'
        },
        {
            id:'3',
            name: 'Alex',
            email: 'Alextext@gmail.com',
            category: 'Editor'
        },
    ]);




    const addUser = (user: User) => {
        setUsers(prevState => [...prevState, user]);
    };


    return (
      <>
        <header></header>
        <main className='container'>
          <div className='row'>
            <div className='col-4'>
              <UserForm
                  onSubmit={addUser}
              />
            </div>
            <div className='col-8'>
              <Users
                 users={users}
              />
            </div>
          </div>
        </main>
      </>
  )
}

export default App
