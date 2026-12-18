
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
  Button
} from 'reactstrap'

import { Link } from 'react-router-dom'

export default function Login() {
  return (
    <div
      style={{
        backgroundColor: '#F3F6FA',
        minHeight: '100vh',
        padding: '55px 0'
      }}
    >
      <Container>
        <Row className="justify-content-center align-items-stretch">

          {/* Left Welcome Section */}
          <Col md="6" lg="5" className="mb-3 mb-md-0">

            <div
              className="h-100 d-flex flex-column justify-content-center text-white p-5"
              style={{
                backgroundColor: '#244B7A',
                borderRadius: '15px',
                minHeight: '550px'
              }}
            >

              <h1
                className="fw-bold mb-4"
                style={{ fontSize: '42px' }}
              >
                Welcome Back!
              </h1>

              <h4 className="fw-semibold mb-3">
                Login To Your Account
              </h4>

              <p
                style={{
                  fontSize: '15px',
                  lineHeight: '1.8',
                  color: '#E0EAF5'
                }}
              >
                Enter your university details to continue.
              </p>

              <p
                style={{
                  fontSize: '14px',
                  lineHeight: '1.8',
                  color: '#E0EAF5'
                }}
              >
                Sign in to reconnect lost belongings with the people who own them.
              </p>
            </div>
          </Col>

          {/* Right Login Box */}
          <Col md="6" lg="5">

            <Card
              className="border-0 shadow-sm h-100"
              style={{ borderRadius: '15px' }}
            >
              <CardBody className="p-4 p-lg-5">

                <div className="text-center mb-4">
                  <h3
                    className="fw-bold"
                    style={{ color: '#244B7A' }}
                  >
                    Login
                  </h3>

                  <p className="text-muted">
                    Sign in to your account
                  </p>
                </div>

                {/* Login Form */}
                <Form onSubmit={(e) => e.preventDefault()}>

                  <FormGroup className="mb-3">
                    <Label className="fw-semibold">
                      Email
                    </Label>

                    <Input
                      type="email"
                      placeholder="name@utas.edu.om"
                    />
                  </FormGroup>

                  <FormGroup className="mb-3">
                    <Label className="fw-semibold">
                      Password
                    </Label>

                    <Input
                      type="password"
                      placeholder="Enter your password"
                    />
                  </FormGroup>

                  {/* Remember Me */}
                  <div className="d-flex justify-content-between align-items-center mb-4">

                    <FormGroup check>
                      <Input type="checkbox" id="rememberMe" />
                      <Label check for="rememberMe">
                        Remember me
                      </Label>
                    </FormGroup>

                    <Link
                      to="/forgot-password"
                      className="text-decoration-none"
                      style={{
                        color: '#244B7A',
                        fontSize: '14px'
                      }}
                    >
                      Forgot password?
                    </Link>

                  </div>

                  {/* Login Button */}
                  <Button
                    type="submit"
                    className="w-100 border-0 fw-semibold"
                    style={{
                      backgroundColor: '#244B7A',
                      padding: '11px'
                    }}
                  >
                    Log in
                  </Button>

                </Form>

                {/* OR */}
                <div className="d-flex align-items-center my-4">

                  <hr className="flex-grow-1" />

                  <span className="mx-3 text-muted">
                    OR
                  </span>

                  <hr className="flex-grow-1" />

                </div>

                {/* Create Account */}
                <div className="text-center">

                  <p className="text-muted mb-2">
                    Don't have an account?
                  </p>

                  <Link
                    to="/signup"
                    className="fw-bold text-decoration-none"
                    style={{ color: '#244B7A' }}
                  >
                    Create an account
                  </Link>

                </div>

              </CardBody>
            </Card>

          </Col>

        </Row>
      </Container>
    </div>
  )
}
