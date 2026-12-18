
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
  FaMapMarkerAlt,
  FaCalendarAlt
} from 'react-icons/fa'

export default function MyClaims() {

  const claims = [
    {
      name: 'Wireless Earbuds',
      location: 'Library Building',
      date: 'Oct 8, 2026',
      status: 'Pending',
      color: 'warning',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT4lOvGEMIFahrMOlTXz5IFwuC5hPtDXRqMAlgnBoJu3Q&s=10'
    },
    {
      name: 'Black Wallet',
      location: 'Student Center',
      date: 'Oct 7, 2026',
      status: 'Approved',
      color: 'success',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSEydHw-cdRmTuhV6fGk8A9WRwoUp8GQi7PaEoOyOlsIg&s=10'
    },
    {
      name: 'Keys with Key Chain',
      location: 'Building A',
      date: 'Oct 6, 2026',
      status: 'Rejected',
      color: 'danger',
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
            My Claims
          </h2>

          <p className="text-muted">
            Track the status of your item claim requests.
          </p>
        </div>

        {/* Claims Cards */}
        <Row>

          {claims.map((claim, index) => (
            <Col md="4" className="mb-4" key={index}>

              <Card className="border-0 shadow-sm h-100">

                <img
                  src={claim.image}
                  alt={claim.name}
                  style={{
                    width: '100%',
                    height: '190px',
                    objectFit: 'cover'
                  }}
                />

                <CardBody className="p-4">

                  <Badge color={claim.color} className="mb-3">
                    {claim.status}
                  </Badge>

                  <h5 className="fw-bold" style={{ color: '#244B7A' }}>
                    {claim.name}
                  </h5>

                  <p className="text-muted mb-2">
                    <FaMapMarkerAlt className="me-2" />
                    {claim.location}
                  </p>

                  <p className="text-muted mb-3">
                    <FaCalendarAlt className="me-2" />
                    Requested {claim.date}
                  </p>

                  <Link
                    to="/item-details"
                    className="text-decoration-none"
                  >
                    <Button
                      color="secondary"
                      outline
                      style={{ width: '100%' }}
                    >
                      View Claim
                    </Button>
                  </Link>

                </CardBody>
              </Card>

            </Col>
          ))}

        </Row>

        {/* How Claims Work */}
        <Card className="border-0 shadow-sm mt-3">
          <CardBody className="p-4">

            <h4 className="fw-bold mb-4" style={{ color: '#244B7A' }}>
              How Claim Requests Work
            </h4>

            <Row>

              <Col md="4" className="mb-3">
                <Badge color="warning" className="mb-2">
                  Pending
                </Badge>

                <p className="text-muted mb-0">
                  Your claim request is waiting for review.
                </p>
              </Col>

              <Col md="4" className="mb-3">
                <Badge color="success" className="mb-2">
                  Approved
                </Badge>

                <p className="text-muted mb-0">
                  Your claim has been approved. Contact the item's reporter.
                </p>
              </Col>

              <Col md="4" className="mb-3">
                <Badge color="danger" className="mb-2">
                  Rejected
                </Badge>

                <p className="text-muted mb-0">
                  Your claim request was rejected. Review the claim status details.
                </p>
              </Col>

            </Row>

          </CardBody>
        </Card>

      </Container>
    </div>
  )
}
