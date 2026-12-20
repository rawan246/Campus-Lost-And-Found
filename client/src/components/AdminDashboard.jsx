
import { useEffect, useState } from 'react'

import {
  Container,
  Row,
  Col,
  Card,
  CardBody,
  Button,
  Badge,
  Alert,
  Table,
  Input,
  FormGroup,
  Label
} from 'reactstrap'

import { Link } from 'react-router-dom'

import { useDispatch, useSelector } from 'react-redux'

import {
  readUsersThunk,
  updateUserRoleThunk,
  deleteUserThunk
} from '../features/userSlice'

import {
  readCategoriesThunk,
  addCategoryThunk,
  updateCategoryThunk,
  deleteCategoryThunk
} from '../features/categorySlice'

import {
  FaUsers,
  FaUserShield,
  FaUserTie,
  FaUserGraduate,
  FaTrash,
  FaTags,
  FaEdit,
  FaPlus,
  FaSave,
  FaTimes
} from 'react-icons/fa'

export default function AdminDashboard() {

  const dispatch = useDispatch()

  const user = useSelector((state) => state.user.user)
  const users = useSelector((state) => state.user.users)

  const categories = useSelector(
    (state) => state.category.categories
  )

  const usersLoading = useSelector(
    (state) => state.user.isLoading
  )

  const categoriesLoading = useSelector(
    (state) => state.category.isLoading
  )

  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [actionLoading, setActionLoading] = useState(null)

  const [categoryName, setCategoryName] = useState('')
  const [description, setDescription] = useState('')

  const [editingCategoryId, setEditingCategoryId] = useState(null)

  // Read Users and Categories
  useEffect(() => {

    if (user?.accountType === 'Admin') {
      dispatch(readUsersThunk())
      dispatch(readCategoriesThunk())
    }

  }, [dispatch, user])

  // Update User Role
  const handleRoleChange = async (userId, accountType) => {

    setError('')
    setMessage('')
    setActionLoading(userId)

    const result = await dispatch(
      updateUserRoleThunk({
        userId,
        accountType
      })
    )

    if (updateUserRoleThunk.fulfilled.match(result)) {

      setMessage('User role updated successfully!')
      await dispatch(readUsersThunk())

    } else {

      setError(
        result.payload || 'Unable to update user role.'
      )

    }

    setActionLoading(null)
  }

  // Delete User
  const handleDeleteUser = async (selectedUser) => {

    const confirmed = window.confirm(
      `Are you sure you want to delete ${selectedUser.username}?`
    )

    if (!confirmed) return

    setError('')
    setMessage('')
    setActionLoading(selectedUser._id)

    const result = await dispatch(
      deleteUserThunk(selectedUser._id)
    )

    if (deleteUserThunk.fulfilled.match(result)) {

      setMessage('User deleted successfully!')
      await dispatch(readUsersThunk())

    } else {

      setError(
        result.payload || 'Unable to delete this user.'
      )

    }

    setActionLoading(null)
  }

  // Add or Update Category
  const handleCategorySubmit = async (e) => {

    e.preventDefault()

    setError('')
    setMessage('')

    const trimmedName = categoryName.trim()
    const trimmedDescription = description.trim()

    if (!trimmedName || !trimmedDescription) {
      setError('Please enter category name and description.')
      return
    }

    setActionLoading('category')

    let result

    if (editingCategoryId) {

      result = await dispatch(
        updateCategoryThunk({
          categoryId: editingCategoryId,
          updateData: {
            categoryName: trimmedName,
            description: trimmedDescription
          }
        })
      )

      if (updateCategoryThunk.fulfilled.match(result)) {
        setMessage('Category updated successfully!')
      }

    } else {

      result = await dispatch(
        addCategoryThunk({
          categoryName: trimmedName,
          description: trimmedDescription
        })
      )

      if (addCategoryThunk.fulfilled.match(result)) {
        setMessage('Category added successfully!')
      }

    }

    const success =
      editingCategoryId
        ? updateCategoryThunk.fulfilled.match(result)
        : addCategoryThunk.fulfilled.match(result)

    if (success) {

      setCategoryName('')
      setDescription('')
      setEditingCategoryId(null)

      await dispatch(readCategoriesThunk())

    } else {

      setError(
        result.payload?.message ||
        result.payload ||
        result.error?.message ||
        'Unable to save category.'
      )

    }

    setActionLoading(null)
  }

  // Edit Category
  const handleEditCategory = (category) => {

    setEditingCategoryId(category._id)
    setCategoryName(category.categoryName)
    setDescription(category.description)

    setError('')
    setMessage('')

    window.scrollTo({
      top: document.body.scrollHeight,
      behavior: 'smooth'
    })
  }

  // Cancel Editing
  const handleCancelEdit = () => {

    setEditingCategoryId(null)
    setCategoryName('')
    setDescription('')
    setError('')
  }

  // Delete Category
  const handleDeleteCategory = async (category) => {

    const confirmed = window.confirm(
      `Are you sure you want to delete ${category.categoryName}?`
    )

    if (!confirmed) return

    setError('')
    setMessage('')
    setActionLoading(category._id)

    const result = await dispatch(
      deleteCategoryThunk(category._id)
    )

    if (deleteCategoryThunk.fulfilled.match(result)) {

      setMessage('Category deleted successfully!')
      await dispatch(readCategoriesThunk())

    } else {

      setError(
        result.payload?.message ||
        result.payload ||
        result.error?.message ||
        'Unable to delete category.'
      )

    }

    setActionLoading(null)
  }

  // Check Admin Account
  if (!user || user.accountType !== 'Admin') {

    return (
      <Container className="py-5">

        <Alert color="danger">
          Access denied. This page is available to Admin only.
        </Alert>

        <Link to="/dashboard">
          Back to Dashboard
        </Link>

      </Container>
    )
  }

  // Statistics
  const studentCount = users.filter(
    (item) => item.accountType === 'Student'
  ).length

  const staffCount = users.filter(
    (item) => item.accountType === 'Staff'
  ).length

  const adminCount = users.filter(
    (item) => item.accountType === 'Admin'
  ).length

  return (

    <div style={{
      backgroundColor: '#F3F6FA',
      minHeight: '100vh',
      padding: '35px 0'
    }}>

      <Container fluid>

        <Row>

          {/* Sidebar */}
          <Col lg="3" md="4" className="mb-4">

            <Card className="border-0 shadow-sm h-100">
              <CardBody className="p-4">

                <h6 className="fw-bold text-muted mb-4">
                  ADMIN WORKSPACE
                </h6>

                <Link
                  to="/admin-dashboard"
                  className="d-flex align-items-center text-decoration-none p-3 rounded mb-2"
                  style={{
                    backgroundColor: '#E7EDF5',
                    color: '#244B7A',
                    fontWeight: 'bold'
                  }}
                >
                  <FaUserShield className="me-3" />
                  Dashboard
                </Link>

                <a
                  href="#user-management"
                  className="d-flex align-items-center text-decoration-none p-3 mb-2"
                  style={{ color: '#526174' }}
                >
                  <FaUsers className="me-3" />
                  Manage Users
                </a>

                <a
                  href="#category-management"
                  className="d-flex align-items-center text-decoration-none p-3 mb-2"
                  style={{ color: '#526174' }}
                >
                  <FaTags className="me-3" />
                  Manage Categories
                </a>

              </CardBody>
            </Card>

          </Col>

          {/* Dashboard Content */}
          <Col lg="9" md="8">

            {/* Admin Dashboard Heading */}
            <div
              className="mb-4 p-4 rounded-3 shadow-sm"
              style={{
                backgroundColor: '#E8F1FC',
                borderLeft: '6px solid #244B7A'
              }}
            >

              <div className="d-flex align-items-center mb-3">

                <div
                  className="d-flex align-items-center justify-content-center rounded-circle me-3"
                  style={{
                    width: '48px',
                    height: '48px',
                    backgroundColor: '#244B7A',
                    color: 'white'
                  }}
                >
                  <FaUserShield size={23} />
                </div>

                <div>
                  <h6
                    className="fw-bold mb-1"
                    style={{
                      color: '#52749D',
                      letterSpacing: '2px',
                      fontSize: '13px'
                    }}
                  >
                    CAMPUS LOST & FOUND
                  </h6>

                  <span
                    className="fw-bold"
                    style={{
                      color: '#244B7A',
                      fontSize: '14px'
                    }}
                  >
                    ADMIN DASHBOARD
                  </span>
                </div>

              </div>

              {user && (
                <h2
                  className="fw-bold mb-2"
                  style={{
                    color: '#174A83',
                    fontSize: '32px'
                  }}
                >
                  Welcome, {user.username}!
                </h2>
              )}

              <p
                className="mb-0"
                style={{
                  color: '#526174',
                  fontSize: '15px',
                  lineHeight: '1.7'
                }}
              >
                Manage users, account permissions and categories.
                Keep the Campus Lost & Found system organized and updated.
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

            {/* User Statistics */}
            <Row className="mb-4">

              <Col md="3" className="mb-3">
                <Card className="border-0 shadow-sm h-100">
                  <CardBody className="p-4">
                    <FaUsers size={25} color="#244B7A" />
                    <p className="text-muted mt-3 mb-2">
                      Total Users
                    </p>
                    <h2 className="fw-bold">
                      {users.length}
                    </h2>
                  </CardBody>
                </Card>
              </Col>

              <Col md="3" className="mb-3">
                <Card className="border-0 shadow-sm h-100">
                  <CardBody className="p-4">
                    <FaUserGraduate size={25} color="#244B7A" />
                    <p className="text-muted mt-3 mb-2">
                      Students
                    </p>
                    <h2 className="fw-bold">
                      {studentCount}
                    </h2>
                  </CardBody>
                </Card>
              </Col>

              <Col md="3" className="mb-3">
                <Card className="border-0 shadow-sm h-100">
                  <CardBody className="p-4">
                    <FaUserTie size={25} color="#198754" />
                    <p className="text-muted mt-3 mb-2">
                      Staff Members
                    </p>
                    <h2 className="fw-bold text-success">
                      {staffCount}
                    </h2>
                  </CardBody>
                </Card>
              </Col>

              <Col md="3" className="mb-3">
                <Card className="border-0 shadow-sm h-100">
                  <CardBody className="p-4">
                    <FaUserShield size={25} color="#B7791F" />
                    <p className="text-muted mt-3 mb-2">
                      Admins
                    </p>
                    <h2 className="fw-bold text-warning">
                      {adminCount}
                    </h2>
                  </CardBody>
                </Card>
              </Col>

            </Row>

            {/* User Management */}
            <div id="user-management">

              <div className="d-flex align-items-center mb-4">

                <FaUsers
                  size={25}
                  color="#244B7A"
                  className="me-2"
                />

                <h4
                  className="fw-bold mb-0"
                  style={{ color: '#244B7A' }}
                >
                  User Management
                </h4>

              </div>

              {usersLoading ? (

                <div className="text-center py-4">
                  Loading Users...
                </div>

              ) : users.length === 0 ? (

                <Card className="border-0 shadow-sm mb-4">
                  <CardBody className="text-center py-4">
                    No Users Found
                  </CardBody>
                </Card>

              ) : (

                <Card className="border-0 shadow-sm mb-5">

                  <CardBody className="p-3">

                    <div className="table-responsive">

                      <Table hover className="align-middle mb-0">

                        <thead>
                          <tr>
                            <th>Username</th>
                            <th>Email</th>
                            <th>Account Type</th>
                            <th>Joined Date</th>
                            <th>Actions</th>
                          </tr>
                        </thead>

                        <tbody>

                          {users.map((item) => {

                            const isCurrentUser =
                              String(item._id) === String(user._id)

                            const isAdmin =
                              item.accountType === 'Admin'

                            const isProtected =
                              isCurrentUser || isAdmin

                            return (

                              <tr key={item._id}>

                                <td className="fw-semibold">
                                  {item.username}

                                  {isCurrentUser && (
                                    <Badge color="info" className="ms-2">
                                      You
                                    </Badge>
                                  )}
                                </td>

                                <td>{item.email}</td>

                                <td>
                                  <Badge
                                    color={
                                      item.accountType === 'Admin'
                                        ? 'warning'
                                        : item.accountType === 'Staff'
                                          ? 'success'
                                          : 'primary'
                                    }
                                  >
                                    {item.accountType}
                                  </Badge>
                                </td>

                                <td>
                                  {item.createdAt
                                    ? new Date(item.createdAt).toLocaleDateString()
                                    : 'N/A'}
                                </td>

                                <td>

                                  {isProtected ? (

                                    <span className="text-secondary small">
                                      Protected Account
                                    </span>

                                  ) : (

                                    <div className="d-flex flex-wrap gap-2">

                                      <Input
                                        type="select"
                                        bsSize="sm"
                                        value={item.accountType}
                                        disabled={actionLoading === item._id}
                                        style={{ width: '125px' }}
                                        onChange={(e) =>
                                          handleRoleChange(
                                            item._id,
                                            e.target.value
                                          )
                                        }
                                      >
                                        <option value="Student">Student</option>
                                        <option value="Staff">Staff</option>
                                      </Input>

                                      <Button
                                        color="danger"
                                        outline
                                        size="sm"
                                        disabled={actionLoading === item._id}
                                        onClick={() => handleDeleteUser(item)}
                                      >
                                        <FaTrash className="me-1" />
                                        Delete
                                      </Button>

                                    </div>

                                  )}

                                </td>

                              </tr>

                            )

                          })}

                        </tbody>

                      </Table>

                    </div>

                  </CardBody>

                </Card>

              )}

            </div>

            {/* Category Management */}
            <div id="category-management">

              <div className="d-flex align-items-center mb-4">

                <FaTags
                  size={25}
                  color="#244B7A"
                  className="me-2"
                />

                <h4
                  className="fw-bold mb-0"
                  style={{ color: '#244B7A' }}
                >
                  Category Management
                </h4>

              </div>

              {/* Add / Edit Category Form */}
              <Card className="border-0 shadow-sm mb-4">

                <CardBody className="p-4">

                  <h5
                    className="fw-bold mb-3"
                    style={{ color: '#244B7A' }}
                  >
                    {editingCategoryId
                      ? 'Edit Category'
                      : 'Add New Category'}
                  </h5>

                  <form onSubmit={handleCategorySubmit}>

                    <Row>

                      <Col md="5">

                        <FormGroup>
                          <Label>Category Name</Label>

                          <Input
                            type="text"
                            placeholder="Enter category name"
                            value={categoryName}
                            onChange={(e) =>
                              setCategoryName(e.target.value)
                            }
                            required
                          />
                        </FormGroup>

                      </Col>

                      <Col md="7">

                        <FormGroup>
                          <Label>Description</Label>

                          <Input
                            type="text"
                            placeholder="Enter category description"
                            value={description}
                            onChange={(e) =>
                              setDescription(e.target.value)
                            }
                            required
                          />
                        </FormGroup>

                      </Col>

                    </Row>

                    <div className="d-flex gap-2">

                      <Button
                        type="submit"
                        style={{
                          backgroundColor: '#244B7A',
                          borderColor: '#244B7A'
                        }}
                        disabled={actionLoading === 'category'}
                      >

                        {editingCategoryId ? (
                          <>
                            <FaSave className="me-2" />
                            Update Category
                          </>
                        ) : (
                          <>
                            <FaPlus className="me-2" />
                            Add Category
                          </>
                        )}

                      </Button>

                      {editingCategoryId && (
                        <Button
                          type="button"
                          color="secondary"
                          outline
                          onClick={handleCancelEdit}
                        >
                          <FaTimes className="me-2" />
                          Cancel
                        </Button>
                      )}

                    </div>

                  </form>

                </CardBody>

              </Card>

              {/* Categories List */}
              {categoriesLoading ? (

                <div className="text-center py-4">
                  Loading Categories...
                </div>

              ) : categories.length === 0 ? (

                <Card className="border-0 shadow-sm">
                  <CardBody className="text-center py-4">
                    No Categories Found
                  </CardBody>
                </Card>

              ) : (

                <Card className="border-0 shadow-sm">

                  <CardBody className="p-3">

                    <div className="table-responsive">

                      <Table hover className="align-middle mb-0">

                        <thead>
                          <tr>
                            <th>Category Name</th>
                            <th>Description</th>
                            <th>Items Count</th>
                            <th>Status</th>
                            <th>Actions</th>
                          </tr>
                        </thead>

                        <tbody>

                          {categories.map((category) => (

                            <tr key={category._id}>

                              <td className="fw-semibold">
                                {category.categoryName}
                              </td>

                              <td>{category.description}</td>

                              <td>{category.itemCount ?? 0}</td>

                              <td>
                                <Badge color={category.isActive ? 'success' : 'secondary'}>
                                  {category.isActive ? 'Active' : 'Inactive'}
                                </Badge>
                              </td>

                              <td>

                                <div className="d-flex gap-2">

                                  <Button
                                    color="primary"
                                    outline
                                    size="sm"
                                    onClick={() => handleEditCategory(category)}
                                  >
                                    <FaEdit className="me-1" />
                                    Edit
                                  </Button>

                                  <Button
                                    color="danger"
                                    outline
                                    size="sm"
                                    disabled={actionLoading === category._id}
                                    onClick={() => handleDeleteCategory(category)}
                                  >
                                    <FaTrash className="me-1" />
                                    Delete
                                  </Button>

                                </div>

                              </td>

                            </tr>

                          ))}

                        </tbody>

                      </Table>

                    </div>

                  </CardBody>

                </Card>

              )}

            </div>

            {/* Navigation Buttons */}
            <div className="mt-4">

              <Link to="/browse" className="text-decoration-none">
                <Button color="secondary" outline>
                  Browse Items
                </Button>
              </Link>

            </div>

          </Col>

        </Row>

      </Container>

    </div>
  )
}
