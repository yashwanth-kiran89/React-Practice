import './index.css'

const PasswordItem = props => {
  const {passwordItem, passwordShow, onDelPass} = props
  const {username, password, website, id} = passwordItem

  const onDelete = () => {
    onDelPass(id)
  }
  const passImg = (
    <img
      src="https://assets.ccbp.in/frontend/react-js/password-manager-stars-img.png"
      alt="stars"
      className="stars"
    />
  )
  return (
    <li className="list-item">
      <div className="profile-con">
        <p className="profile-let">Y</p>
      </div>
      <div className="details-con">
        <p className="text">{website}</p>
        <p className="text">{username}</p>
        <p className="text">{passwordShow ? `${password}` : passImg}</p>
      </div>
      <button className="del-btn" onClick={onDelete} data-testid="delete">
        {' '}
        <img
          src="https://assets.ccbp.in/frontend/react-js/password-manager-delete-img.png"
          alt="delete"
          className="del"
        />
      </button>
    </li>
  )
}

export default PasswordItem
