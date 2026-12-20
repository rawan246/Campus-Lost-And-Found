
import { useState, useEffect } from 'react'

import {
  Container,
  Row,
  Col,
  Card,
  CardBody,
  Button,
  Badge,
  Input,
  Alert
} from 'reactstrap'

import {
  Link,
  useSearchParams,
  useNavigate
} from 'react-router-dom'

import { useDispatch, useSelector } from 'react-redux'

import { readOneItemThunk } from '../features/itemSlice'
import { addClaimThunk } from '../features/claimSlice'

import {
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaEnvelope,
  FaArrowLeft,
  FaTag,
  FaBoxOpen
} from 'react-icons/fa'

export default function ItemDetails() {

  const dispatch = useDispatch()
  const navigate = useNavigate()

  const [searchParams] = useSearchParams()

  const itemId = searchParams.get('itemId')

  const item = useSelector((state) => state.item.selectedItem)
  const isLoading = useSelector((state) => state.item.isLoading)
  const user = useSelector((state) => state.user.user)

  const [claimMessage, setClaimMessage] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [claimLoading, setClaimLoading] = useState(false)

  // Read Item Details
  useEffect(() => {
    if (itemId) {
      dispatch(readOneItemThunk(itemId))
    }
  }, [dispatch, itemId])

  // Submit Claim
  const handleClaim = async () => {

    setMessage('')
    setError('')

    if (!user) {
      navigate('/login')
      return
    }

    if (!claimMessage.trim()) {
      setError("Please enter your claim message!")
      return
    }

    setClaimLoading(true)

    const newClaim = {
      itemId: item._id,
      email: user.email,
      claimMessage: claimMessage.trim()
    }

    const result = await dispatch(addClaimThunk(newClaim))

    setClaimLoading(false)

    if (addClaimThunk.fulfilled.match(result)) {
      setMessage("Claim request submitted successfully!")
      setClaimMessage('')
    } else {
      setError("Failed to submit claim. Please try again.")
    }
  }

  // Loading
  if (isLoading && !item) {
    return (
      <Container className="py-5 text-center">
        Loading item details...
      </Container>
    )
  }

  // Item Not Found
  if (!item) {
    return (
      <Container className="py-5">

        <Alert color="warning">
          Item not found!
        </Alert>

        <Link to="/browse">
          Back to Browse Items
        </Link>

      </Container>
    )
  }

  const canClaim =
    item.type === 'Found' &&
    !item.isResolved &&
    user?.email?.toLowerCase() !== item.email?.toLowerCase()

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

              {item.image ? (

                <img
                  src={item.image}
                  alt={item.itemName}
                  style={{
                    width: '100%',
                    height: '350px',
                    objectFit: 'contain',
                    backgroundColor: '#F3F6FA',
                    borderRadius: '10px'
                  }}
                />

              ) : (

                <div
                  className="d-flex align-items-center justify-content-center"
                  style={{
                    height: '350px',
                    backgroundColor: '#F3F6FA',
                    borderRadius: '10px'
                  }}
                >
                  <FaBoxOpen size={75} color="#244B7A" />
                </div>

              )}

            </Col>

            <Col md="7">

              <div className="mb-3">

                <Badge
                  color={item.type === 'Found' ? 'success' : 'primary'}
                  className="px-3 py-2"
                >
                  {item.type} Item
                </Badge>

                {item.isResolved && (
                  <Badge color="secondary" className="ms-2 px-3 py-2">
                    Resolved
                  </Badge>
                )}

              </div>

              <h2
                className="fw-bold mb-3"
                style={{ color: '#244B7A' }}
              >
                {item.itemName}
              </h2>

              <p className="text-secondary mb-4">
                {item.description}
              </p>

              <hr />

              <div className="mb-3">
                <FaTag className="me-2" style={{ color: '#244B7A' }} />
                <strong>Category:</strong> {item.category}
              </div>

              <div className="mb-3">
                <FaMapMarkerAlt
                  className="me-2"
                  style={{ color: '#244B7A' }}
                />
                <strong>Location:</strong> {item.location}
              </div>

              <div className="mb-3">
                <FaCalendarAlt
                  className="me-2"
                  style={{ color: '#244B7A' }}
                />
                <strong>Date:</strong>{' '}
                {new Date(item.date).toLocaleDateString()}
              </div>

              <div className="mb-4">
                <FaEnvelope
                  className="me-2"
                  style={{ color: '#244B7A' }}
                />
                <strong>Contact Email:</strong> {item.email}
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

              {canClaim ? (

                <>

                  <div className="mb-3">

                    <label className="fw-semibold mb-2">
                      Why are you claiming this item?
                    </label>

                    <Input
                      type="textarea"
                      rows="3"
                      value={claimMessage}
                      onChange={(e) => setClaimMessage(e.target.value)}
                      placeholder="Explain why this item belongs to you..."
                    />

                  </div>

                  <Button
                    className="border-0 px-4"
                    style={{ backgroundColor: '#244B7A' }}
                    onClick={handleClaim}
                    disabled={claimLoading}
                  >
                    {claimLoading
                      ? "Submitting..."
                      : "Submit Claim Request"}
                  </Button>

                </>

              ) : (

                <Alert color="secondary">
                  {item.isResolved
                    ? "This item has already been resolved."
                    : item.type !== 'Found'
                    ? "Claims are available for found items only."
                    : "You cannot submit a claim for your own item."}
                </Alert>

              )}

            </Col>

          </Row>

        </CardBody>
      </Card>

    </Container>
  )
}
