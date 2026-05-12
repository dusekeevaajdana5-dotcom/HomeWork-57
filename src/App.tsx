import UserForm from './components/UserForm/UserForm.tsx'
import Users from './components/Users/Users.tsx'

const App = () => {
  return (
      <>
        <header></header>

        <main className='container'>
          <div className='row'>
            <div className='col-6'>
              <UserForm />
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
