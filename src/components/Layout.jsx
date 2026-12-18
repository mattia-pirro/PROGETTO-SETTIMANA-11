import { Outlet } from 'react-router'
import MySidebar from './Sidebar'
import MyNavbar from './Navbar'
import MyPlayer from './Player'

function Layout() {
  return (
    <div className="d-flex vh-100 text-white">
      <MySidebar />
      <div className="d-flex flex-column flex-grow-1 overflow-hidden">
        <main className="flex-grow-1 overflow-auto">
          <MyNavbar />
          <div className="p-4">
            <Outlet />
          </div>
        </main>
        <MyPlayer />
      </div>
    </div>
  )
}

export default Layout
