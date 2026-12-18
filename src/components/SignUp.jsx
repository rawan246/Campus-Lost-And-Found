
import {
  Container,
  Card,
  CardBody,
  Form,
  FormGroup,
  Label,
  Input,
  Button
} from 'reactstrap'

import { Link } from 'react-router-dom'

export default function SignUp() {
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

          <Form>

            <FormGroup>
              <Label className="fw-semibold">
                Full Name
              </Label>

              <Input
                type="text"
                placeholder="Enter your full name"
              />
            </FormGroup>

            <FormGroup>
              <Label className="fw-semibold">
                Email Address
              </Label>

              <Input
                type="email"
                placeholder="Enter your email"
              />
            </FormGroup>

            <FormGroup>
              <Label className="fw-semibold">
                Password
              </Label>

              <Input
                type="password"
                placeholder="Enter your password"
              />
            </FormGroup>

            <FormGroup>
              <Label className="fw-semibold">
                Confirm Password
              </Label>

              <Input
                type="password"
                placeholder="Confirm your password"
              />
            </FormGroup>

            <FormGroup className="mb-4">
              <Label className="fw-semibold">
                Account Type
              </Label>

              <Input type="select" defaultValue="">
                <option value="" disabled>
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
              type="button"
              className="w-100 border-0"
              style={{ backgroundColor: '#244B7A' }}
            >
              Create Account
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
