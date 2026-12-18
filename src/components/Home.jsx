
import {
  Container,
  Button,
  Row,
  Col,
  Card,
  CardBody,
  Input,
  Badge
} from 'reactstrap'

import { Link } from 'react-router-dom'

import {
  FaSearch,
  FaMapMarkerAlt,
  FaArrowRight,
  FaBoxOpen
} from 'react-icons/fa'

export default function Home() {
  return (
    <div>

      {/* Hero Section */}
      <div
        style={{
          backgroundColor: '#F3F6FA',
          padding: '65px 0'
        }}
      >
        <Container>
          <Row className="align-items-center">

            <Col md="7">
              <h1
                className="fw-bold mb-3"
                style={{
                  color: '#244B7A',
                  fontSize: '42px'
                }}
              >
                Lost Something On Campus?
              </h1>

              <h5 className="mb-3">
                Find lost belongings and help return
                found items to their owners.
              </h5>

              <p className="text-secondary mb-4">
                A simple and organized way to report,
                search, and recover items around your university.
              </p>

              <Button
                tag={Link}
                to="/browse"
                className="border-0 me-2 px-4"
                style={{ backgroundColor: '#244B7A' }}
              >
                Browse Items
              </Button>

              <Button
                tag={Link}
                to="/nearby-map"
                color="secondary"
                outline
                className="px-4"
              >
                <FaMapMarkerAlt className="me-2" />
                Nearby Map
              </Button>
            </Col>

            <Col md="5" className="text-center mt-4 mt-md-0">
              <div
                style={{
                  backgroundColor: 'white',
                  borderRadius: '18px',
                  padding: '55px 20px',
                  boxShadow: '0 4px 15px rgba(0,0,0,0.06)'
                }}
              >
                <img
                 src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSU5bNGCO_9kT4u96Jlfc-LyxlT-NbPTlSz3-qpTmRQXA&s=10"
                 alt="Lost and Found"
                 style={{
                     width: '100%',
                     height: '180px',
                     objectFit: 'contain',
                     borderRadius: '10px'
                    }}
              />
                <h4 className="fw-bold mt-3">
                  Campus Lost & Found
                </h4>

                <p className="text-secondary mb-0">
                  Helping you find what matters.
                </p>
              </div>
            </Col>

          </Row>
        </Container>
      </div>

      {/* Search Section */}
      <Container className="py-5">

        <Card className="border-0 shadow-sm mb-5">
          <CardBody className="p-4">

            <h4
              className="fw-bold mb-3"
              style={{ color: '#244B7A' }}
            >
              <FaSearch className="me-2" />
              Find Your Lost Item
            </h4>

            <Row className="g-3">

              <Col md="6">
                <Input
                  type="text"
                  placeholder="Search by item name (e.g. iPhone, Wallet, Keys)"
                />
              </Col>

              <Col md="3">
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
                  tag={Link}
                  to="/browse"
                  className="w-100 border-0"
                  style={{ backgroundColor: '#244B7A' }}
                >
                  <FaSearch className="me-2" />
                  Search
                </Button>
              </Col>

            </Row>
          </CardBody>
        </Card>

        {/* Recently Reported Items */}
        <div className="d-flex justify-content-between align-items-center mb-4">

          <h4 className="fw-bold mb-0" style={{ color: '#244B7A' }}>
            Recently Reported Items
          </h4>

          <Link
            to="/browse"
            className="text-decoration-none fw-semibold"
            style={{ color: '#244B7A' }}
          >
            View All Items <FaArrowRight />
          </Link>

        </div>

        <Row className="mb-5">

          {/* Item 1: Wireless Earbuds */}
          <Col md="4" className="mb-3">
            <Card className="border-0 shadow-sm h-100">

              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT4lOvGEMIFahrMOlTXz5IFwuC5hPtDXRqMAlgnBoJu3Q&s=10"
                alt="Wireless Earbuds"
                style={{
                  width: '100%',
                  height: '190px',
                  objectFit: 'cover'
                }}
              />

              <CardBody>
                <Badge color="success" className="mb-2">
                  Found
                </Badge>

                <h5 className="fw-bold">Wireless Earbuds</h5>

                <p className="text-secondary mb-2">
                  Electronics
                </p>

                <p className="text-secondary small">
                  <FaMapMarkerAlt className="me-2" />
                  Library
                </p>

                <p className="text-secondary small">
                  Oct 18, 2026
                </p>

                <Button
                  tag={Link}
                  to="/item-details"
                  color="primary"
                  outline
                  size="sm"
                  block
                >
                  View Details →
                </Button>
              </CardBody>
            </Card>
          </Col>

          {/* Item 2: Black Wallet */}
          <Col md="4" className="mb-3">
            <Card className="border-0 shadow-sm h-100">

              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSEydHw-cdRmTuhV6fGk8A9WRwoUp8GQi7PaEoOyOlsIg&s=10"
                alt="Black Wallet"
                style={{
                  width: '100%',
                  height: '190px',
                  objectFit: 'cover'
                }}
              />

              <CardBody>
                <Badge color="success" className="mb-2">
                  Found
                </Badge>

                <h5 className="fw-bold">Black Wallet</h5>

                <p className="text-secondary mb-2">
                  Personal Items
                </p>

                <p className="text-secondary small">
                  <FaMapMarkerAlt className="me-2" />
                  Cafeteria
                </p>

                <p className="text-secondary small">
                  Oct 7, 2026
                </p>

                <Button
                  tag={Link}
                  to="/item-details"
                  color="primary"
                  outline
                  size="sm"
                  block
                >
                  View Details →
                </Button>
              </CardBody>
            </Card>
          </Col>

          {/* Item 3: Keys */}
          <Col md="4" className="mb-3">
            <Card className="border-0 shadow-sm h-100">

              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTM-lLkzSYycI4geXoZeA1xlyu63AhkimY9eiIzErZrMw&s=10"
                alt="Keys"
                style={{
                  width: '100%',
                  height: '190px',
                  objectFit: 'cover'
                }}
              />

              <CardBody>
                <Badge color="primary" className="mb-2">
                  Lost
                </Badge>

                <h5 className="fw-bold">Keys</h5>

                <p className="text-secondary mb-2">
                  Accessories
                </p>

                <p className="text-secondary small">
                  <FaMapMarkerAlt className="me-2" />
                  Building A
                </p>

                <p className="text-secondary small">
                  Oct 6, 2026
                </p>

                <Button
                  tag={Link}
                  to="/item-details"
                  color="primary"
                  outline
                  size="sm"
                  block
                >
                  View Details →
                </Button>
              </CardBody>
            </Card>
          </Col>

        </Row>

        {/* Items Near You */}
        <Card
          className="border-0 shadow-sm mb-5"
          style={{ backgroundColor: '#F3F6FA' }}
        >
          <CardBody className="p-4">

            <Row className="align-items-center">

              <Col md="8">
                <h4
                  className="fw-bold mb-2"
                  style={{ color: '#244B7A' }}
                >
                  <FaMapMarkerAlt className="me-2" />
                  Items Near You
                </h4>

                <p className="text-secondary mb-3">
                  Find reported items around your location.
                </p>

                <Button
                  tag={Link}
                  to="/nearby-map"
                  className="border-0"
                  style={{ backgroundColor: '#244B7A' }}
                >
                  Explore Nearby Items
                  <FaArrowRight className="ms-2" />
                </Button>
              </Col>

              <Col md="4" className="text-center mt-3 mt-md-0">
                <FaMapMarkerAlt
                  size={75}
                  color="#244B7A"
                />
              </Col>

            </Row>

          </CardBody>
        </Card>

        {/* Report Item Section */}
        <div className="text-center py-4">

          <h4 className="fw-bold" style={{ color: '#244B7A' }}>
            Found Something?
          </h4>

          <p className="text-secondary">
            Help someone get their belongings back.
          </p>

          <Button
            tag={Link}
            to="/report"
            className="border-0 px-4"
            style={{ backgroundColor: '#244B7A' }}
          >
            Report Item
          </Button>

        </div>

      </Container>
    </div>
  )
}
