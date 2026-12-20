
import { useState, useEffect } from 'react'

import {
  Container,
  Row,
  Col,
  Card,
  CardBody,
  Badge,
  Input,
  Button,
  Alert
} from 'reactstrap'

import { Link } from 'react-router-dom'

import { useDispatch, useSelector } from 'react-redux'

import { readItemThunk } from '../features/itemSlice'
import { readCategoriesThunk } from '../features/categorySlice'

import {
  FaMapMarkerAlt,
  FaBoxOpen,
  FaMobileAlt,
  FaWallet,
  FaKey,
  FaLocationArrow
} from 'react-icons/fa'

export default function NearbyMap() {

  const dispatch = useDispatch()

  const items = useSelector((state) => state.item.items)
  const categories = useSelector((state) => state.category.categories)
  const isLoading = useSelector((state) => state.item.isLoading)

  const [currentLocation, setCurrentLocation] = useState(null)
  const [selectedCategory, setSelectedCategory] = useState('all')

  const [locationError, setLocationError] = useState('')
  const [isLocating, setIsLocating] = useState(false)

  // Read Items and Categories
  useEffect(() => {
    dispatch(readItemThunk())
    dispatch(readCategoriesThunk())
  }, [dispatch])

  // Get Current Location
  const getCurrentLocation = () => {

    setLocationError('')

    if (!navigator.geolocation) {
      setLocationError("Geolocation is not supported by your browser!")
      return
    }

    setIsLocating(true)

    navigator.geolocation.getCurrentPosition(

      (position) => {

        setCurrentLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude
        })

        setIsLocating(false)
      },

      (error) => {

        if (error.code === 1) {
          setLocationError("Please allow location access in your browser.")
        } else if (error.code === 2) {
          setLocationError("Your current location is unavailable.")
        } else {
          setLocationError("Unable to get your location. Please try again.")
        }

        setIsLocating(false)
      },

      {
        enableHighAccuracy: true,
        timeout: 15000
      }
    )
  }

  // Calculate Distance Between Two Locations
  const calculateDistance = (lat1, lng1, lat2, lng2) => {

    const earthRadius = 6371

    const dLat = (lat2 - lat1) * Math.PI / 180
    const dLng = (lng2 - lng1) * Math.PI / 180

    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(lat1 * Math.PI / 180) *
      Math.cos(lat2 * Math.PI / 180) *
      Math.sin(dLng / 2) ** 2

    const safeA = Math.min(1, Math.max(0, a))

    const distance = 2 * earthRadius *
      Math.atan2(Math.sqrt(safeA), Math.sqrt(1 - safeA))

    return distance
  }

  // Get Nearby Items Within 5 KM
  const nearbyItems = currentLocation

    ? items
        .filter((item) =>
          Number.isFinite(item.lat) &&
          Number.isFinite(item.lng)
        )
        .map((item) => ({
          ...item,
          distance: calculateDistance(
            currentLocation.lat,
            currentLocation.lng,
            item.lat,
            item.lng
          )
        }))
        .filter((item) => item.distance <= 5)
        .filter((item) =>
          selectedCategory === 'all' ||
          item.category === selectedCategory
        )
        .sort((a, b) => a.distance - b.distance)

    : []

  // OpenStreetMap URL
  const getMapUrl = () => {

    if (!currentLocation) return ''

    const { lat, lng } = currentLocation

    const deltaLat = 0.025
    const deltaLng = 0.025 / Math.cos(lat * Math.PI / 180)

    const bbox = [
      lng - deltaLng,
      lat - deltaLat,
      lng + deltaLng,
      lat + deltaLat
    ].join(',')

    return `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat}%2C${lng}`
  }

  // Item Icon
  const getItemIcon = (category) => {

    if (category === 'Electronics') return FaMobileAlt
    if (category === 'Personal Items') return FaWallet
    if (category === 'Accessories') return FaKey

    return FaBoxOpen
  }

  return (
    <Container className="py-5">

      <h2
        className="fw-bold mb-2"
        style={{ color: '#244B7A' }}
      >
        Nearby Map
      </h2>

      <p className="text-secondary mb-4">
        Explore lost and found items around your current location.
      </p>

      {locationError && (
        <Alert color="danger">
          {locationError}
        </Alert>
      )}

      <Row>

        {/* Map Section */}
        <Col lg="8" className="mb-4">

          <Card className="border-0 shadow-sm">
            <CardBody>

              <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-3">

                <h5 className="fw-bold mb-0">
                  Campus Locations
                </h5>

                <Button
                  onClick={getCurrentLocation}
                  disabled={isLocating}
                  style={{
                    backgroundColor: '#244B7A',
                    border: 'none'
                  }}
                >
                  <FaLocationArrow className="me-2" />

                  {isLocating
                    ? "Finding Location..."
                    : "Use My Location"}

                </Button>

              </div>

              {currentLocation ? (

                <iframe
                  title="OpenStreetMap Current Location"
                  src={getMapUrl()}
                  width="100%"
                  height="420"
                  style={{
                    border: 'none',
                    borderRadius: '12px'
                  }}
                  loading="lazy"
                  allowFullScreen
                />

              ) : (

                <div
                  className="d-flex flex-column align-items-center justify-content-center"
                  style={{
                    height: '420px',
                    backgroundColor: '#E8EEF3',
                    borderRadius: '12px',
                    textAlign: 'center',
                    padding: '20px'
                  }}
                >

                  <FaMapMarkerAlt
                    size={55}
                    color="#244B7A"
                  />

                  <h5 className="fw-bold mt-3">
                    Find Items Near You
                  </h5>

                  <p className="text-secondary">
                    Allow location access to view the map
                    and discover nearby lost and found items.
                  </p>

                  <Button
                    onClick={getCurrentLocation}
                    style={{
                      backgroundColor: '#244B7A',
                      border: 'none'
                    }}
                  >
                    Get Current Location
                  </Button>

                </div>

              )}

              {/* Coordinates */}
              {currentLocation && (

                <Alert color="light" className="mt-3 mb-0">

                  <FaMapMarkerAlt
                    className="me-2"
                    style={{ color: '#244B7A' }}
                  />

                  **Your Current Location**

                  <div className="small text-secondary mt-2">
                    Latitude: {currentLocation.lat.toFixed(6)}
                    <br />
                    Longitude: {currentLocation.lng.toFixed(6)}
                  </div>

                </Alert>

              )}

            </CardBody>
          </Card>

        </Col>

        {/* Nearby Items */}
        <Col lg="4">

          <h5 className="fw-bold mb-3">
            Nearby Items
          </h5>

          {/* Category Filter */}
          <Input
            type="select"
            className="mb-3"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >

            <option value="all">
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

          {!currentLocation ? (

            <Card className="border-0 shadow-sm">
              <CardBody className="text-center py-4">

                <FaMapMarkerAlt
                  size={35}
                  color="#244B7A"
                />

                <p className="text-secondary mt-3 mb-0">
                  Set your current location to find nearby items.
                </p>

              </CardBody>
            </Card>

          ) : isLoading ? (

            <p className="text-center text-secondary">
              Loading nearby items...
            </p>

          ) : nearbyItems.length === 0 ? (

            <Card className="border-0 shadow-sm">
              <CardBody className="text-center py-4">

                <FaBoxOpen size={35} color="#244B7A" />

                <h6 className="fw-bold mt-3">
                  No Nearby Items
                </h6>

                <p className="text-secondary mb-0">
                  No items with saved coordinates were found
                  within 5 km of your location.
                </p>

              </CardBody>
            </Card>

          ) : (

            <>

              <p className="text-secondary small mb-3">
                {nearbyItems.length} items found within 5 km.
              </p>

              {nearbyItems.map((item) => {

                const ItemIcon = getItemIcon(item.category)

                return (

                  <Card
                    className="border-0 shadow-sm mb-3"
                    key={item._id}
                  >

                    <CardBody>

                      <div className="d-flex align-items-center mb-2">

                        <ItemIcon
                          size={24}
                          className="me-3"
                          style={{ color: '#244B7A' }}
                        />

                        <div>

                          <h6 className="fw-bold mb-1">
                            {item.itemName}
                          </h6>

                          <Badge
                            color={item.type === 'Found' ? 'success' : 'primary'}
                          >
                            {item.type}
                          </Badge>

                        </div>

                      </div>

                      <p className="text-secondary mb-1">

                        <FaMapMarkerAlt className="me-2" />

                        {item.location}

                      </p>

                      <p className="text-secondary small mb-2">
                        Distance: {item.distance.toFixed(2)} km
                      </p>

                      {item.isResolved && (
                        <Badge color="secondary" className="mb-2">
                          Resolved
                        </Badge>
                      )}

                      <Link
                        to={`/item-details?itemId=${item._id}`}
                        className="d-block text-decoration-none fw-semibold mt-2"
                        style={{ color: '#244B7A' }}
                      >
                        View Details →
                      </Link>

                    </CardBody>

                  </Card>

                )
              })}

            </>

          )}

        </Col>

      </Row>

      <div className="mt-3">

        <Link to="/browse" className="text-decoration-none">

          <Button color="secondary" outline>
            Browse All Items
          </Button>

        </Link>

      </div>

    </Container>
  )
}
