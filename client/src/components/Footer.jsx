
import { Container, Row, Col } from 'reactstrap'
import { FaEnvelope } from 'react-icons/fa'
import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer
      className="py-2 mt-4"
      style={{ backgroundColor: '#244B7A', color: 'white' }}
    >
      <Container>
        <Row className="align-items-center">

          <Col md="4">
            <h6 className="fw-bold mb-1">
              Campus Lost & Found
            </h6>

            <p className="mb-0" style={{ fontSize: '10px' }}>
              Helping our campus community reunite with lost belongings.
            </p>
          </Col>

          <Col md="4" className="text-center">
            <div className="d-flex align-items-center justify-content-center">
              <FaEnvelope className="me-2" size={13} />
              <span style={{ fontSize: '12px' }}>Contact</span>
            </div>

            <Link
              to="/about-developers"
              className="text-white text-decoration-none"
              style={{ fontSize: '12px' }}
            >
              About the Developers
            </Link>
          </Col>

          <Col md="4" className="text-md-end">
            <p className="mb-0" style={{ fontSize: '10px' }}>
              Campus Lost & Found © 2026
            </p>
          </Col>

        </Row>
      </Container>
    </footer>
  )
}
