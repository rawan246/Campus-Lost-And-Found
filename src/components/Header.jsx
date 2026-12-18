
import {
  Navbar,
  Nav,
  NavItem,
  NavLink,
  Button
} from 'reactstrap'

import { Link } from 'react-router-dom'

import {
  FaHome,
  FaSearch,
  FaMapMarkerAlt,
  FaClipboardList
} from 'react-icons/fa'

export default function Header() {
  return (
    <Navbar
      expand="md"
      className="campus-navbar px-4 py-3"
      style={{ backgroundColor: '#244B7A' }}
    >
      <Nav className="me-auto align-items-center" navbar>

        <NavItem>
          <NavLink tag={Link} to="/">
            <FaHome className="me-2" />
            Home
          </NavLink>
        </NavItem>

        <NavItem>
          <NavLink tag={Link} to="/dashboard">
            <FaClipboardList className="me-2" />
            Dashboard
          </NavLink>
        </NavItem>

        <NavItem>
          <NavLink tag={Link} to="/browse">
            <FaSearch className="me-2" />
            Browse Items
          </NavLink>
        </NavItem>

        <NavItem>
          <NavLink tag={Link} to="/nearby-map">
            <FaMapMarkerAlt className="me-2" />
            Nearby Map
          </NavLink>
        </NavItem>

        <NavItem>
          <NavLink tag={Link} to="/my-claims">
            <FaClipboardList className="me-2" />
            My Claims
          </NavLink>
        </NavItem>

      </Nav>

      <div className="d-flex align-items-center gap-2">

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
          to="/report"
          style={{
            backgroundColor: 'white',
            color: '#244B7A',
            borderColor: 'white'
          }}
        >
          Report Item
        </Button>

      </div>
    </Navbar>
  )
}
