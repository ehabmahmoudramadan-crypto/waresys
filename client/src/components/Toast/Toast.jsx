import { useData } from '../../context/DataStore'
import { Icon } from '../Icons'
import './Toast.css'

const icons = {
  success: <Icon name="check" size={14} color="#fff" />,
  warning: <Icon name="warning" size={14} color="#fff" />,
  error: <Icon name="close" size={14} color="#fff" />,
  info: <Icon name="info" size={14} color="#fff" />,
}

export default function Toast() {
  const { toasts } = useData()
  return (
    <div className="toast-container">
      {toasts.map(t => (
        <div key={t.id} className={`toast toast-${t.type}`}>
          <span className="toast-icon">{icons[t.type]}</span>
          <span>{t.message}</span>
        </div>
      ))}
    </div>
  )
}
