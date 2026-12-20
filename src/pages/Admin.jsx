
import { useState } from 'react'
import { products as initialProducts } from '../products'

function Admin() {
  const [activeTab, setActiveTab] = useState('Dashboard')
  const [products, setProducts] = useState(initialProducts)

  const [categories, setCategories] = useState([
    'Candles',
    'Reed Diffusers',
    'Room Sprays',
  ])

  const [categoryName, setCategoryName] = useState('')
  const [editCategory, setEditCategory] = useState(null)

  const [showForm, setShowForm] = useState(false)
  const [editId, setEditId] = useState(null)

  const [name, setName] = useState('')
  const [price, setPrice] = useState('')
  const [category, setCategory] = useState('Candles')
  const [image, setImage] = useState('')

  const [deleteTarget, setDeleteTarget] = useState(null)

  // Demo orders (temporary frontend data)
  const [orders, setOrders] = useState([
    {
      id: 'BB-1001',
      customer: 'Ayesha Khan',
      phone: '03001234567',
      address: 'Gulberg, Lahore',
      date: '20 Dec 2026',
      items: [
        { name: 'Cherry Blossom', quantity: 2, price: 1599 },
        { name: 'Vanilla Glow', quantity: 1, price: 1099 },
      ],
      total: 4297,
      status: 'Pending',
    },
    {
      id: 'BB-1002',
      customer: 'Fatima Ali',
      phone: '03111234567',
      address: 'DHA, Islamabad',
      date: '19 Dec 2026',
      items: [
        { name: 'Vanilla Reed Diffuser', quantity: 1, price: 1799 },
      ],
      total: 1799,
      status: 'Processing',
    },
    {
      id: 'BB-1003',
      customer: 'Sara Ahmed',
      phone: '03221234567',
      address: 'Model Town, Lahore',
      date: '18 Dec 2026',
      items: [
        { name: 'Sleepy Lavender', quantity: 2, price: 1099 },
      ],
      total: 2198,
      status: 'Delivered',
    },
  ])

  const [searchOrder, setSearchOrder] = useState('')
  const [selectedOrder, setSelectedOrder] = useState(null)

  const resetForm = () => {
    setName('')
    setPrice('')
    setCategory(categories[0] || '')
    setImage('')
    setEditId(null)
    setShowForm(false)
  }

  const handleImageChange = (e) => {
    const file = e.target.files[0]
    if (file) setImage(URL.createObjectURL(file))
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (editId) {
      setProducts((previous) =>
        previous.map((product) =>
          product.id === editId
            ? {
                ...product,
                name,
                price: Number(price),
                category,
                image: image || product.image,
              }
            : product
        )
      )
    } else {
      setProducts((previous) => [
        ...previous,
        {
          id: Date.now(),
          name,
          price: Number(price),
          category,
          image,
        },
      ])
    }

    resetForm()
  }

  const handleEdit = (product) => {
    setName(product.name)
    setPrice(product.price)
    setCategory(product.category)
    setImage(product.image)
    setEditId(product.id)
    setShowForm(true)
  }

  const handleDelete = (product) => {
    setDeleteTarget({
      type: 'product',
      id: product.id,
      name: product.name,
    })
  }

  const handleCategorySubmit = (e) => {
    e.preventDefault()

    const trimmedName = categoryName.trim()
    if (!trimmedName) return

    if (editCategory !== null) {
      const oldName = categories[editCategory]

      if (
        categories.some(
          (item, index) =>
            item.toLowerCase() === trimmedName.toLowerCase() &&
            index !== editCategory
        )
      ) {
        alert('Category already exists!')
        return
      }

      setCategories((previous) =>
        previous.map((item, index) =>
          index === editCategory ? trimmedName : item
        )
      )

      setProducts((previous) =>
        previous.map((product) =>
          product.category === oldName
            ? { ...product, category: trimmedName }
            : product
        )
      )
    } else {
      if (
        categories.some(
          (item) => item.toLowerCase() === trimmedName.toLowerCase()
        )
      ) {
        alert('Category already exists!')
        return
      }

      setCategories((previous) => [...previous, trimmedName])
    }

    setCategoryName('')
    setEditCategory(null)
  }

  const handleCategoryDelete = (categoryToDelete) => {
    const hasProducts = products.some(
      (product) => product.category === categoryToDelete
    )

    setEditCategory(null)
    setCategoryName('')

    setDeleteTarget({
      type: 'category',
      name: categoryToDelete,
      hasProducts,
    })
  }

  const confirmDelete = () => {
    if (!deleteTarget || deleteTarget.hasProducts) return

    if (deleteTarget.type === 'product') {
      setProducts((previous) =>
        previous.filter((product) => product.id !== deleteTarget.id)
      )
    }

    if (deleteTarget.type === 'category') {
      setCategories((previous) =>
        previous.filter((item) => item !== deleteTarget.name)
      )
    }

    setDeleteTarget(null)
  }

  // Update order status
  const updateOrderStatus = (orderId, newStatus) => {
    setOrders((previous) =>
      previous.map((order) =>
        order.id === orderId
          ? { ...order, status: newStatus }
          : order
      )
    )

    setSelectedOrder((previous) =>
      previous && previous.id === orderId
        ? { ...previous, status: newStatus }
        : previous
    )
  }

  const filteredOrders = orders.filter((order) =>
    `${order.id} ${order.customer} ${order.status}`
      .toLowerCase()
      .includes(searchOrder.toLowerCase())
  )

  return (
    <div className="admin-layout">

      <aside className="admin-sidebar">
        <h2>Bluebells</h2>
        <p>Admin Panel</p>

        <nav>
          {['Dashboard', 'Products', 'Categories', 'Orders'].map((tab) => (
            <button
              key={tab}
              className={activeTab === tab ? 'active-admin-tab' : ''}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </nav>
      </aside>

      <main className="admin-main">

        <header className="admin-header">
          <h1>{activeTab}</h1>
          <span>Welcome, Admin 👋</span>
        </header>

        {activeTab === 'Dashboard' && (
          <section className="admin-dashboard">
            <div className="admin-stats">
              <div className="admin-stat-card">
                <h3>Total Products</h3>
                <h2>{products.length}</h2>
              </div>

              <div className="admin-stat-card">
                <h3>Total Categories</h3>
                <h2>{categories.length}</h2>
              </div>

              <div className="admin-stat-card">
                <h3>Total Orders</h3>
                <h2>{orders.length}</h2>
              </div>
            </div>

            <div className="admin-welcome">
              <h2>Welcome to Bluebells Admin Panel!</h2>
              <p>Manage your products, categories and customer orders.</p>
            </div>
          </section>
        )}

        {activeTab === 'Products' && (
          <section className="admin-products">
            <div className="admin-section-heading">
              <div>
                <h2>Products Management</h2>
                <p>Add, edit and manage your store products.</p>
              </div>

              <button
                className="admin-add-btn"
                onClick={() => {
                  resetForm()
                  setShowForm(true)
                }}
              >
                + Add Product
              </button>
            </div>

            {showForm && (
              <form className="admin-product-form" onSubmit={handleSubmit}>
                <h2>{editId ? 'Edit Product' : 'Add New Product'}</h2>

                <div className="admin-form-group">
                  <label>Product Name</label>
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Product name"
                    required
                  />
                </div>

                <div className="admin-form-group">
                  <label>Price (Rs.)</label>
                  <input
                    type="number"
                    min="0"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    placeholder="Product price"
                    required
                  />
                </div>

                <div className="admin-form-group">
                  <label>Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    required
                  >
                    {categories.map((item) => (
                      <option key={item} value={item}>{item}</option>
                    ))}
                  </select>
                </div>

                <div className="admin-form-group">
                  <label>Product Image</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    required={!editId}
                  />
                </div>

                {image && (
                  <img
                    src={image}
                    alt="Preview"
                    className="admin-image-preview"
                  />
                )}

                <div className="admin-form-actions">
                  <button className="admin-add-btn" type="submit">
                    {editId ? 'Update Product' : 'Save Product'}
                  </button>

                  <button
                    type="button"
                    className="admin-cancel-btn"
                    onClick={resetForm}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}

            <div className="admin-product-table">
              <table>
                <thead>
                  <tr>
                    <th>Image</th>
                    <th>Product Name</th>
                    <th>Category</th>
                    <th>Price</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {products.map((product) => (
                    <tr key={product.id}>
                      <td>
                        <img
                          src={product.image}
                          alt={product.name}
                          className="admin-product-image"
                        />
                      </td>
                      <td>{product.name}</td>
                      <td>{product.category}</td>
                      <td>
                        {product.price > 0
                          ? `Rs. ${product.price.toLocaleString('en-PK')}`
                          : 'Price coming soon'}
                      </td>
                      <td>
                        <button
                          className="admin-edit-btn"
                          onClick={() => handleEdit(product)}
                        >
                          Edit
                        </button>

                        <button
                          className="admin-delete-btn"
                          onClick={() => handleDelete(product)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {activeTab === 'Categories' && (
          <section className="admin-products">
            <div className="admin-section-heading">
              <div>
                <h2>Categories Management</h2>
                <p>Add and manage your product categories.</p>
              </div>
            </div>

            <form
              className="admin-product-form"
              onSubmit={handleCategorySubmit}
            >
              <h2>
                {editCategory !== null ? 'Edit Category' : 'Add New Category'}
              </h2>

              <div className="admin-form-group">
                <label>Category Name</label>
                <input
                  type="text"
                  placeholder="Enter category name"
                  value={categoryName}
                  onChange={(e) => setCategoryName(e.target.value)}
                  required
                />
              </div>

              <div className="admin-form-actions">
                <button type="submit" className="admin-add-btn">
                  {editCategory !== null ? 'Update Category' : 'Add Category'}
                </button>

                {editCategory !== null && (
                  <button
                    type="button"
                    className="admin-cancel-btn"
                    onClick={() => {
                      setEditCategory(null)
                      setCategoryName('')
                    }}
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>

            <div className="admin-product-table">
              <table>
                <thead>
                  <tr>
                    <th>Category Name</th>
                    <th>Products</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {categories.map((item, index) => (
                    <tr key={item}>
                      <td>{item}</td>
                      <td>
                        {products.filter(
                          (product) => product.category === item
                        ).length}
                      </td>
                      <td>
                        <button
                          className="admin-edit-btn"
                          onClick={() => {
                            setCategoryName(item)
                            setEditCategory(index)
                          }}
                        >
                          Edit
                        </button>

                        <button
                          className="admin-delete-btn"
                          onClick={() => handleCategoryDelete(item)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* ORDERS MANAGEMENT */}
        {activeTab === 'Orders' && (
          <section className="admin-products">
            <div className="admin-section-heading">
              <div>
                <h2>Orders Management</h2>
                <p>View customer orders and update their status.</p>
              </div>
            </div>

            <div className="order-summary-cards">
              <div className="order-summary-card">
                <h3>Total Orders</h3>
                <h2>{orders.length}</h2>
              </div>

              <div className="order-summary-card">
                <h3>Pending</h3>
                <h2>{orders.filter(o => o.status === 'Pending').length}</h2>
              </div>

              <div className="order-summary-card">
                <h3>Delivered</h3>
                <h2>{orders.filter(o => o.status === 'Delivered').length}</h2>
              </div>
            </div>

            <div className="orders-search">
              <input
                type="text"
                placeholder="Search by order ID, customer or status..."
                value={searchOrder}
                onChange={(e) => setSearchOrder(e.target.value)}
              />
            </div>

            <div className="admin-product-table">
              <table>
                <thead>
                  <tr>
                    <th>Order ID</th>
                    <th>Customer</th>
                    <th>Date</th>
                    <th>Total</th>
                    <th>Status</th>
                    <th>Details</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredOrders.map((order) => (
                    <tr key={order.id}>
                      <td>{order.id}</td>
                      <td>{order.customer}</td>
                      <td>{order.date}</td>
                      <td>Rs. {order.total.toLocaleString('en-PK')}</td>
                      <td>
                        <select
                          className={`order-status-select status-${order.status.toLowerCase()}`}
                          value={order.status}
                          onChange={(e) =>
                            updateOrderStatus(order.id, e.target.value)
                          }
                        >
                          <option>Pending</option>
                          <option>Processing</option>
                          <option>Shipped</option>
                          <option>Delivered</option>
                          <option>Cancelled</option>
                        </select>
                      </td>
                      <td>
                        <button
                          className="admin-edit-btn"
                          onClick={() => setSelectedOrder(order)}
                        >
                          View
                        </button>
                      </td>
                    </tr>
                  ))}

                  {filteredOrders.length === 0 && (
                    <tr>
                      <td colSpan="6" className="orders-empty">
                        No orders found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>
        )}

      </main>

      {/* DELETE POPUP */}
      {deleteTarget && (
        <div
          className="delete-modal-overlay"
          onClick={() => setDeleteTarget(null)}
        >
          <div
            className="delete-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="delete-modal-icon">!</div>

            <h2>
              {deleteTarget.hasProducts
                ? 'Cannot Delete Category'
                : 'Are You Sure?'}
            </h2>

            {deleteTarget.type === 'category' && (
              <p>
                Category <strong>{deleteTarget.name}</strong>
                {deleteTarget.hasProducts
                  ? ' still contains products. Move or delete those products first.'
                  : ' will be permanently deleted.'}
              </p>
            )}

            {deleteTarget.type === 'product' && (
              <p>
                Are you sure you want to delete
                {' '}<strong>{deleteTarget.name}</strong>?
              </p>
            )}

            <div className="delete-modal-actions">
              {deleteTarget.hasProducts ? (
                <button
                  className="delete-modal-cancel"
                  onClick={() => setDeleteTarget(null)}
                >
                  Okay, Got It
                </button>
              ) : (
                <>
                  <button
                    className="delete-modal-cancel"
                    onClick={() => setDeleteTarget(null)}
                  >
                    Cancel
                  </button>

                  <button
                    className="delete-modal-confirm"
                    onClick={confirmDelete}
                  >
                    Yes, Delete
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ORDER DETAILS POPUP */}
      {selectedOrder && (
        <div
          className="delete-modal-overlay"
          onClick={() => setSelectedOrder(null)}
        >
          <div
            className="order-details-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <h2>Order Details</h2>

            <p><strong>Order ID:</strong> {selectedOrder.id}</p>
            <p><strong>Customer:</strong> {selectedOrder.customer}</p>
            <p><strong>Phone:</strong> {selectedOrder.phone}</p>
            <p><strong>Address:</strong> {selectedOrder.address}</p>
            <p><strong>Date:</strong> {selectedOrder.date}</p>

            <h3>Ordered Items</h3>

            {selectedOrder.items.map((item, index) => (
              <div className="order-detail-item" key={index}>
                <span>{item.name} × {item.quantity}</span>
                <span>
                  Rs. {(item.price * item.quantity).toLocaleString('en-PK')}
                </span>
              </div>
            ))}

            <h3 className="order-detail-total">
              Total: Rs. {selectedOrder.total.toLocaleString('en-PK')}
            </h3>

            <div className="admin-form-group">
              <label>Update Order Status</label>
              <select
                value={selectedOrder.status}
                onChange={(e) =>
                  updateOrderStatus(selectedOrder.id, e.target.value)
                }
              >
                <option>Pending</option>
                <option>Processing</option>
                <option>Shipped</option>
                <option>Delivered</option>
                <option>Cancelled</option>
              </select>
            </div>

            <button
              className="admin-add-btn order-close-btn"
              onClick={() => setSelectedOrder(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}

    </div>
  )
}

export default Admin
