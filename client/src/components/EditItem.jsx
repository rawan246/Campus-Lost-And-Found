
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

import {
  Link,
  useParams,
  useNavigate
} from 'react-router-dom'

import { useDispatch, useSelector } from 'react-redux'

import {
  readOneItemThunk,
  updateItemThunk,
  readItemThunk
} from '../features/itemSlice'

import { readCategoriesThunk } from '../features/categorySlice'

import {
  FaEdit,
  FaArrowLeft
} from 'react-icons/fa'

export default function EditItem() {

  const dispatch = useDispatch()
  const navigate = useNavigate()

  const { itemId } = useParams()

  const user = useSelector((state) => state.user.user)
  const categories = useSelector((state) => state.category.categories)

  const [formData, setFormData] = useState({
    itemName: '',
    description: '',
    category: '',
    type: 'Lost',
    location: '',
    date: ''
  })

  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)

  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  // Read Item and Categories
  useEffect(() => {

    if (!user) {
      navigate('/login')
      return
    }

    dispatch(readCategoriesThunk())

    dispatch(readOneItemThunk(itemId))
      .unwrap()
      .then((item) => {

        // Check Item Owner
        if (
          item.email.toLowerCase() !== user.email.toLowerCase()
        ) {
          setError("You cannot edit this item!")
          return
        }

        setFormData({
          itemName: item.itemName,
          description: item.description,
          category: item.category,
          type: item.type,
          location: item.location,
          date: item.date.substring(0, 10)
        })

      })
      .catch(() => {
        setError("Unable to load item details!")
      })
      .finally(() => {
        setIsLoading(false)
      })

  }, [dispatch, itemId, user, navigate])

  // Handle Input Changes
  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })

  }

  // Update Item
  const handleSubmit = async (e) => {

    e.preventDefault()

    setError('')
    setMessage('')

    if (
      !formData.itemName.trim() ||
      !formData.description.trim() ||
      !formData.category ||
      !formData.location.trim() ||
      !formData.date
    ) {
      setError("Please fill all required fields!")
      return
    }

    setIsSaving(true)

    const updateData = {
      itemName: formData.itemName.trim(),
      description: formData.description.trim(),
      category: formData.category,
      type: formData.type,
      location: formData.location.trim(),
      date: formData.date
    }

    const result = await dispatch(
      updateItemThunk({
        itemId,
        updateData
      })
    )

    if (updateItemThunk.fulfilled.match(result)) {

      setMessage("Item updated successfully!")

      await dispatch(readItemThunk())

      navigate('/dashboard')

    } else {

      setError("Failed to update item!")

    }

    setIsSaving(false)
  }

  if (isLoading) {
    return (
      <Container className="py-5 text-center">
        Loading Item Details...
      </Container>
    )
  }

  if (error && !formData.itemName) {
    return (
      <Container className="py-5">

        <Alert color="danger">
          {error}
        </Alert>

        <Link to="/dashboard">
          Back to Dashboard
        </Link>

      </Container>
    )
  }

  return (

    <div style={{
      backgroundColor: '#F3F6FA',
      minHeight: '100vh',
      padding: '45px 0'
    }}>

      <Container>

        <Link
          to="/dashboard"
          className="text-decoration-none mb-4 d-inline-block"
          style={{ color: '#244B7A' }}
        >
          <FaArrowLeft className="me-2" />
          Back to Dashboard
        </Link>

        <Row className="justify-content-center">

          <Col lg="8" md="10">

            <Card className="border-0 shadow-sm">

              <CardBody className="p-4 p-md-5">

                <div className="text-center mb-4">

                  <FaEdit
                    size={40}
                    color="#244B7A"
                  />

                  <h2
                    className="fw-bold mt-3"
                    style={{ color: '#244B7A' }}
                  >
                    Edit Item
                  </h2>

                  <p className="text-secondary">
                    Update your item information.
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

                <Form onSubmit={handleSubmit}>

                  <FormGroup className="mb-3">

                    <Label className="fw-semibold">
                      Item Name
                    </Label>

                    <Input
                      type="text"
                      name="itemName"
                      value={formData.itemName}
                      onChange={handleChange}
                      required
                    />

                  </FormGroup>

                  <Row>

                    <Col md="6">

                      <FormGroup className="mb-3">

                        <Label className="fw-semibold">
                          Category
                        </Label>

                        <Input
                          type="select"
                          name="category"
                          value={formData.category}
                          onChange={handleChange}
                          required
                        >

                          <option value="">
                            Select Category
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

                          {!categories.some(
                            (category) =>
                              category.categoryName === formData.category
                          ) && (
                            <option value={formData.category}>
                              {formData.category}
                            </option>
                          )}

                        </Input>

                      </FormGroup>

                    </Col>

                    <Col md="6">

                      <FormGroup className="mb-3">

                        <Label className="fw-semibold">
                          Report Type
                        </Label>

                        <Input
                          type="select"
                          name="type"
                          value={formData.type}
                          onChange={handleChange}
                          required
                        >

                          <option value="Lost">Lost</option>
                          <option value="Found">Found</option>

                        </Input>

                      </FormGroup>

                    </Col>

                  </Row>

                  <FormGroup className="mb-3">

                    <Label className="fw-semibold">
                      Description
                    </Label>

                    <Input
                      type="textarea"
                      name="description"
                      rows="4"
                      value={formData.description}
                      onChange={handleChange}
                      required
                    />

                  </FormGroup>

                  <FormGroup className="mb-3">

                    <Label className="fw-semibold">
                      Location
                    </Label>

                    <Input
                      type="text"
                      name="location"
                      value={formData.location}
                      onChange={handleChange}
                      required
                    />

                  </FormGroup>

                  <FormGroup className="mb-4">

                    <Label className="fw-semibold">
                      Date
                    </Label>

                    <Input
                      type="date"
                      name="date"
                      value={formData.date}
                      onChange={handleChange}
                      required
                    />

                  </FormGroup>

                  <div className="d-flex justify-content-end gap-2">

                    <Link to="/dashboard">

                      <Button
                        type="button"
                        color="secondary"
                        outline
                      >
                        Cancel
                      </Button>

                    </Link>

                    <Button
                      type="submit"
                      disabled={isSaving}
                      style={{
                        backgroundColor: '#244B7A',
                        border: 'none'
                      }}
                    >

                      <FaEdit className="me-2" />

                      {isSaving ? "Saving..." : "Save Changes"}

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
