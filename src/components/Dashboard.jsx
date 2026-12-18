import {
  Container,
  Row,
  Col,
  Card,
  CardBody,
  Button,
  Badge
} from 'reactstrap'

import { Link } from 'react-router-dom'

import {
  FaTachometerAlt,
  FaListAlt,
  FaPlus,
  FaClipboardList,
  FaCog,
  FaMapMarkerAlt,
  FaBoxOpen,
  FaFileAlt
} from 'react-icons/fa'

export default function Dashboard() {

  const items = [
    {
      name: 'Wireless Earbuds',
      location: 'Library Building',
      status: 'FOUND',
      color: 'success',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT4lOvGEMIFahrMOlTXz5IFwuC5hPtDXRqMAlgnBoJu3Q&s=10'
    },
    {
      name: 'Black Wallet',
      location: 'Student Center',
      status: 'LOST',
      color: 'danger',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSEydHw-cdRmTuhV6fGk8A9WRwoUp8GQi7PaEoOyOlsIg&s=10'
    },
    {
      name: 'Keys with Key Chain',
      location: 'Parking Area',
      status: 'FOUND',
      color: 'success',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTM-lLkzSYycI4geXoZeA1xlyu63AhkimY9eiIzErZrMw&s=10'
    }
  ]

  return (
    <div style={{
      backgroundColor: '#F3F6FA',
      minHeight: '100vh',
      padding: '35px 0'
    }}>
      <Container fluid>
        <Row>

          {/* Sidebar */}
          <Col lg="3" md="4" className="mb-4">
            <Card className="border-0 shadow-sm h-100">
              <CardBody className="p-4">

                <h6 className="fw-bold text-muted mb-4">
                  MY WORKSPACE
                </h6>

                <Link
                  to="/dashboard"
                  className="d-flex align-items-center text-decoration-none p-3 rounded mb-2"
                  style={{
                    backgroundColor: '#E7EDF5',
                    color: '#244B7A',
                    fontWeight: 'bold'
                  }}
                >
                  <FaTachometerAlt className="me-3" />
                  Dashboard
                </Link>

                <a
                  href="#my-reports"
                  className="d-flex align-items-center text-decoration-none p-3 mb-2"
                  style={{ color: '#526174' }}
                >
                  <FaListAlt className="me-3" />
                  Manage Your Listing
                </a>

                <Link
                  to="/report"
                  className="d-flex align-items-center text-decoration-none p-3 mb-2"
                  style={{ color: '#526174' }}
                >
                  <FaPlus className="me-3" />
                  My Item Report
                </Link>

                <Link
                  to="/my-claims"
                  className="d-flex align-items-center text-decoration-none p-3 mb-2"
                  style={{ color: '#526174' }}
                >
                  <FaClipboardList className="me-3" />
                  My Claim
                </Link>

                <a
                  href="#"
                  className="d-flex align-items-center text-decoration-none p-3"
                  style={{ color: '#526174' }}
                >
                  <FaCog className="me-3" />
                  Settings
                </a>

              </CardBody>
            </Card>
          </Col>

          {/* Dashboard Content */}
          <Col lg="9" md="8">

            {/* Heading */}
            <div className="mb-4">
              <h2 className="fw-bold" style={{ color: '#244B7A' }}>
                My Dashboard
              </h2>

              <p className="text-muted">
                A quick overview of your reports, found items and claims.
              </p>
            </div>

            {/* Statistics Cards */}
            <Row className="mb-4">

              <Col md="4" className="mb-3">
                <Card className="border-0 shadow-sm h-100">
                  <CardBody className="p-4">
                    <div className="d-flex justify-content-between align-items-center">
                      <div>
                        <p className="text-muted mb-2">
                          Active Reports
                        </p>
                        <h2 className="fw-bold" style={{ color: '#244B7A' }}>
                          03
                        </h2>
                      </div>

                      <FaFileAlt size={35} color="#244B7A" />
                    </div>
                  </CardBody>
                </Card>
              </Col>

              <Col md="4" className="mb-3">
                <Card className="border-0 shadow-sm h-100">
                  <CardBody className="p-4">
                    <div className="d-flex justify-content-between align-items-center">
                      <div>
                        <p className="text-muted mb-2">
                          Lost Items
                        </p>
                        <h2 className="fw-bold text-danger">
                          02
                        </h2>
                      </div>

                      <FaBoxOpen size={35} color="#DC3545" />
                    </div>
                  </CardBody>
                </Card>
              </Col>

              <Col md="4" className="mb-3">
                <Card className="border-0 shadow-sm h-100">
                  <CardBody className="p-4">
                    <div className="d-flex justify-content-between align-items-center">
                      <div>
                        <p className="text-muted mb-2">
                          Report Submitted
                        </p>
                        <h2 className="fw-bold text-success">
                          03
                        </h2>
                      </div>

                      <FaClipboardList size={35} color="#198754" />
                    </div>
                  </CardBody>
                </Card>
              </Col>

            </Row>

            {/* My Reports */}
            <div id="my-reports">

              <div className="d-flex justify-content-between align-items-center mb-3">
                <h4 className="fw-bold" style={{ color: '#244B7A' }}>
                  My Item Reports
                </h4>

                <Link to="/report" className="text-decoration-none">
                  <Button
                    style={{
                      backgroundColor: '#244B7A',
                      border: 'none'
                    }}
                  >
                    <FaPlus className="me-2" />
                    Add Report
                  </Button>
                </Link>
              </div>

              {items.map((item, index) => (
                <Card className="border-0 shadow-sm mb-3" key={index}>
                  <CardBody className="p-3">

                    <Row className="align-items-center">

                      <Col md="3" xs="12" className="mb-3 mb-md-0">
                        <img
                          src={item.image}
                          alt={item.name}
                          style={{
                            width: '100%',
                            height: '120px',
                            objectFit: 'cover',
                            borderRadius: '8px'
                          }}
                        />
                      </Col>

                      <Col md="5" xs="12">
                        <Badge color={item.color} className="mb-2">
                          {item.status}
                        </Badge>

                        <h5 className="fw-bold mb-2" style={{ color: '#244B7A' }}>
                          {item.name}
                        </h5>

                        <p className="text-muted mb-0">
                          <FaMapMarkerAlt className="me-2" />
                          {item.location}
                        </p>
                      </Col>

                      <Col md="4" xs="12" className="mt-3 mt-md-0">
                        <div className="d-flex flex-wrap gap-2">

                          <Link to="/item-details">
                            <Button color="primary" size="sm">
                              View
                            </Button>
                          </Link>

                          <Link to="/report">
                            <Button color="secondary" outline size="sm">
                              Edit
                            </Button>
                          </Link>

                          <Button color="danger" outline size="sm">
                            Delete
                          </Button>

                        </div>
                      </Col>

                    </Row>

                  </CardBody>
                </Card>
              ))}

            </div>

            {/* Navigation Buttons */}
            <div className="mt-4">

              <Link to="/browse" className="text-decoration-none">
                <Button color="secondary" outline>
                  Browse Items
                </Button>
              </Link>

              <Link to="/nearby-map" className="text-decoration-none ms-2">
                <Button color="secondary" outline>
                  <FaMapMarkerAlt className="me-2" />
                  Nearby Map
                </Button>
              </Link>

              <Link to="/my-claims" className="text-decoration-none ms-2">
                <Button color="secondary" outline>
                  My Claims
                </Button>
              </Link>

            </div>

          </Col>
        </Row>
      </Container>
    </div>
  )
}
