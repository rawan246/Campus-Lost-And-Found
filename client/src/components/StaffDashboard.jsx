
import { useEffect, useState } from 'react'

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

import {
  readClaimsThunk,
  reviewClaimThunk
} from '../features/claimSlice'

import {
  FaClipboardList,
  FaCheckCircle,
  FaTimesCircle,
  FaMapMarkerAlt,
  FaBoxOpen
} from 'react-icons/fa'

export default function StaffDashboard() {

  const dispatch = useDispatch()

  const user = useSelector((state) => state.user.user)
  const claims = useSelector((state) => state.claim.claims)
  const isLoading = useSelector((state) => state.claim.isLoading)

  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [reviewLoading, setReviewLoading] = useState(null)

  // Read All Claims
  useEffect(() => {
    if (user?.accountType === 'Staff') {
      dispatch(readClaimsThunk())
    }
  }, [dispatch, user])

  // Review Claim
  const handleReview = async (claimId, status) => {

    setError('')
    setMessage('')

    setReviewLoading(claimId)

    const result = await dispatch(
      reviewClaimThunk({
        claimId,
        status
      })
    )

    if (reviewClaimThunk.fulfilled.match(result)) {

      setMessage(
        status === 'Approved'
          ? 'Claim approved successfully!'
          : 'Claim rejected successfully!'
      )

      await dispatch(readClaimsThunk())

    } else {

      setError('Unable to review this claim. Please try again.')

    }

    setReviewLoading(null)
  }

  // Status Color
  const getStatusColor = (status) => {

    if (status === 'Pending') return 'warning'
    if (status === 'Approved') return 'success'
    if (status === 'Rejected') return 'danger'

    return 'secondary'
  }

  // Check Staff Account
  if (!user || user.accountType !== 'Staff') {

    return (
      <Container className="py-5">

        <Alert color="danger">
          Access denied. This page is available to Staff members only.
        </Alert>

        <Link to="/dashboard">
          Back to Dashboard
        </Link>

      </Container>
    )
  }

  // Statistics
  const pendingClaims = claims.filter(
    (claim) => claim.status === 'Pending'
  ).length

  const approvedClaims = claims.filter(
    (claim) => claim.status === 'Approved'
  ).length

  const rejectedClaims = claims.filter(
    (claim) => claim.status === 'Rejected'
  ).length

  return (

    <div style={{
      backgroundColor: '#F3F6FA',
      minHeight: '100vh',
      padding: '45px 0'
    }}>

      <Container>

        {/* Page Heading */}
        <div className="mb-4">

          <h2
            className="fw-bold"
            style={{ color: '#244B7A' }}
          >
            Staff Dashboard
          </h2>

          <p className="text-secondary">
            Review and manage student claim requests.
          </p>

          <p className="text-secondary">
            Welcome, {user.username}
          </p>

        </div>

        {message && (
          <Alert color="success">
            {message}
          </Alert>
        )}

        {error && (
          <Alert color="danger">
            {error}
          </Alert>
        )}

        {/* Statistics */}
        <Row className="mb-4">

          <Col md="4" className="mb-3">
            <Card className="border-0 shadow-sm h-100">
              <CardBody className="p-4">

                <p className="text-muted mb-2">
                  Pending Claims
                </p>

                <h2 className="fw-bold text-warning">
                  {pendingClaims}
                </h2>

              </CardBody>
            </Card>
          </Col>

          <Col md="4" className="mb-3">
            <Card className="border-0 shadow-sm h-100">
              <CardBody className="p-4">

                <p className="text-muted mb-2">
                  Approved Claims
                </p>

                <h2 className="fw-bold text-success">
                  {approvedClaims}
                </h2>

              </CardBody>
            </Card>
          </Col>

          <Col md="4" className="mb-3">
            <Card className="border-0 shadow-sm h-100">
              <CardBody className="p-4">

                <p className="text-muted mb-2">
                  Rejected Claims
                </p>

                <h2 className="fw-bold text-danger">
                  {rejectedClaims}
                </h2>

              </CardBody>
            </Card>
          </Col>

        </Row>

        {/* Claims Section */}
        <div className="d-flex align-items-center mb-4">

          <FaClipboardList
            size={25}
            color="#244B7A"
            className="me-2"
          />

          <h4
            className="fw-bold mb-0"
            style={{ color: '#244B7A' }}
          >
            All Claim Requests
          </h4>

        </div>

        {isLoading ? (

          <div className="text-center py-5">
            Loading Claims...
          </div>

        ) : claims.length === 0 ? (

          <Card className="border-0 shadow-sm">

            <CardBody className="text-center py-5">

              <FaBoxOpen
                size={45}
                color="#244B7A"
              />

              <h5 className="fw-bold mt-3">
                No Claims Found
              </h5>

              <p className="text-secondary mb-0">
                There are no claim requests at the moment.
              </p>

            </CardBody>

          </Card>

        ) : (

          claims.map((claim) => (

            <Card
              className="border-0 shadow-sm mb-3"
              key={claim._id}
            >

              <CardBody className="p-4">

                <Row className="align-items-center">

                  <Col md="8">

                    <div className="mb-2">

                      <Badge color={getStatusColor(claim.status)}>
                        {claim.status}
                      </Badge>

                    </div>

                    <h5
                      className="fw-bold"
                      style={{ color: '#244B7A' }}
                    >
                      {claim.itemId?.itemName || 'Item Not Available'}
                    </h5>

                    <p className="text-secondary mb-2">
                      <strong>Student Email:</strong> {claim.email}
                    </p>

                    <p className="text-secondary mb-2">
                      <strong>Claim Message:</strong> {claim.claimMessage}
                    </p>

                    <p className="text-secondary mb-2">
                      <FaMapMarkerAlt className="me-2" />
                      {claim.itemId?.location || 'Location not available'}
                    </p>

                    <p className="text-muted small mb-0">
                      Request Date: {new Date(claim.claimDate).toLocaleDateString()}
                    </p>

                    {claim.itemId?._id && (

                      <Link
                        to={`/item-details?itemId=${claim.itemId._id}`}
                        className="text-decoration-none small d-inline-block mt-2"
                        style={{ color: '#244B7A' }}
                      >
                        View Item Details
                      </Link>

                    )}

                  </Col>

                  <Col md="4" className="mt-3 mt-md-0">

                    {claim.status === 'Pending' && (

                      <div className="d-flex flex-wrap gap-2">

                        <Button
                          color="success"
                          disabled={reviewLoading === claim._id}
                          onClick={() => handleReview(claim._id, 'Approved')}
                        >

                          <FaCheckCircle className="me-1" />

                          {reviewLoading === claim._id
                            ? 'Processing...'
                            : 'Approve'}

                        </Button>

                        <Button
                          color="danger"
                          outline
                          disabled={reviewLoading === claim._id}
                          onClick={() => handleReview(claim._id, 'Rejected')}
                        >

                          <FaTimesCircle className="me-1" />
                          Reject

                        </Button>

                      </div>

                    )}

                    {claim.status !== 'Pending' && (

                      <p className="text-secondary mb-0">
                        This request has already been reviewed.
                      </p>

                    )}

                  </Col>

                </Row>

              </CardBody>

            </Card>

          ))

        )}

        <div className="mt-4">

          <Link to="/browse" className="text-decoration-none">

            <Button
              color="secondary"
              outline
            >
              Browse Items
            </Button>

          </Link>

        </div>

      </Container>

    </div>
  )
}
