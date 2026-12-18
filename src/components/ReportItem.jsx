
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
  FaBoxOpen,
  FaSearch,
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaEnvelope,
  FaCloudUploadAlt,
  FaArrowLeft,
  FaCheckCircle
} from 'react-icons/fa'

function ReportItem() {
  return (
    <div style={{
      backgroundColor: '#F3F6FA',
      minHeight: '100vh',
      padding: '45px 0'
    }}>

      <Container>

        {/* Page Heading */}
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

        {/* Main Form Card */}
        <Row className="justify-content-center">
          <Col lg="9" md="11">

            <Card className="border-0 shadow-sm"
              style={{ borderRadius: '15px' }}>

              <CardBody style={{ padding: '35px' }}>

                <Form onSubmit={(e) => e.preventDefault()}>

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
                          border: '1px solid #D8E1EC',
                          borderRadius: '10px',
                          padding: '15px'
                        }}>
                          <FormGroup check>
                            <Input
                              type="radio"
                              name="reportType"
                              id="lost"
                              defaultChecked
                            />
                            <Label check for="lost"
                              style={{ fontWeight: '500' }}>
                              <FaSearch className="me-2"
                                style={{ color: '#244B7A' }} />
                              Lost Item
                            </Label>
                          </FormGroup>
                        </div>
                      </Col>

                      <Col md="6" className="mb-2">
                        <div style={{
                          border: '1px solid #D8E1EC',
                          borderRadius: '10px',
                          padding: '15px'
                        }}>
                          <FormGroup check>
                            <Input
                              type="radio"
                              name="reportType"
                              id="found"
                            />
                            <Label check for="found"
                              style={{ fontWeight: '500' }}>
                              <FaBoxOpen className="me-2"
                                style={{ color: '#244B7A' }} />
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
                      <Label className="fw-semibold">
                        Item Name
                      </Label>
                      <Input
                        type="text"
                        placeholder="Enter item name"
                      />
                    </FormGroup>

                    <Row>
                      <Col md="6">
                        <FormGroup className="mb-3">
                          <Label className="fw-semibold">
                            Category
                          </Label>
                          <Input type="select">
                            <option value="">Select category</option>
                            <option>Electronics</option>
                            <option>Personal Items</option>
                            <option>Accessories</option>
                            <option>Documents</option>
                            <option>Clothing</option>
                            <option>Other</option>
                          </Input>
                        </FormGroup>
                      </Col>

                      <Col md="6">
                        <FormGroup className="mb-3">
                          <Label className="fw-semibold">
                            <FaCalendarAlt className="me-2"
                              style={{ color: '#244B7A' }} />
                            Date
                          </Label>
                          <Input type="date" />
                        </FormGroup>
                      </Col>
                    </Row>

                    <FormGroup className="mb-3">
                      <Label className="fw-semibold">
                        Description
                      </Label>
                      <Input
                        type="textarea"
                        rows="4"
                        placeholder="Describe the item, including its color, brand or any special details..."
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
                      <Label className="fw-semibold">
                        Location
                      </Label>
                      <Input
                        type="text"
                        placeholder="Where was the item lost or found?"
                      />
                    </FormGroup>

                    <FormGroup className="mb-3">
                      <Label className="fw-semibold">
                        <FaEnvelope className="me-2"
                          style={{ color: '#244B7A' }} />
                        Contact Email
                      </Label>
                      <Input
                        type="email"
                        placeholder="name@utas.edu.om"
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
                        fontSize: '13px',
                        marginBottom: '15px'
                      }}>
                        PNG, JPG or JPEG
                      </p>

                      <Input
                        type="file"
                        accept="image/png,image/jpeg"
                      />

                    </div>

                  </div>

                  {/* Confirmation */}
                  <FormGroup check className="mb-4">
                    <Input type="checkbox" id="confirmation" />
                    <Label check for="confirmation"
                      style={{
                        fontSize: '14px',
                        color: '#536274'
                      }}>
                      I confirm that the information provided is correct.
                    </Label>
                  </FormGroup>

                  {/* Buttons */}
                  <div className="d-flex justify-content-end gap-2 flex-wrap">

                    <Link to="/dashboard">
                      <Button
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
                      style={{
                        backgroundColor: '#244B7A',
                        border: 'none',
                        padding: '10px 25px',
                        fontWeight: '600'
                      }}
                    >
                      <FaCheckCircle className="me-2" />
                      Submit Report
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
