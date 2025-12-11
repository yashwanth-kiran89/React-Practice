import {Component} from 'react'
import {v4 as uuidv4} from 'uuid'
import PasswordItem from '../PasswordItem'
import './index.css'

class PasswordManager extends Component {
  state = {
    website: '',
    username: '',
    password: '',
    search: '',
    passwordShow: false,
    passwordsList: [],
  }

  onUsername = event => {
    this.setState({username: event.target.value})
  }

  onWebsite = event => {
    this.setState({website: event.target.value})
  }

  onPassword = event => {
    this.setState({password: event.target.value})
  }

  onformSubmit = event => {
    event.preventDefault()
    const {website, username, password} = this.state
    if (website === '' || username === '' || password === '') return
    const newPassItem = {
      id: uuidv4(),
      website,
      username,
      password,
    }

    this.setState(prev => ({
      passwordsList: [...prev.passwordsList, newPassItem],
      website: '',
      username: '',
      password: '',
    }))
  }

  onDelPass = id => {
    const {passwordsList} = this.state
    const updated = passwordsList.filter(each => each.id !== id)
    this.setState({passwordsList: updated})
  }

  renderPasswords = (passwordsList, passwordShow) => (
    <ul className="ul-con">
      {passwordsList.map(each => (
        <PasswordItem
          passwordItem={each}
          key={each.id}
          passwordShow={passwordShow}
          onDelPass={this.onDelPass}
        />
      ))}
    </ul>
  )

  onSearch = event => {
    this.setState({search: event.target.value})
  }

  onCheckbox = () => {
    this.setState(prev => ({passwordShow: !prev.passwordShow}))
  }

  render() {
    const {passwordsList, website, password, username, search, passwordShow} =
      this.state

    const updatedPassList = passwordsList.filter(each =>
      each.website.toLowerCase().includes(search.toLowerCase()),
    )

    const noPasswords = (
      <div className="last">
        <img
          src="https://assets.ccbp.in/frontend/react-js/no-passwords-img.png"
          alt="no passwords"
          className="no-pass"
        />
        <p className="last-text">No Passwords</p>
      </div>
    )

    return (
      <div className="main-bg">
        <img
          src="https://assets.ccbp.in/frontend/react-js/password-manager-logo-img.png"
          className="logo"
          alt="app logo"
        />
        <div className="input-con">
          <form className="form-con" onSubmit={this.onformSubmit}>
            <h1 className="form-head">Add New Password</h1>
            <div className="full-inp-con">
              <div className="icon-con">
                <img
                  src="https://assets.ccbp.in/frontend/react-js/password-manager-website-img.png"
                  className="icon"
                  alt="website"
                />
              </div>
              <input
                type="text"
                placeholder="Enter Website"
                className="input-ele"
                onChange={this.onWebsite}
                value={website}
              />
            </div>
            <div className="full-inp-con">
              <div className="icon-con">
                <img
                  src="https://assets.ccbp.in/frontend/react-js/password-manager-username-img.png"
                  className="icon"
                  alt="username"
                />
              </div>
              <input
                type="text"
                placeholder="Enter Username"
                className="input-ele"
                onChange={this.onUsername}
                value={username}
              />
            </div>
            <div className="full-inp-con">
              <div className="icon-con">
                <img
                  src="https://assets.ccbp.in/frontend/react-js/password-manager-password-img.png"
                  className="icon"
                  alt="password"
                />
              </div>
              <input
                type="password"
                placeholder="Enter Password"
                className="input-ele"
                onChange={this.onPassword}
                value={password}
              />
            </div>
            <button className="submit-btn" type="submit">
              Add
            </button>
          </form>
          <img
            src="https://assets.ccbp.in/frontend/react-js/password-manager-lg-img.png"
            alt="password manager"
            className="pass-manager"
          />
        </div>
        <div className="output-con">
          <div className="output-header">
            <div className="output-header-text">
              <h1 className="output-head">Your Passwords</h1>
              <p className="pass-count">{updatedPassList.length}</p>
            </div>
            <div className="search-con">
              <div className="search-icon-con">
                <img
                  src="https://assets.ccbp.in/frontend/react-js/password-manager-search-img.png"
                  alt="search"
                  className="search-icon"
                />
              </div>
              <input
                className="search-input"
                type="search"
                placeholder="Search"
                value={search}
                onChange={this.onSearch}
              />
            </div>
          </div>
          <hr className="line" />
          <div className="check-box-con">
            <input
              type="checkbox"
              className="check-box"
              id="check"
              onChange={this.onCheckbox}
            />
            <label htmlFor="check" className="check-label">
              Show Passwords
            </label>
          </div>
          {updatedPassList.length === 0
            ? noPasswords
            : this.renderPasswords(updatedPassList, passwordShow)}
        </div>
      </div>
    )
  }
}

export default PasswordManager
