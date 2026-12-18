import MySidebarContent from './SidebarContent'

function MySidebar() {
  return (
    <aside
      className="sidebar bg-black pt-4 pb-3 flex-shrink-0 d-flex flex-column sticky-top vh-100"
      style={{ width: '220px', paddingLeft: '20px', paddingRight: '20px' }}
    >
      <MySidebarContent />
    </aside>
  )
}

export default MySidebar
