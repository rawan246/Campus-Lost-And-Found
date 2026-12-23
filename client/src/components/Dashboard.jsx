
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
  readItemThunk,
  deleteItemThunk
} from '../features/itemSlice'

import {
  FaTachometerAlt,
  FaListAlt,
  FaPlus,
  FaClipboardList,
  FaMapMarkerAlt,
  FaBoxOpen,
  FaFileAlt,
  FaTrash,
  FaUserGraduate
} from 'react-icons/fa'

export default function Dashboard() {

  const dispatch = useDispatch()

  const user = useSelector((state) => state.user.user)
  const items = useSelector((state) => state.item.items)
  const isLoading = useSelector((state) => state.item.isLoading)

  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [deleteLoading, setDeleteLoading] = useState(null)

  // Read All Items
  useEffect(() => {
    dispatch(readItemThunk())
  }, [dispatch])

  // Get Current User Items
  const myItems = items.filter(
    (item) =>
      item.email?.toLowerCase() === user?.email?.toLowerCase()
  )

  // Statistics
  const activeReports = myItems.filter(
    (item) => !item.isResolved
  ).length

  const lostItems = myItems.filter(
    (item) => item.type === 'Lost'
  ).length

  const reportSubmitted = myItems.length

  // Delete Item
  const handleDelete = async (itemId) => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this item?"
    )

    if (!confirmDelete) return

    setError('')
    setMessage('')
    setDeleteLoading(itemId)

    const result = await dispatch(deleteItemThunk(itemId))

    if (deleteItemThunk.fulfilled.match(result)) {

      setMessage("Item deleted successfully!")

      await dispatch(readItemThunk())

    } else {

      setError("Failed to delete item!")

    }

    setDeleteLoading(null)
  }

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

              </CardBody>
            </Card>

          </Col>

          {/* Dashboard Content */}
          <Col lg="9" md="8">

            {/* Student Dashboard Heading */}
            <div
              className="mb-4 p-4 rounded-3 shadow-sm"
              style={{
                backgroundColor: '#E8F1FC',
                borderLeft: '6px solid #244B7A'
              }}
            >

              <div className="d-flex align-items-center mb-3">

                <div
                  className="d-flex align-items-center justify-content-center rounded-circle me-3"
                  style={{
                    width: '48px',
                    height: '48px',
                    backgroundColor: '#244B7A',
                    color: 'white'
                  }}
                >
                  <FaUserGraduate size={23} />
                </div>

                <div>
                  <h6
                    className="fw-bold mb-1"
                    style={{
                      color: '#52749D',
                      letterSpacing: '2px',
                      fontSize: '13px'
                    }}
                  >
                    CAMPUS LOST & FOUND
                  </h6>

                  <span
                    className="fw-bold"
                    style={{
                      color: '#244B7A',
                      fontSize: '14px'
                    }}
                  >
                    STUDENT DASHBOARD
                  </span>
                </div>

              </div>

              {user && (
                <h2
                  className="fw-bold mb-2"
                  style={{
                    color: '#174A83',
                    fontSize: '32px'
                  }}
                >
                  Welcome, {user.username}!
                </h2>
              )}

              <p
                className="mb-0"
                style={{
                  color: '#526174',
                  fontSize: '15px',
                  lineHeight: '1.7'
                }}
              >
                Manage your lost and found reports, track your items,
                and follow up on your claims.
              </p>

            </div>

            {!user && (
              <Alert color="warning">
                Please login to view your dashboard.

                <Link to="/login" className="ms-2">
                  Login
                </Link>
              </Alert>
            )}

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
                          {activeReports}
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
                          {lostItems}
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
                          {reportSubmitted}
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

              {isLoading ? (

                <div className="text-center py-5">
                  Loading Reports...
                </div>

              ) : myItems.length === 0 ? (

                <Card className="border-0 shadow-sm">
                  <CardBody className="text-center py-5">

                    <FaBoxOpen size={45} color="#244B7A" />

                    <h5 className="fw-bold mt-3">
                      No Reports Yet
                    </h5>

                    <p className="text-muted">
                      You have not submitted any item reports.
                    </p>

                    <Link to="/report">

                      <Button
                        style={{
                          backgroundColor: '#244B7A',
                          border: 'none'
                        }}
                      >
                        Report an Item
                      </Button>

                    </Link>

                  </CardBody>
                </Card>

              ) : (

                myItems.map((item) => {

                  const isLost = item.type === 'Lost'

                  const reportBackground = isLost
                    ? '#FFF1F2'
                    : '#F0FDF4'

                  const reportBorder = isLost
                    ? '#FCA5A5'
                    : '#86EFAC'

                  const reportText = isLost
                    ? '#B91C1C'
                    : '#15803D'

                  return (

                    <Card
                      className="shadow-sm mb-3"
                      key={item._id}
                      style={{
                        backgroundColor: reportBackground,
                        border: `2px solid ${reportBorder}`,
                        borderRadius: '12px',
                        transition: 'background-color 0.3s ease'
                      }}
                    >

                      <CardBody className="p-3">

                        <Row className="align-items-center">

                          {/* Item Image */}
                          <Col md="3" xs="12" className="mb-3 mb-md-0">

                            {item.image ? (

                              <img
                                src={item.image}
                                alt={item.itemName}
                                style={{
                                  width: '100%',
                                  height: '120px',
                                  objectFit: 'cover',
                                  borderRadius: '8px'
                                }}
                              />

                            ) : (

                              <div
                                className="d-flex align-items-center justify-content-center"
                                style={{
                                  width: '100%',
                                  height: '120px',
                                  borderRadius: '8px',
                                  backgroundColor: '#FFFFFF'
                                }}
                              >
                                <FaBoxOpen size={35} color="#244B7A" />
                              </div>

                            )}

                          </Col>

                          {/* Item Information */}
                          <Col md="5" xs="12">

                            <Badge
                              color={isLost ? 'danger' : 'success'}
                              className="mb-2"
                            >
                              {item.type.toUpperCase()}
                            </Badge>

                            {item.isResolved && (
                              <Badge color="secondary" className="ms-2 mb-2">
                                Resolved
                              </Badge>
                            )}

                            <h5
                              className="fw-bold mb-2"
                              style={{ color: reportText }}
                            >
                              {item.itemName}
                            </h5>

                            <p className="mb-1" style={{ color: '#526174' }}>
                              <FaMapMarkerAlt className="me-2" />
                              {item.location}
                            </p>

                            <p className="small mb-0" style={{ color: '#68778A' }}>
                              {item.category} | {new Date(item.date).toLocaleDateString()}
                            </p>

                          </Col>

                          {/* Action Buttons */}
                          <Col md="4" xs="12" className="mt-3 mt-md-0">

                            <div className="d-flex flex-wrap gap-2">

                              <Link to={`/item-details?itemId=${item._id}`}>

                                <Button color="primary" size="sm">
                                  View
                                </Button>

                              </Link>

                              <Link to={`/edit-item/${item._id}`}>

                                <Button
                                  color="secondary"
                                  outline
                                  size="sm"
                                >
                                  Edit
                                </Button>

                              </Link>

                              <Button
                                color="danger"
                                outline
                                size="sm"
                                disabled={deleteLoading === item._id}
                                onClick={() => handleDelete(item._id)}
                              >
                                <FaTrash className="me-1" />

                                {deleteLoading === item._id
                                  ? "Deleting..."
                                  : "Delete"}

                              </Button>

                            </div>

                          </Col>

                        </Row>

                      </CardBody>
                    </Card>

                  )
                })

              )}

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
