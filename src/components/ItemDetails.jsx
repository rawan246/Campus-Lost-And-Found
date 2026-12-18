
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
  FaCalendarAlt,
  FaEnvelope,
  FaArrowLeft,
  FaTag
} from 'react-icons/fa'

export default function ItemDetails() {
  return (
    <Container className="py-5">

      <Link
        to="/browse"
        className="text-decoration-none mb-4 d-inline-block"
        style={{ color: '#244B7A' }}
      >
        <FaArrowLeft className="me-2" />
        Back to Browse Items
      </Link>

      <Card className="border-0 shadow-sm">
        <CardBody className="p-4">

          <Row className="align-items-center">

            <Col md="5" className="mb-4 mb-md-0">

              <img
                src="https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcTWHMBAPMXqPeoNdxJ-nzuRdZ_gixw31bhQGVzNV8G6lektqStboH6F0XUidgtqjlnBkwopg4Iilgnr-fnIIKznHsVhh3GqexhOROEBWr9M5HOSJ9OZNLXxCxMIeQ7gwPuRJBJWTBZeWA&usqp=CAc"
                alt="iPhone 14"
                style={{
                  width: '100%',
                  height: '350px',
                  objectFit: 'contain',
                  backgroundColor: '#F3F6FA',
                  borderRadius: '10px'
                }}
              />

            </Col>

            <Col md="7">

              <div className="mb-3">
                <Badge
                  color="success"
                  className="px-3 py-2"
                >
                  Found Item
                </Badge>
              </div>

              <h2
                className="fw-bold mb-3"
                style={{ color: '#244B7A' }}
              >
                iPhone 14
              </h2>

              <p className="text-secondary mb-4">
                A black iPhone 14 was found on campus.
                The phone has a black case.
              </p>

              <hr />

              <div className="mb-3">
                <FaTag className="me-2" style={{ color: '#244B7A' }} />
                <strong>Category:</strong> Electronics
              </div>

              <div className="mb-3">
                <FaMapMarkerAlt
                  className="me-2"
                  style={{ color: '#244B7A' }}
                />
                <strong>Location:</strong> University Library
              </div>

              <div className="mb-3">
                <FaCalendarAlt
                  className="me-2"
                  style={{ color: '#244B7A' }}
                />
                <strong>Date:</strong> 10 November 2026
              </div>

              <div className="mb-4">
                <FaEnvelope
                  className="me-2"
                  style={{ color: '#244B7A' }}
                />
                <strong>Contact Email:</strong> student@example.com
              </div>

              <Button
                className="border-0 px-4"
                style={{ backgroundColor: '#244B7A' }}
              >
                Submit Claim Request
              </Button>

            </Col>
          </Row>

        </CardBody>
      </Card>

    </Container>
  )
}
