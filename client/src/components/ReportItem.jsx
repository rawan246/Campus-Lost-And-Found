
import { useState, useEffect } from 'react'

import {
  Container,
  Row,
  Col,
  Card,
  CardBody,
  Form,
  FormGroup,
  Label,
  Input,
  Button,
  Alert
} from 'reactstrap'

import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'

import { addItemThunk, readItemThunk } from '../features/itemSlice'
import { readCategoriesThunk } from '../features/categorySlice'

import {
  FaBoxOpen,
  FaSearch,
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaEnvelope,
  FaCloudUploadAlt,
  FaCheckCircle
} from 'react-icons/fa'

const itemOptions = [
  'Student ID Card',
  'Wallet',
  'Mobile Phone',
  'Laptop',
  'Laptop Charger',
  'Wireless Earbuds',
  'Headphones',
  'Keys',
  'Water Bottle',
  'Watch',
  'Bag / Backpack',
  'Books / Notebook',
  'Glasses',
  'Umbrella',
  'Calculator',
  'USB Flash Drive',
  'Power Bank',
  'Other'
]

const locationOptions = [
  'Main Building',
  'Library',
  'Student Affairs',
  'Cafeteria',
  'Computer Labs',
  'Lecture Rooms',
  'Parking Area',
  'Sports Hall',
  'Auditorium',
  'Other'
]

// Get today's local date
const getTodayDate = () => {
  const today = new Date()
  const year = today.getFullYear()
  const month = String(today.getMonth() + 1).padStart(2, '0')
  const day = String(today.getDate()).padStart(2, '0')

  return `${year}-${month}-${day}`
}

