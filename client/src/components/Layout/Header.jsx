import { Icon } from '../Icons'

export default function Header({ onMenuClick }) {
  return (
    <header className="header">
      <div className="header-left">
        <button className="menu-btn" onClick={onMenuClick}>
          <Icon name="menu" size={20} />
        </button>
      </div>

      <div className="header-right">
        <button className="notif-btn">
          <Icon name="bell" size={19} />
          <span className="notif-badge">3</span>
        </button>
        <div className="header-user">
          <div className="user-avatar">A</div>
          <div>
            <div className="user-name">Ahmed Ali</div>
            <div className="user-role">System Admin</div>
          </div>
        </div>
      </div>
    </header>
  )
}
