
import {
  Container,
  Row,
  Col,
  Card,
  CardBody
} from 'reactstrap'

import {
  FaUsers,
  FaCode,
  FaLaptopCode
} from 'react-icons/fa'

export default function AboutDevelopers() {

  const developers = [
    {
      name: 'RAWAN ALHOSNI',
      role: 'Frontend Developer',
      icon: FaCode
    },
    {
      name: 'SUNDUS AL ZADJALI',
      role: 'Backend Developer',
      icon: FaLaptopCode
    }
  ]

  return (
    <div style={{
      backgroundColor: '#F3F6FA',
      minHeight: '100vh',
      padding: '55px 0'
    }}>

      <Container>

        {/* Page Heading */}
        <div className="text-center mb-5">

          <FaUsers
            size={50}
            color="#244B7A"
            className="mb-3"
          />

          <h2
            className="fw-bold"
            style={{ color: '#244B7A' }}
          >
            About the Developers
          </h2>

          <p className="text-secondary">
            Meet the team behind Campus Lost & Found.
          </p>

        </div>

        {/* Project Information */}
        <Card className="border-0 shadow-sm mb-5">

          <CardBody className="p-4 p-md-5 text-center">

            <h3
              className="fw-bold mb-3"
              style={{ color: '#244B7A' }}
            >
              Campus Lost & Found
            </h3>

            <p className="text-secondary mb-0">
              Campus Lost & Found is a web application designed
              to help university students and staff report,
              search for, and recover lost belongings around campus.
              The system provides item reports, claim requests,
              and location-based services.
            </p>

          </CardBody>

        </Card>

        {/* Developers */}
        <h4
          className="fw-bold text-center mb-4"
          style={{ color: '#244B7A' }}
        >
          Our Team
        </h4>

        <Row className="justify-content-center">

          {developers.map((developer, index) => {

            const DeveloperIcon = developer.icon

            return (

              <Col
                md="5"
                lg="4"
                className="mb-4"
                key={index}
              >

                <Card
                  className="border-0 shadow-sm h-100"
                  style={{ borderRadius: '15px' }}
                >

                  <CardBody className="text-center p-5">

                    <div
                      className="d-flex justify-content-center align-items-center mx-auto mb-4"
                      style={{
                        width: '90px',
                        height: '90px',
                        borderRadius: '50%',
                        backgroundColor: '#E7EDF5'
                      }}
                    >

                      <DeveloperIcon
                        size={38}
                        color="#244B7A"
                      />

                    </div>

                    <h5
                      className="fw-bold mb-2"
                      style={{ color: '#244B7A' }}
                    >
                      {developer.name}
                    </h5>

                    <p className="text-secondary mb-0">
                      {developer.role}
                    </p>

                  </CardBody>

                </Card>

              </Col>

            )

          })}

        </Row>

        {/* Technologies */}
        <Card className="border-0 shadow-sm mt-3">

          <CardBody className="p-4 text-center">

            <h4
              className="fw-bold mb-3"
              style={{ color: '#244B7A' }}
            >
              Technologies Used
            </h4>

            <p className="text-secondary mb-0">
              MongoDB, Express.js, React.js, Node.js,
              Redux Toolkit, Axios and Bootstrap.
            </p>

          </CardBody>

        </Card>

      </Container>

    </div>
  )
}
