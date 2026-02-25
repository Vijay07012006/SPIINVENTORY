


// Products.jsx
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api, { IMG_URL } from '../../../utils/api'
import { toast } from 'react-toastify'
import './Products.css'

export function Products() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')

  const fetch = async (q = '') => {
    setLoading(true)
    try {
      const r = await api.get(
        `/api/product?limit=50${q ? '&search=' + q : ''}`
      )
      setProducts(r.data.products || [])
    } catch {}
    setLoading(false)
  }
  
  useEffect(() => { fetch() }, [])

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Delete product "${name}"?`)) return
    try {
      await api.delete(`/api/product/${id}`)
      toast.success('Product deleted!')
      fetch(search)
    } catch {
      toast.error('Delete failed.')
    }
  }

  return (
    <div className="container py-4 animate-fade-in">

      {/* Header */}
      <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4">
        <div>
          <h2 className="section-title mb-1">Products</h2>
          <p className="text-muted small mb-0">
            {products.length} products
          </p>
        </div>

        <div className="d-flex gap-2 flex-wrap">
          <input
            className="form-control product-search"
            placeholder="Search products..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && fetch(search)}
          />
          <Link to="/admin/add-product" className="btn btn-gold">
            + Add Product
          </Link>
        </div>
      </div>

      <div className="card card-luxury shadow-lg">

        {loading ? (
          <div className="spinner my-5" />
        ) : products.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📦</div>
            <h3>No Products</h3>
            <Link to="/admin/add-product" className="btn btn-gold mt-3">
              Add First Product
            </Link>
          </div>
        ) : (
          <div className="table-responsive">
            <table className="table align-middle product-table mb-0">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Image</th>
                  <th>Name</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Stock</th>
                  <th>Status</th>
                  <th className="text-end">Actions</th>
                </tr>
              </thead>

              <tbody>
                {products.map((p, i) => {
                  const fp =
                    p.finalPrice ||
                    Math.round(
                      p.actualPrice -
                      p.actualPrice * (p.discount || 0) / 100
                    )

                  return (
                    <tr key={p._id}>
                      <td className="text-muted">{i + 1}</td>

                      <td>
                        {p.images?.[0] ? (
                          <img
                            src={`${IMG_URL}/${p.images[0]}`}
                            alt={p.name}
                            className="product-thumb"
                          />
                        ) : (
                          <div className="product-thumb-placeholder">
                            📦
                          </div>
                        )}
                      </td>

                      <td className="fw-semibold product-name">
                        {p.name}
                      </td>

                      <td className="text-muted">
                        {p.category?.category || '-'}
                      </td>

                      <td className="text-gold fw-bold">
                        ₹{fp.toLocaleString('en-IN')}
                        {p.discount > 0 && (
                          <span className="discount-badge">
                            -{p.discount}%
                          </span>
                        )}
                      </td>

                      <td className={p.stock < 5 ? 'text-danger fw-semibold' : ''}>
                        {p.stock}
                      </td>

                      <td>
                        <span
                          className={`badge ${
                            p.stockStatus === 'inStock'
                              ? 'badge-new'
                              : 'badge-hot'
                          }`}
                        >
                          {p.stockStatus}
                        </span>
                      </td>

                      <td className="text-end">
                        <div className="d-flex justify-content-end gap-2">
                          <Link
                            to={`/admin/edit-product/${p._id}`}
                            className="btn btn-outline-gold btn-sm"
                          >
                            ✏ Edit
                          </Link>
                          <button
                            onClick={() =>
                              handleDelete(p._id, p.name)
                            }
                            className="btn btn-luxury btn-sm"
                          >
                            🗑 Del
                          </button>
                        </div>
                      </td>

                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}

      </div>
    </div>
  )
}

export default Products