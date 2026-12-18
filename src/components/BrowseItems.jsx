
import {
  Container,
  Row,
  Col,
  Card,
  CardBody,
  Input,
  Button,
  Badge
} from 'reactstrap'

import { Link } from 'react-router-dom'

import {
  FaSearch,
  FaMapMarkerAlt,
  FaCalendarAlt
} from 'react-icons/fa'

export default function BrowseItems() {

  const items = [
    {
      name: 'Wireless Earbuds',
      location: 'Library Building',
      date: 'Oct 8, 2026',
      status: 'FOUND',
      color: 'success',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT4lOvGEMIFahrMOlTXz5IFwuC5hPtDXRqMAlgnBoJu3Q&s=10'
    },
    {
      name: 'Black Wallet',
      location: 'Student Center',
      date: 'Oct 7, 2026',
      status: 'LOST',
      color: 'danger',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSEydHw-cdRmTuhV6fGk8A9WRwoUp8GQi7PaEoOyOlsIg&s=10'
    },
    {
      name: 'Keys with Key Chain',
      location: 'Student Center',
      date: 'Oct 6, 2026',
      status: 'FOUND',
      color: 'success',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTM-lLkzSYycI4geXoZeA1xlyu63AhkimY9eiIzErZrMw&s=10'
    }
  ]

  return (
    <div style={{
      backgroundColor: '#F3F6FA',
      minHeight: '100vh',
      padding: '45px 0'
    }}>
      <Container>

        {/* Page Heading */}
        <div className="mb-4">
          <h2 className="fw-bold" style={{ color: '#244B7A' }}>
            Browse Items
          </h2>

          <p className="text-muted">
            Search all lost and found reports and narrow results with filters.
          </p>
        </div>

        {/* Search and Filters */}
        <Card className="border-0 shadow-sm mb-4">
          <CardBody className="p-4">
            <Row className="g-3 align-items-end">

              <Col md="6">
                <label className="fw-semibold mb-2">
                  Search
                </label>

                <Input
                  type="text"
                  placeholder="Search item, keyword or location..."
                />
              </Col>

              <Col md="3">
                <label className="fw-semibold mb-2">
                  Category
                </label>

                <Input type="select">
                  <option>All Categories</option>
                  <option>Electronics</option>
                  <option>Personal Items</option>
                  <option>Accessories</option>
                  <option>Documents</option>
                  <option>Clothing</option>
                  <option>Other</option>
                </Input>
              </Col>

              <Col md="3">
                <Button
                  style={{
                    backgroundColor: '#244B7A',
                    border: 'none',
                    width: '100%',
                    padding: '9px'
                  }}
                >
                  <FaSearch className="me-2" />
                  Apply Filters
                </Button>
              </Col>

            </Row>
          </CardBody>
        </Card>

        {/* Items List */}
        <Row>
          {items.map((item, index) => (
            <Col md="4" className="mb-4" key={index}>
              <Card className="border-0 shadow-sm h-100">

                <img
                  src={item.image}
                  alt={item.name}
                  style={{
                    width: '100%',
                    height: '190px',
                    objectFit: 'cover'
                  }}
                />

                <CardBody className="p-4">

                  <Badge color={item.color} className="mb-3">
                    {item.status}
                  </Badge>

                  <h5 className="fw-bold" style={{ color: '#244B7A' }}>
                    {item.name}
                  </h5>

                  <p className="text-muted mb-2">
                    <FaMapMarkerAlt className="me-2" />
                    {item.location}
                  </p>

                  <p className="text-muted mb-3">
                    <FaCalendarAlt className="me-2" />
                    Reported {item.date}
                  </p>

                  <Link
                    to="/item-details"
                    className="text-decoration-none fw-semibold"
                    style={{ color: '#244B7A' }}
                  >
                    View item details →
                  </Link>

                </CardBody>
              </Card>
            </Col>
          ))}
        </Row>

      </Container>
    </div>
  )
}
