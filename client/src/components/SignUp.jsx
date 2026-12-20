
import { useState } from 'react'

import {
  Container,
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
import { addUserThunk } from '../features/userSlice'

export default function SignUp() {

  const dispatch = useDispatch()
  const isLoading = useSelector((state) => state.user.isLoading)

  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    accountType: ''
  })

  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    setMessage('')
    setError('')

    if (
      !formData.username ||
      !formData.email ||
      !formData.password ||
      !formData.confirmPassword ||
      !formData.accountType
    ) {
      setError("Please fill all fields!")
      return
    }

    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters!")
      return
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match!")
      return
    }

    const newUser = {
      username: formData.username,
      email: formData.email,
      password: formData.password,
      accountType: formData.accountType
    }

    const result = await dispatch(addUserThunk(newUser))

    if (addUserThunk.fulfilled.match(result)) {
      setMessage(result.payload)

      setFormData({
        username: '',
        email: '',
        password: '',
        confirmPassword: '',
        accountType: ''
      })

    } else {
      setError(
        result.error.message || "Registration failed!"
      )
    }
  }

  return (
    <Container className="d-flex justify-content-center py-5">

      <Card
        className="shadow-sm border-0"
        style={{
          width: '100%',
          maxWidth: '480px',
          borderRadius: '12px'
        }}
      >
        <CardBody className="p-4 p-md-5">

          <div className="text-center mb-4">
            <h2 className="fw-bold" style={{ color: '#244B7A' }}>
              Create Account
            </h2>

            <p className="text-secondary">
              Join Campus Lost & Found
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

            <FormGroup>
              <Label className="fw-semibold">
                Full Name
              </Label>

              <Input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleChange}
                placeholder="Enter your full name"
                required
              />
            </FormGroup>

            <FormGroup>
              <Label className="fw-semibold">
                Email Address
              </Label>

              <Input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                required
              />
            </FormGroup>

            <FormGroup>
              <Label className="fw-semibold">
                Password
              </Label>

              <Input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                minLength="6"
                required
              />
            </FormGroup>

            <FormGroup>
              <Label className="fw-semibold">
                Confirm Password
              </Label>

              <Input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Confirm your password"
                required
              />
            </FormGroup>

            <FormGroup className="mb-4">
              <Label className="fw-semibold">
                Account Type
              </Label>

              <Input
                type="select"
                name="accountType"
                value={formData.accountType}
                onChange={handleChange}
                required
              >
                <option value="">
                  Select Account Type
                </option>

                <option value="Student">
                  Student
                </option>

                <option value="Staff">
                  Staff
                </option>
              </Input>
            </FormGroup>

            <Button
              type="submit"
              disabled={isLoading}
              className="w-100 border-0"
              style={{ backgroundColor: '#244B7A' }}
            >
              {isLoading ? "Creating Account..." : "Create Account"}
            </Button>

          </Form>

          <p className="text-center mt-4 mb-0">
            Already have an account?{' '}
            <Link
              to="/login"
              style={{
                color: '#244B7A',
                fontWeight: 'bold',
                textDecoration: 'none'
              }}
            >
              Login
            </Link>
          </p>

        </CardBody>
      </Card>

    </Container>
  )
}
