import UserForm from './components/UserForm/UserForm.tsx'
import Users from './components/Users/Users.tsx'
import type { User } from './types.ts'
import { useState } from "react";

const App = () => {

    const [users, setUsers] = useState<User[]>([]);

    const addUser = (user: User) => {
        setUsers(prevState => [...prevState, user]);
    };







    return (
      <>
        <header></header>
        <main className='container'>
          <div className='row'>
            <div className='col-6'>
              <UserForm
                  onSubmit={addUser}
              />
            </div>
            <div className='col-6'>
              <Users />
            </div>
          </div>
        </main>
      </>
  )
}

export default App
