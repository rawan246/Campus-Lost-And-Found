
import { useState } from 'react'

import {
  Navbar,
  Nav,
  NavItem,
  NavLink,
  Button,
  Input
} from 'reactstrap'

import { Link, useNavigate } from 'react-router-dom'

import { useDispatch, useSelector } from 'react-redux'
import { logoutUser } from '../features/userSlice'

import {
  FaHome,
  FaSearch,
  FaMapMarkerAlt,
  FaClipboardList,
  FaUserShield
} from 'react-icons/fa'

export default function Header() {

  const navigate = useNavigate()
  const dispatch = useDispatch()

  const user = useSelector((state) => state.user.user)

  const [searchText, setSearchText] = useState('')

  // Handle Search
  const handleSearch = (e) => {
    e.preventDefault()

    const searchValue = searchText.trim()

    if (searchValue) {
      navigate(`/browse?search=${encodeURIComponent(searchValue)}`)
    } else {
      navigate('/browse')
    }
  }

  // Logout
  const handleLogout = () => {
    dispatch(logoutUser())
    navigate('/login')
  }

  return (
    <Navbar
      expand="md"
      className="campus-navbar px-4 py-3"
      style={{ backgroundColor: '#244B7A' }}
    >

      <Nav className="me-auto align-items-center" navbar>

        <NavItem>
          <NavLink tag={Link} to="/" className="text-white">
            <FaHome className="me-2" />
            Home
          </NavLink>
        </NavItem>

        <NavItem>
          <NavLink tag={Link} to="/browse" className="text-white">
            <FaSearch className="me-2" />
            Browse Items
          </NavLink>
        </NavItem>

        <NavItem>
          <NavLink tag={Link} to="/nearby-map" className="text-white">
            <FaMapMarkerAlt className="me-2" />
            Nearby Map
          </NavLink>
        </NavItem>

        {user?.accountType === 'Student' && (
          <>
            <NavItem>
              <NavLink tag={Link} to="/dashboard" className="text-white">
                Dashboard
              </NavLink>
            </NavItem>

            <NavItem>
              <NavLink tag={Link} to="/my-claims" className="text-white">
                <FaClipboardList className="me-2" />
                My Claims
              </NavLink>
            </NavItem>
          </>
        )}

        {user?.accountType === 'Staff' && (
          <NavItem>
            <NavLink
              tag={Link}
              to="/staff-dashboard"
              className="text-white"
            >
              <FaClipboardList className="me-2" />
              Staff Dashboard
            </NavLink>
          </NavItem>
        )}

        {user?.accountType === 'Admin' && (
          <NavItem>
            <NavLink
              tag={Link}
              to="/admin-dashboard"
              className="text-white"
            >
              <FaUserShield className="me-2" />
              Admin Dashboard
            </NavLink>
          </NavItem>
        )}

      </Nav>

      {/* Navigation Search */}
      <form
        onSubmit={handleSearch}
        className="d-flex align-items-center my-2 mx-md-3"
        style={{ maxWidth: '300px', width: '100%' }}
      >

        <Input
          type="search"
          placeholder="Search items..."
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />

        <Button
          type="submit"
          className="ms-2"
          style={{
            backgroundColor: 'white',
            color: '#244B7A',
            border: 'none'
          }}
        >
          <FaSearch />
        </Button>

      </form>

      {/* Account Buttons */}
      <div className="d-flex align-items-center gap-2">

        {user ? (

          <>
            {user.accountType === 'Student' && (
              <Button
                tag={Link}
                to="/report"
                style={{
                  backgroundColor: 'white',
                  color: '#244B7A',
                  borderColor: 'white'
                }}
              >
                Report Item
              </Button>
            )}

            <Button
              onClick={handleLogout}
              outline
              style={{
                color: 'white',
                borderColor: 'white'
              }}
            >
              Logout
            </Button>
          </>

        ) : (

          <>
            <Button
              tag={Link}
              to="/login"
              outline
              style={{
                color: 'white',
                borderColor: 'white'
              }}
            >
              Login
            </Button>

            <Button
              tag={Link}
              to="/signup"
              style={{
                backgroundColor: 'white',
                color: '#244B7A',
                borderColor: 'white'
              }}
            >
              Sign Up
            </Button>
          </>

        )}

      </div>

    </Navbar>
  )
}
