
import { useState, useEffect } from 'react'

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

import { Link, useNavigate } from 'react-router-dom'

import { useDispatch, useSelector } from 'react-redux'

import { readItemThunk } from '../features/itemSlice'
import { readCategoriesThunk } from '../features/categorySlice'

import {
  FaSearch,
  FaMapMarkerAlt,
  FaArrowRight,
  FaBoxOpen
} from 'react-icons/fa'

export default function Home() {

  const dispatch = useDispatch()
  const navigate = useNavigate()

  const items = useSelector((state) => state.item.items)
  const categories = useSelector((state) => state.category.categories)

  const [searchText, setSearchText] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All Categories')

  // Read Items and Categories
  useEffect(() => {
    dispatch(readItemThunk())
    dispatch(readCategoriesThunk())
  }, [dispatch])

  // Handle Search
  const handleSearch = (e) => {
    e.preventDefault()

    const searchValue = searchText.trim()

    navigate(
      `/browse?search=${encodeURIComponent(searchValue)}&category=${encodeURIComponent(selectedCategory)}`
    )
  }

  // Get Latest Items
  const recentItems = [...items]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 3)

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

            <form onSubmit={handleSearch}>

              <Row className="g-3">

                <Col md="6">

                  <Input
                    type="text"
                    placeholder="Search by item name, description or location..."
                    value={searchText}
                    onChange={(e) => setSearchText(e.target.value)}
                  />

                </Col>

                <Col md="3">

                  <Input
                    type="select"
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                  >

                    <option value="All Categories">
                      All Categories
                    </option>

                    {categories
                      .filter((category) => category.isActive)
                      .map((category) => (
                        <option
                          key={category._id}
                          value={category.categoryName}
                        >
                          {category.categoryName}
                        </option>
                      ))}

                  </Input>

                </Col>

                <Col md="3">

                  <Button
                    type="submit"
                    className="w-100 border-0"
                    style={{ backgroundColor: '#244B7A' }}
                  >
                    <FaSearch className="me-2" />
                    Search
                  </Button>

                </Col>

              </Row>

            </form>

          </CardBody>

        </Card>

        {/* Recently Reported Items */}
        <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">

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

          {recentItems.length === 0 ? (

            <Col>
              <Card className="border-0 shadow-sm">
                <CardBody className="text-center py-5">

                  <FaBoxOpen size={45} color="#244B7A" />

                  <h5 className="fw-bold mt-3">
                    No Items Reported Yet
                  </h5>

                  <p className="text-secondary mb-0">
                    Recently reported items will appear here.
                  </p>

                </CardBody>
              </Card>
            </Col>

          ) : (

            recentItems.map((item) => (

              <Col md="4" className="mb-3" key={item._id}>

                <Card className="border-0 shadow-sm h-100">

                  {item.image ? (

                    <img
                      src={item.image}
                      alt={item.itemName}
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
                      <FaBoxOpen size={55} color="#244B7A" />
                    </div>

                  )}

                  <CardBody>

                    <Badge
                      color={item.type === 'Found' ? 'success' : 'primary'}
                      className="mb-2"
                    >
                      {item.type}
                    </Badge>

                    <h5 className="fw-bold">
                      {item.itemName}
                    </h5>

                    <p className="text-secondary mb-2">
                      {item.category}
                    </p>

                    <p className="text-secondary small">
                      <FaMapMarkerAlt className="me-2" />
                      {item.location}
                    </p>

                    <p className="text-secondary small">
                      {new Date(item.date).toLocaleDateString()}
                    </p>

                    <Link
                      to={`/item-details?itemId=${item._id}`}
                      className="text-decoration-none"
                    >
                      <Button
                        color="primary"
                        outline
                        size="sm"
                        block
                      >
                        View Details →
                      </Button>
                    </Link>

                  </CardBody>

                </Card>

              </Col>

            ))

          )}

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
