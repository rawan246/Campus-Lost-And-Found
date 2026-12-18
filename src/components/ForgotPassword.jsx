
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

import {
  FaLock,
  FaEnvelope,
  FaArrowLeft,
  FaKey
} from 'react-icons/fa'

function ForgotPassword() {
  return (
    <div style={{
      backgroundColor: '#F3F6FA',
      minHeight: '100vh',
      padding: '60px 0',
      display: 'flex',
      alignItems: 'center'
    }}>

      <Container>
        <Row className="justify-content-center">

          <Col md="7" lg="5">

            <Card className="border-0 shadow-sm"
              style={{ borderRadius: '15px' }}>

              <CardBody style={{ padding: '40px' }}>

                {/* Icon */}
                <div className="text-center mb-4">
                  <div style={{
                    backgroundColor: '#E8F0FA',
                    width: '75px',
                    height: '75px',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: 'auto'
                  }}>
                    <FaLock
                      size={30}
                      style={{ color: '#244B7A' }}
                    />
                  </div>
                </div>

                {/* Heading */}
                <div className="text-center mb-4">
                  <h3 style={{
                    color: '#244B7A',
                    fontWeight: 'bold'
                  }}>
                    Forgot Password?
                  </h3>

                  <p style={{
                    color: '#7A8797',
                    fontSize: '14px',
                    lineHeight: '1.7'
                  }}>
                    Don't worry! Enter your university email
                    address and we'll help you reset your password.
                  </p>
                </div>

                {/* Form */}
                <Form onSubmit={(e) => e.preventDefault()}>

                  <FormGroup className="mb-4">
                    <Label className="fw-semibold">
                      University Email
                    </Label>

                    <div className="d-flex align-items-center"
                      style={{
                        border: '1px solid #DEE5ED',
                        borderRadius: '7px',
                        paddingLeft: '12px'
                      }}>

                      <FaEnvelope style={{
                        color: '#8795A7'
                      }} />

                      <Input
                        type="email"
                        placeholder="name@utas.edu.om"
                        className="border-0 shadow-none"
                      />

                    </div>
                  </FormGroup>

                  <Button
                    type="submit"
                    block
                    style={{
                      backgroundColor: '#244B7A',
                      border: 'none',
                      padding: '12px',
                      fontWeight: '600',
                      borderRadius: '7px'
                    }}
                  >
                    <FaKey className="me-2" />
                    Send Reset Link
                  </Button>

                </Form>

                {/* Back to Login */}
                <div className="text-center mt-4">
                  <Link
                    to="/login"
                    style={{
                      color: '#244B7A',
                      textDecoration: 'none',
                      fontWeight: '600',
                      fontSize: '14px'
                    }}
                  >
                    <FaArrowLeft className="me-2" />
                    Back to Login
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

export default ForgotPassword
