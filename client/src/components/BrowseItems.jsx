
import { useState, useEffect } from 'react'

import {
  Container,
  Row,
  Col,
  Card,
  CardBody,
  Input,
  Button,
  Badge
} from 'reactstrap'

import { Link, useSearchParams } from 'react-router-dom'

import { useDispatch, useSelector } from 'react-redux'

import { readItemThunk } from '../features/itemSlice'
import { readCategoriesThunk } from '../features/categorySlice'

import {
  FaSearch,
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaBoxOpen,
  FaTimes
} from 'react-icons/fa'

export default function BrowseItems() {

  const dispatch = useDispatch()

  const [searchParams] = useSearchParams()

  const searchFromHeader = searchParams.get('search') || ''

  const categoryFromHome =
    searchParams.get('category') || 'All Categories'

  const items = useSelector((state) => state.item.items)
  const isLoading = useSelector((state) => state.item.isLoading)
  const categories = useSelector((state) => state.category.categories)

  const [searchInput, setSearchInput] = useState(searchFromHeader)
  const [selectedCategory, setSelectedCategory] = useState(categoryFromHome)
  const [selectedType, setSelectedType] = useState('All Types')

  const [appliedSearch, setAppliedSearch] = useState(
    searchFromHeader.trim().toLowerCase()
  )

  const [appliedCategory, setAppliedCategory] = useState(categoryFromHome)
  const [appliedType, setAppliedType] = useState('All Types')

  // Read Items and Categories
  useEffect(() => {
    dispatch(readItemThunk())
    dispatch(readCategoriesThunk())
  }, [dispatch])

  // Read Search and Category From URL
  useEffect(() => {

    setSearchInput(searchFromHeader)
    setAppliedSearch(searchFromHeader.trim().toLowerCase())

    setSelectedCategory(categoryFromHome)
    setAppliedCategory(categoryFromHome)

  }, [searchFromHeader, categoryFromHome])

  // Apply Filters
  const handleSearch = () => {

    setAppliedSearch(searchInput.trim().toLowerCase())
    setAppliedCategory(selectedCategory)
    setAppliedType(selectedType)

  }

  // Clear Filters
  const handleClearFilters = () => {

    setSearchInput('')
    setSelectedCategory('All Categories')
    setSelectedType('All Types')

    setAppliedSearch('')
    setAppliedCategory('All Categories')
    setAppliedType('All Types')

  }

  // Filter Items
  const filteredItems = items.filter((item) => {

    const matchesSearch =
      (item.itemName || '').toLowerCase().includes(appliedSearch) ||
      (item.description || '').toLowerCase().includes(appliedSearch) ||
      (item.location || '').toLowerCase().includes(appliedSearch)

    const matchesCategory =
      appliedCategory === 'All Categories' ||
      (item.category || '').toLowerCase() === appliedCategory.toLowerCase()

    const matchesType =
      appliedType === 'All Types' ||
      item.type === appliedType

    return matchesSearch && matchesCategory && matchesType

  })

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
            Browse Items
          </h2>

          <p className="text-muted">
            Search all lost and found reports and narrow results with filters.
          </p>

        </div>

        {/* Search and Filters */}
        <Card className="border-0 shadow-sm mb-4">

          <CardBody className="p-4">

            <Row className="g-3 align-items-end">

              {/* Search */}
              <Col md="6">

                <label className="fw-semibold mb-2">
                  Search
                </label>

                <Input
                  type="text"
                  placeholder="Search item, keyword or location..."
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleSearch()
                  }}
                />

              </Col>

              {/* Category */}
              <Col md="3">

                <label className="fw-semibold mb-2">
                  Category
                </label>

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

              {/* Type */}
              <Col md="3">

                <label className="fw-semibold mb-2">
                  Item Type
                </label>

                <Input
                  type="select"
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                >

                  <option value="All Types">All Types</option>
                  <option value="Lost">Lost Items</option>
                  <option value="Found">Found Items</option>

                </Input>

              </Col>

              {/* Buttons */}
              <Col md="6">

                <Button
                  onClick={handleSearch}
                  style={{
                    backgroundColor: '#244B7A',
                    border: 'none',
                    width: '100%',
                    padding: '9px'
                  }}
                >

                  <FaSearch className="me-2" />
                  Apply Filters

                </Button>

              </Col>

              <Col md="6">

                <Button
                  color="secondary"
                  outline
                  onClick={handleClearFilters}
                  style={{
                    width: '100%',
                    padding: '9px'
                  }}
                >

                  <FaTimes className="me-2" />
                  Clear Filters

                </Button>

              </Col>

            </Row>

          </CardBody>

        </Card>

        {/* Items List */}
        {isLoading ? (

          <div className="text-center py-5">
            <h5>Loading Items...</h5>
          </div>

        ) : filteredItems.length === 0 ? (

          <Card className="border-0 shadow-sm">

            <CardBody className="text-center py-5">

              <FaBoxOpen size={45} color="#244B7A" />

              <h5 className="fw-bold mt-3">
                No Items Found
              </h5>

              <p className="text-muted mb-0">
                No items match your search. Try another keyword or category.
              </p>

            </CardBody>

          </Card>

        ) : (

          <Row>

            {filteredItems.map((item) => (

              <Col md="4" className="mb-4" key={item._id}>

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
                      className="d-flex align-items-center justify-content-center"
                      style={{
                        height: '190px',
                        backgroundColor: '#E8EEF3'
                      }}
                    >
                      <FaBoxOpen size={55} color="#244B7A" />
                    </div>

                  )}

                  <CardBody className="p-4">

                    <Badge
                      color={item.type === 'Found' ? 'success' : 'danger'}
                      className="mb-3"
                    >
                      {item.type.toUpperCase()}
                    </Badge>

                    {item.isResolved && (

                      <Badge color="secondary" className="ms-2 mb-3">
                        Resolved
                      </Badge>

                    )}

                    <h5 className="fw-bold" style={{ color: '#244B7A' }}>
                      {item.itemName}
                    </h5>

                    <p className="text-muted mb-2">
                      {item.category}
                    </p>

                    <p className="text-muted mb-2">
                      <FaMapMarkerAlt className="me-2" />
                      {item.location}
                    </p>

                    <p className="text-muted mb-3">
                      <FaCalendarAlt className="me-2" />
                      Reported {new Date(item.date).toLocaleDateString()}
                    </p>

                    <Link
                      to={`/item-details?itemId=${item._id}`}
                      className="text-decoration-none fw-semibold"
                      style={{ color: '#244B7A' }}
                    >
                      View item details →
                    </Link>

                  </CardBody>

                </Card>

              </Col>

            ))}

          </Row>

        )}

        <div className="text-center text-muted mt-2 mb-3">
          Showing {filteredItems.length} of {items.length} items
        </div>

      </Container>

    </div>

  )
}
