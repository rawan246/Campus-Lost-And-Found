
import {
  Container,
  Row,
  Col,
  Card,
  CardBody,
  Badge,
  Input
} from 'reactstrap'

import {
  FaMapMarkerAlt,
  FaMobileAlt,
  FaWallet,
  FaKey
} from 'react-icons/fa'

export default function NearbyMap() {
  return (
    <Container className="py-5">

      <h2
        className="fw-bold mb-2"
        style={{ color: '#244B7A' }}
      >
        Nearby Map
      </h2>

      <p className="text-secondary mb-4">
        Explore lost and found items around the campus.
      </p>

      <Row>

        {/* Map Section */}
        <Col lg="8" className="mb-4">

          <Card className="border-0 shadow-sm">
            <CardBody>

              <h5 className="fw-bold mb-3">
                Campus Locations
              </h5>

              <div
                style={{
                  height: '420px',
                  backgroundColor: '#E8EEF3',
                  borderRadius: '12px',
                  position: 'relative',
                  overflow: 'hidden'
                }}
              >

                {/* Roads */}
                <div style={{
                  position: 'absolute',
                  width: '120%',
                  height: '45px',
                  backgroundColor: '#FFFFFF',
                  top: '45%',
                  left: '-10%',
                  transform: 'rotate(-12deg)'
                }} />

                <div style={{
                  position: 'absolute',
                  width: '45px',
                  height: '120%',
                  backgroundColor: '#FFFFFF',
                  left: '48%',
                  top: '-10%',
                  transform: 'rotate(15deg)'
                }} />

                {/* Buildings */}
                <div style={{
                  position: 'absolute',
                  top: '10%',
                  left: '8%',
                  backgroundColor: '#D2DFE9',
                  padding: '18px',
                  borderRadius: '8px',
                  color: '#244B7A',
                  fontWeight: 'bold'
                }}>
                  Library
                </div>

                <div style={{
                  position: 'absolute',
                  top: '12%',
                  right: '8%',
                  backgroundColor: '#D2DFE9',
                  padding: '18px',
                  borderRadius: '8px',
                  color: '#244B7A',
                  fontWeight: 'bold'
                }}>
                  Building A
                </div>

                <div style={{
                  position: 'absolute',
                  bottom: '12%',
                  left: '10%',
                  backgroundColor: '#D2DFE9',
                  padding: '18px',
                  borderRadius: '8px',
                  color: '#244B7A',
                  fontWeight: 'bold'
                }}>
                  Cafeteria
                </div>

                <div style={{
                  position: 'absolute',
                  bottom: '12%',
                  right: '8%',
                  backgroundColor: '#D2DFE9',
                  padding: '18px',
                  borderRadius: '8px',
                  color: '#244B7A',
                  fontWeight: 'bold'
                }}>
                  Main Hall
                </div>

                {/* Location Markers */}
                <FaMapMarkerAlt
                  size={30}
                  color="#244B7A"
                  style={{
                    position: 'absolute',
                    top: '28%',
                    left: '28%'
                  }}
                />

                <FaMapMarkerAlt
                  size={30}
                  color="#198754"
                  style={{
                    position: 'absolute',
                    top: '55%',
                    right: '25%'
                  }}
                />

                <FaMapMarkerAlt
                  size={30}
                  color="#DC3545"
                  style={{
                    position: 'absolute',
                    bottom: '27%',
                    left: '55%'
                  }}
                />

                <div style={{
                  position: 'absolute',
                  bottom: '10px',
                  right: '10px',
                  backgroundColor: 'white',
                  padding: '8px 12px',
                  borderRadius: '6px',
                  fontSize: '12px',
                  color: '#667085'
                }}>
                  Illustrative Campus Map
                </div>

              </div>

              {/* Map Legend */}
              <div className="d-flex flex-wrap gap-4 mt-3">

                <span>
                  <FaMapMarkerAlt color="#244B7A" className="me-2" />
                  Lost Items
                </span>

                <span>
                  <FaMapMarkerAlt color="#198754" className="me-2" />
                  Found Items
                </span>

                <span>
                  <FaMapMarkerAlt color="#DC3545" className="me-2" />
                  Recent Reports
                </span>

              </div>

            </CardBody>
          </Card>

        </Col>

        {/* Nearby Items */}
        <Col lg="4">

          <h5 className="fw-bold mb-3">
            Nearby Items
          </h5>

          {/* Category Filter */}
          <Input type="select" className="mb-3">
            <option value="all">All Categories</option>
            <option value="electronics">Electronics</option>
            <option value="personal">Personal Items</option>
            <option value="accessories">Accessories</option>
            <option value="documents">Documents</option>
            <option value="clothing">Clothing</option>
            <option value="other">Other</option>
          </Input>

          {/* iPhone */}
          <Card className="border-0 shadow-sm mb-3">
            <CardBody>

              <div className="d-flex align-items-center mb-2">
                <FaMobileAlt
                  size={24}
                  className="me-3"
                  style={{ color: '#244B7A' }}
                />

                <div>
                  <h6 className="fw-bold mb-1">iPhone</h6>
                  <Badge color="success">Found</Badge>
                </div>
              </div>

              <p className="text-secondary mb-0">
                <FaMapMarkerAlt className="me-2" />
                Library
              </p>

            </CardBody>
          </Card>

          {/* Wallet */}
          <Card className="border-0 shadow-sm mb-3">
            <CardBody>

              <div className="d-flex align-items-center mb-2">
                <FaWallet
                  size={24}
                  className="me-3"
                  style={{ color: '#244B7A' }}
                />

                <div>
                  <h6 className="fw-bold mb-1">Wallet</h6>
                  <Badge color="primary">Lost</Badge>
                </div>
              </div>

              <p className="text-secondary mb-0">
                <FaMapMarkerAlt className="me-2" />
                Cafeteria
              </p>

            </CardBody>
          </Card>

          {/* Keys */}
          <Card className="border-0 shadow-sm mb-3">
            <CardBody>

              <div className="d-flex align-items-center mb-2">
                <FaKey
                  size={24}
                  className="me-3"
                  style={{ color: '#244B7A' }}
                />

                <div>
                  <h6 className="fw-bold mb-1">Keys</h6>
                  <Badge color="success">Found</Badge>
                </div>
              </div>

              <p className="text-secondary mb-0">
                <FaMapMarkerAlt className="me-2" />
                Building A
              </p>

            </CardBody>
          </Card>

        </Col>

      </Row>

    </Container>
  )
}