function ReportItem() {

  const dispatch = useDispatch()

  const user = useSelector((state) => state.user.user)
  const isLoading = useSelector((state) => state.item.isLoading)
  const categories = useSelector((state) => state.category.categories)

  const [formData, setFormData] = useState({
    itemName: '',
    customItemName: '',
    description: '',
    category: '',
    type: 'Lost',
    location: '',
    customLocation: '',
    date: ''
  })

  const [image, setImage] = useState('')
  const [coordinates, setCoordinates] = useState(null)
  const [confirmation, setConfirmation] = useState(false)

  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const todayDate = getTodayDate()

  // Background colors inside the report card only
  const reportBackground =
    formData.type === 'Lost' ? '#FFF1F2' : '#F0FDF4'

  const reportBorder =
    formData.type === 'Lost' ? '#FCA5A5' : '#86EFAC'

  const reportTextColor =
    formData.type === 'Lost' ? '#B91C1C' : '#15803D'

  // Get Categories
  useEffect(() => {
    dispatch(readCategoriesThunk())
  }, [dispatch])

  // Handle Input Changes
  const handleChange = (e) => {
    const { name, value } = e.target

    setFormData((previous) => {
      const updated = {
        ...previous,
        [name]: value
      }

      if (name === 'itemName' && value !== 'Other') {
        updated.customItemName = ''
      }

      if (name === 'location' && value !== 'Other') {
        updated.customLocation = ''
      }

      return updated
    })
  }

  // Get Current Location
  const getCurrentLocation = () => {

    if (!navigator.geolocation) {
      setError("Geolocation is not supported by your browser!")
      return
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setCoordinates({
          lat: position.coords.latitude,
          lng: position.coords.longitude
        })

        setError('')
        setMessage("Location detected successfully!")
      },
      () => {
        setError("Unable to get your location. Please allow location access.")
      },
      {
        enableHighAccuracy: true,
        timeout: 10000
      }
    )
  }

  // Handle Image Upload
  const handleImageChange = (e) => {

    const file = e.target.files[0]

    if (!file) return

    if (!file.type.startsWith('image/')) {
      setError("Please select an image file!")
      return
    }

    if (file.size > 1024 * 1024) {
      setError("Image size must be less than 1 MB!")
      return
    }

    const reader = new FileReader()

    reader.onload = () => {
      setImage(reader.result)
      setError('')
    }

    reader.onerror = () => {
      setError("Unable to read image!")
    }

    reader.readAsDataURL(file)
  }

  // Submit Report
  const handleSubmit = async (e) => {

    e.preventDefault()

    setMessage('')
    setError('')

    if (!user || !user.email) {
      setError("Please login before reporting an item!")
      return
    }

    const finalItemName =
      formData.itemName === 'Other'
        ? formData.customItemName.trim()
        : formData.itemName.trim()

    const finalLocation =
      formData.location === 'Other'
        ? formData.customLocation.trim()
        : formData.location.trim()

    if (
      !finalItemName ||
      !formData.description.trim() ||
      !formData.category ||
      !finalLocation ||
      !formData.date
    ) {
      setError("Please fill all required fields!")
      return
    }

    // Prevent future dates
    if (formData.date > getTodayDate()) {
      setError("Date cannot be in the future!")
      return
    }

    if (!confirmation) {
      setError("Please confirm that the information is correct!")
      return
    }

    const newItem = {
      email: user.email,
      itemName: finalItemName,
      description: formData.description.trim(),
      category: formData.category,
      type: formData.type,
      location: finalLocation,
      date: formData.date,
      image: image
    }

    if (coordinates) {
      newItem.lat = coordinates.lat
      newItem.lng = coordinates.lng
    }

    const result = await dispatch(addItemThunk(newItem))

    if (addItemThunk.fulfilled.match(result)) {

      await dispatch(readItemThunk())

      setMessage("New Item Added Successfully!")

      setFormData({
        itemName: '',
        customItemName: '',
        description: '',
        category: '',
        type: 'Lost',
        location: '',
        customLocation: '',
        date: ''
      })

      setImage('')
      setCoordinates(null)
      setConfirmation(false)

    } else {
      setError(result.error.message || "Failed to add item!")
    }
  }

  return (
    <div style={{
      backgroundColor: '#F3F6FA',
      minHeight: '100vh',
      padding: '45px 0'
    }}>

      <Container>

        <div className="text-center mb-4">
          <h2 style={{
            color: '#244B7A',
            fontWeight: 'bold',
            marginBottom: '10px'
          }}>
            Report an Item
          </h2>

          <p style={{
            color: '#68778A',
            fontSize: '15px'
          }}>
            Help reunite lost belongings with their owners.
            Please provide the item details below.
          </p>
        </div>

        <Row className="justify-content-center">
          <Col lg="9" md="11">

            {/* Only this report card changes color */}
            <Card
              className="shadow-sm"
              style={{
                borderRadius: '15px',
                backgroundColor: reportBackground,
                border: `2px solid ${reportBorder}`,
                transition: 'background-color 0.3s ease'
              }}
            >

              <CardBody style={{ padding: '35px' }}>

                <div
                  className="text-center mb-4"
                  style={{
                    backgroundColor: reportBackground,
                    border: `1px solid ${reportBorder}`,
                    borderRadius: '10px',
                    padding: '12px'
                  }}
                >
                  <h5
                    className="mb-0 fw-bold"
                    style={{ color: reportTextColor }}
                  >
                    {formData.type === 'Lost'
                      ? 'LOST ITEM REPORT'
                      : 'FOUND ITEM REPORT'}
                  </h5>
                </div>

                {message && (
                  <Alert color="success">{message}</Alert>
                )}

                {error && (
                  <Alert color="danger">{error}</Alert>
                )}

                <Form onSubmit={handleSubmit}>

                  {/* Section 1 */}
                  <div className="mb-4">

                    <h5 style={{
                      color: '#244B7A',
                      fontWeight: 'bold',
                      marginBottom: '18px'
                    }}>
                      <FaBoxOpen className="me-2" />
                      1. Report Type
                    </h5>

                    <Row>

                      <Col md="6" className="mb-2">
                        <div style={{
                          backgroundColor: formData.type === 'Lost'
                            ? '#FECACA'
                            : '#FFFFFF',
                          border: formData.type === 'Lost'
                            ? '2px solid #DC2626'
                            : '1px solid #D8E1EC',
                          borderRadius: '10px',
                          padding: '15px'
                        }}>
                          <FormGroup check>
                            <Input
                              type="radio"
                              name="type"
                              id="lost"
                              value="Lost"
                              checked={formData.type === 'Lost'}
                              onChange={handleChange}
                            />

                            <Label
                              check
                              for="lost"
                              style={{
                                color: '#991B1B',
                                fontWeight: 'bold'
                              }}
                            >
                              <FaSearch className="me-2" />
                              Lost Item
                            </Label>
                          </FormGroup>
                        </div>
                      </Col>

                      <Col md="6" className="mb-2">
                        <div style={{
                          backgroundColor: formData.type === 'Found'
                            ? '#BBF7D0'
                            : '#FFFFFF',
                          border: formData.type === 'Found'
                            ? '2px solid #16A34A'
                            : '1px solid #D8E1EC',
                          borderRadius: '10px',
                          padding: '15px'
                        }}>
                          <FormGroup check>
                            <Input
                              type="radio"
                              name="type"
                              id="found"
                              value="Found"
                              checked={formData.type === 'Found'}
                              onChange={handleChange}
                            />

                            <Label
                              check
                              for="found"
                              style={{
                                color: '#166534',
                                fontWeight: 'bold'
                              }}
                            >
                              <FaBoxOpen className="me-2" />
                              Found Item
                            </Label>
                          </FormGroup>
                        </div>
                      </Col>

                    </Row>
                  </div>

                  <hr />

                  {/* Section 2 */}
                  <div className="mb-4">

                    <h5 style={{
                      color: '#244B7A',
                      fontWeight: 'bold',
                      marginBottom: '20px'
                    }}>
                      <FaBoxOpen className="me-2" />
                      2. Item Information
                    </h5>

                    <FormGroup className="mb-3">
                      <Label className="fw-semibold">Item Name</Label>

                      <Input
                        type="select"
                        name="itemName"
                        value={formData.itemName}
                        onChange={handleChange}
                        required
                      >
                        <option value="">Select item name</option>

                        {itemOptions.map((item) => (
                          <option key={item} value={item}>
                            {item}
                          </option>
                        ))}
                      </Input>
                    </FormGroup>

                    {formData.itemName === 'Other' && (
                      <FormGroup className="mb-3">
                        <Label className="fw-semibold">Enter Item Name</Label>

                        <Input
                          type="text"
                          name="customItemName"
                          value={formData.customItemName}
                          onChange={handleChange}
                          placeholder="Enter item name..."
                          required
                        />
                      </FormGroup>
                    )}

                    <Row>

                      <Col md="6">
                        <FormGroup className="mb-3">
                          <Label className="fw-semibold">Category</Label>

                          <Input
                            type="select"
                            name="category"
                            value={formData.category}
                            onChange={handleChange}
                            required
                          >
                            <option value="">Select category</option>

                            {categories.map((category) => (
                              category.isActive && (
                                <option
                                  key={category._id}
                                  value={category.categoryName}
                                >
                                  {category.categoryName}
                                </option>
                              )
                            ))}
                          </Input>
                        </FormGroup>
                      </Col>

                      <Col md="6">
                        <FormGroup className="mb-3">
                          <Label className="fw-semibold">
                            <FaCalendarAlt className="me-2" />
                            Date
                          </Label>

                          <Input
                            type="date"
                            name="date"
                            value={formData.date}
                            onChange={handleChange}
                            max={todayDate}
                            required
                          />
                        </FormGroup>
                      </Col>

                    </Row>

                    <FormGroup className="mb-3">
                      <Label className="fw-semibold">Description</Label>

                      <Input
                        type="textarea"
                        name="description"
                        rows="4"
                        value={formData.description}
                        onChange={handleChange}
                        placeholder="Describe the item, including its color, brand or any special details..."
                        required
                      />
                    </FormGroup>

                  </div>

                  <hr />

                  {/* Section 3 */}
                  <div className="mb-4">

                    <h5 style={{
                      color: '#244B7A',
                      fontWeight: 'bold',
                      marginBottom: '20px'
                    }}>
                      <FaMapMarkerAlt className="me-2" />
                      3. Location & Contact Information
                    </h5>

                    <FormGroup className="mb-3">
                      <Label className="fw-semibold">Location</Label>

                      <Input
                        type="select"
                        name="location"
                        value={formData.location}
                        onChange={handleChange}
                        required
                      >
                        <option value="">Select location</option>

                        {locationOptions.map((location) => (
                          <option key={location} value={location}>
                            {location}
                          </option>
                        ))}
                      </Input>
                    </FormGroup>

                    {formData.location === 'Other' && (
                      <FormGroup className="mb-3">
                        <Label className="fw-semibold">Enter Location</Label>

                        <Input
                          type="text"
                          name="customLocation"
                          value={formData.customLocation}
                          onChange={handleChange}
                          placeholder="Enter location..."
                          required
                        />
                      </FormGroup>
                    )}

                    <Button
                      type="button"
                      color="secondary"
                      outline
                      className="mb-3"
                      onClick={getCurrentLocation}
                    >
                      <FaMapMarkerAlt className="me-2" />
                      Use Current Location
                    </Button>

                    {coordinates && (
                      <p className="text-success small">
                        Location coordinates saved successfully.
                      </p>
                    )}

                    <FormGroup className="mb-3">
                      <Label className="fw-semibold">
                        <FaEnvelope className="me-2" />
                        Contact Email
                      </Label>

                      <Input
                        type="email"
                        value={user?.email || ''}
                        disabled
                      />
                    </FormGroup>

                  </div>

                  <hr />

                  {/* Section 4 */}
                  <div className="mb-4">

                    <h5 style={{
                      color: '#244B7A',
                      fontWeight: 'bold',
                      marginBottom: '20px'
                    }}>
                      <FaCloudUploadAlt className="me-2" />
                      4. Upload Photo
                    </h5>

                    <div style={{
                      border: '2px dashed #B8C8DA',
                      borderRadius: '12px',
                      padding: '30px',
                      textAlign: 'center',
                      backgroundColor: '#F8FAFD'
                    }}>

                      <FaCloudUploadAlt
                        size={35}
                        style={{
                          color: '#244B7A',
                          marginBottom: '12px'
                        }}
                      />

                      <h6 style={{
                        color: '#244B7A',
                        fontWeight: 'bold'
                      }}>
                        Upload an image of the item
                      </h6>

                      <p style={{
                        color: '#8996A7',
                        fontSize: '13px'
                      }}>
                        PNG, JPG or JPEG (Maximum 1 MB)
                      </p>

                      <Input
                        type="file"
                        accept="image/png,image/jpeg"
                        onChange={handleImageChange}
                      />

                      {image && (
                        <p className="text-success mt-2 mb-0">
                          Image selected successfully!
                        </p>
                      )}

                    </div>
                  </div>

                  {/* Confirmation */}
                  <FormGroup check className="mb-4">
                    <Input
                      type="checkbox"
                      id="confirmation"
                      checked={confirmation}
                      onChange={(e) => setConfirmation(e.target.checked)}
                    />

                    <Label
                      check
                      for="confirmation"
                      style={{
                        fontSize: '14px',
                        color: '#536274'
                      }}
                    >
                      I confirm that the information provided is correct.
                    </Label>
                  </FormGroup>

                  {/* Buttons */}
                  <div className="d-flex justify-content-end gap-2 flex-wrap">

                    <Link to="/dashboard">
                      <Button
                        type="button"
                        color="light"
                        style={{
                          border: '1px solid #D5DEE8',
                          padding: '10px 25px'
                        }}
                      >
                        Cancel
                      </Button>
                    </Link>

                    <Button
                      type="submit"
                      disabled={isLoading}
                      style={{
                        backgroundColor: '#244B7A',
                        border: 'none',
                        padding: '10px 25px',
                        fontWeight: '600'
                      }}
                    >
                      <FaCheckCircle className="me-2" />
                      {isLoading ? "Submitting..." : "Submit Report"}
                    </Button>

                  </div>

                </Form>

              </CardBody>
            </Card>

          </Col>
        </Row>

      </Container>
    </div>
  )
}

export default ReportItem
