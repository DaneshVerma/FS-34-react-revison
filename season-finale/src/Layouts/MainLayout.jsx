import Main from '../screens/Main.jsx'
import Bottom from '../screens/Bottom.jsx'
import Navbar from '../components/Navbar.jsx'

const MainLayout = () => {
  return (
      <div>
          <Navbar />
          <Main   />
          <Bottom  />
    </div>
  )
}

export default MainLayout