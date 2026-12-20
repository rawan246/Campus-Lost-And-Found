
import { useEffect } from 'react'

import {
  Container,
  Row,
  Col,
  Card,
  CardBody,
  Button,
  Badge,
  Alert
} from 'reactstrap'

import { Link } from 'react-router-dom'

import { useDispatch, useSelector } from 'react-redux'

import { readMyClaimsThunk } from '../features/claimSlice'

import {
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaBoxOpen
} from 'react-icons/fa'

export default function MyClaims() {

  const dispatch = useDispatch()

  const user = useSelector((state) => state.user.user)
  const claims = useSelector((state) => state.claim.claims)
  const isLoading = useSelector((state) => state.claim.isLoading)
  const error = useSelector((state) => state.claim.error)

  // Read User Claims
  useEffect(() => {
    if (user?.email) {
      dispatch(readMyClaimsThunk(user.email))
    }
  }, [dispatch, user])

  // Get Badge Color
  const getStatusColor = (status) => {
    if (status === 'Pending') return 'warning'
    if (status === 'Approved') return 'success'
    if (status === 'Rejected') return 'danger'
    return 'secondary'
  }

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

        {/* Not Logged In */}
        {!user && (
          <Alert color="warning">
            Please login to view your claims.
            <Link to="/login" className="ms-2">
              Login
            </Link>
          </Alert>
        )}

        {/* Error */}
        {error && (
          <Alert color="danger">
            Unable to load claims: {error}
          </Alert>
        )}

        {/* Loading */}
        {isLoading ? (

          <div className="text-center py-5">
            Loading Claims...
          </div>

        ) : user && claims.length === 0 ? (

          <Card className="border-0 shadow-sm">
            <CardBody className="text-center py-5">

              <FaBoxOpen size={45} color="#244B7A" />

              <h5 className="fw-bold mt-3">
                No Claims Found
              </h5>

              <p className="text-muted">
                You have not submitted any claim requests yet.
              </p>

              <Link to="/browse">
                <Button
                  style={{
                    backgroundColor: '#244B7A',
                    border: 'none'
                  }}
                >
                  Browse Items
                </Button>
              </Link>

            </CardBody>
          </Card>

        ) : (

          /* Claims Cards */
          <Row>

            {claims.map((claim) => (

              <Col md="4" className="mb-4" key={claim._id}>

                <Card className="border-0 shadow-sm h-100">

                  {claim.itemId?.image ? (

                    <img
                      src={claim.itemId.image}
                      alt={claim.itemId.itemName}
                      style={{
                        width: '100%',
                        height: '190px',
                        objectFit: 'cover'
                      }}
                    />

                  ) : (

                    <div
                      className="d-flex justify-content-center align-items-center"
                      style={{
                        height: '190px',
                        backgroundColor: '#E8EEF3'
                      }}
                    >
                      <FaBoxOpen size={50} color="#244B7A" />
                    </div>

                  )}

                  <CardBody className="p-4">

                    <Badge
                      color={getStatusColor(claim.status)}
                      className="mb-3"
                    >
                      {claim.status}
                    </Badge>

                    <h5 className="fw-bold" style={{ color: '#244B7A' }}>
                      {claim.itemId?.itemName || 'Item Not Available'}
                    </h5>

                    <p className="text-muted mb-2">
                      <FaMapMarkerAlt className="me-2" />
                      {claim.itemId?.location || 'Location not available'}
                    </p>

                    <p className="text-muted mb-3">
                      <FaCalendarAlt className="me-2" />
                      Requested {
                        new Date(claim.claimDate).toLocaleDateString()
                      }
                    </p>

                    {claim.itemId?._id && (
                      <Link
                        to={`/item-details?itemId=${claim.itemId._id}`}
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
                    )}

                  </CardBody>
                </Card>

              </Col>

            ))}

          </Row>

        )}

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
                  Your claim request was rejected.
                </p>
              </Col>

            </Row>

          </CardBody>
        </Card>

      </Container>
    </div>
  )
}
