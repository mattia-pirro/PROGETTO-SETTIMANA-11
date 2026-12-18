import { Outlet } from 'react-router'
import MySidebar from './Sidebar'
import MyNavbar from './Navbar'
import MyPlayer from './Player'

function Layout() {
  return (
    <div className="d-flex text-white">
      <MySidebar />
      <div className="flex-grow-1" style={{ minWidth: 0 }}>
        <MyNavbar />
        <main className="px-4 pt-4 overflow-x-hidden" style={{ marginBottom: '90px' }}>
          <Outlet />
        </main>
      </div>
      <MyPlayer />
    </div>
  )
}

export default Layout
