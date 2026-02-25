
// // AddProduct.jsx
// import React, { useState, useEffect } from 'react'
// import { useNavigate, useParams } from 'react-router-dom'
// import api, { IMG_URL } from '../../../utils/api'
// import { toast } from 'react-toastify'
// import './AddProduct.css'

// export default function AddProduct() {
//   const { id } = useParams()
//   const navigate = useNavigate()

//   const [categories, setCategories] = useState([])
//   const [images, setImages] = useState([])
//   const [previews, setPreviews] = useState([])
//   const [loading, setLoading] = useState(false)

//   const [form, setForm] = useState({
//     name: '', category: '', description: '', brandName: '',
//     actualPrice: '', discount: '0', stock: '',
//     tag: '', attributes: '',
//     height: '', width: '', weight: '',
//     stockStatus: 'inStock',
//     refundPolicy: '7 days',
//     replacementPolicy: '7 days',
//     returnPolicy: '7 days',
//     freeDelivery: false,
//     isCod: false,
//     status: 'active'
//   })

//   useEffect(() => {
//     api.get('/api/category')
//       .then(r => setCategories(r.data.categories || []))
//   }, [])

//   useEffect(() => {
//     if (!id) return

//     api.get(`/api/product/${id}`)
//       .then(r => {
//         const p = r.data.product

//         setForm({
//           name: p.name || '',
//           category: typeof p.category === 'object'
//             ? p.category?._id
//             : p.category || '',
//           description: p.description || '',
//           brandName: p.brandName || '',
//           actualPrice: p.actualPrice || '',
//           discount: p.discount || '0',
//           stock: p.stock || '',
//           tag: p.tag || '',
//           attributes: p.attributes
//             ? JSON.stringify(p.attributes, null, 2)
//             : '',
//           height: p.height || '',
//           width: p.width || '',
//           weight: p.weight || '',
//           stockStatus: p.stockStatus || 'inStock',
//           refundPolicy: p.refundPolicy || '7 days',
//           replacementPolicy: p.replacementPolicy || '7 days',
//           returnPolicy: p.returnPolicy || '7 days',
//           freeDelivery: p.freeDelivery || false,
//           isCod: p.isCod || false,
//           status: p.status || 'active'
//         })

//         if (p.images?.length) {
//           setPreviews(p.images.map(img => `${IMG_URL}/${img}`))
//         }
//       })
//       .catch(() => toast.error('Failed to load product.'))
//   }, [id])

//   const handleChange = (e) => {
//     const { name, value, type, checked } = e.target
//     setForm(p => ({
//       ...p,
//       [name]: type === 'checkbox' ? checked : value
//     }))
//   }

//   const handleImages = (e) => {
//     const files = Array.from(e.target.files)
//     setImages(files)
//     setPreviews(files.map(f => URL.createObjectURL(f)))
//   }

//   const handleSubmit = async (e) => {
//     e.preventDefault()

//     if (!id && images.length === 0) {
//       toast.error('At least one image required.')
//       return
//     }
        
//     setLoading(true)

//     const fd = new FormData()
//     Object.entries(form).forEach(([k, v]) => fd.append(k, v))
//     images.forEach(img => fd.append('images', img))

//     try {
//       if (id) {
//         await api.put(`/api/product/${id}`, fd, {
//           headers: { 'Content-Type': 'multipart/form-data' }
//         })
//         toast.success('Product updated! ✅')
//       } else {
//         await api.post('/api/product', fd, {
//           headers: { 'Content-Type': 'multipart/form-data' }
//         })
//         toast.success('Product added! ✅')
//       }

//       navigate('/admin/products')
//     } catch (err) {
//       toast.error(
//         err.response?.data?.message || 'Operation failed.'
//       )
//     }

//     setLoading(false)
//   }

//   return (
//     <div className="container py-4 animate-fade-in">

//       <h2 className="section-title mb-4">
//         {id ? 'Edit Product' : 'Add New Product'}
//       </h2>

//       <div className="card card-luxury shadow-lg">
//         <div className="card-header bg-gold-light">
//           <strong>
//             {id ? '✏ Edit Product' : '📦 New Product'}
//           </strong>
//         </div>

//         <div className="card-body p-4">
//           <form onSubmit={handleSubmit}>

//             <div className="row g-3">

//               <div className="col-md-6">
//                 <label className="form-label gold-label">
//                   Product Name *
//                 </label>
//                 <input
//                   className="form-control luxury-input"
//                   name="name"
//                   value={form.name}
//                   onChange={handleChange}
//                   required
//                 />
//               </div>

//               <div className="col-md-6">
//                 <label className="form-label gold-label">
//                   Category *
//                 </label>
//                 <select
//                   className="form-select luxury-input"
//                   name="category"
//                   value={form.category}
//                   onChange={handleChange}
//                   required
//                 >
//                   <option value="">Select Category</option>
//                   {categories.map(c => (
//                     <option key={c._id} value={c._id}>
//                       {c.category}
//                     </option>
//                   ))}
//                 </select>
//               </div>

//               <div className="col-12">
//                 <label className="form-label gold-label">
//                   Description *
//                 </label>
//                 <textarea
//                   className="form-control luxury-input"
//                   rows={4}
//                   name="description"
//                   value={form.description}
//                   onChange={handleChange}
//                   required
//                 />
//               </div>

//               {/* rest inputs same structure */}
//               {/* you can duplicate similar pattern for all fields */}

//               <div className="col-12">
//                 <label className="form-label gold-label">
//                   Product Images {!id && '*'}
//                 </label>

//                 <div
//                   className="upload-box"
//                   onClick={() =>
//                     document.getElementById('prod-img-input').click()
//                   }
//                 >
//                   📸 Click to upload images
//                 </div>

//                 <input
//                   id="prod-img-input"
//                   type="file"
//                   accept="image/*"
//                   multiple
//                   onChange={handleImages}
//                   className="d-none"
//                 />

//                 {previews.length > 0 && (
//                   <div className="preview-grid mt-3">
//                     {previews.map((src, i) => (
//                       <img key={i} src={src} alt="" />
//                     ))}
//                   </div>
//                 )}
//               </div>

//             </div>

//             <div className="d-flex gap-3 mt-4">
//               <button
//                 type="submit"
//                 className="btn btn-gold"
//                 disabled={loading}
//               >
//                 {loading
//                   ? 'Saving...'
//                   : id
//                   ? 'Update Product'
//                   : 'Add Product'}
//               </button>

//               <button
//                 type="button"
//                 className="btn btn-outline-gold"
//                 onClick={() =>
//                   navigate('/admin/products')
//                 }
//               >
//                 Cancel
//               </button>
//             </div>

//           </form>
//         </div>
//       </div>
//     </div>
//   )
// }
// AddProduct.jsx
import React, { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import api, { IMG_URL } from '../../../utils/api'
import { toast } from 'react-toastify'
import './AddProduct.css'

export default function AddProduct() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [categories, setCategories] = useState([])
  const [images, setImages] = useState([])
  const [previews, setPreviews] = useState([])
  const [loading, setLoading] = useState(false)

  const [form, setForm] = useState({
    name: '',
    category: '',
    description: '',
    brandName: '',
    actualPrice: '',
    discount: '0',
    stock: '',
    tag: '',
    attributes: '',
    height: '',
    width: '',
    weight: '',
    stockStatus: 'inStock',
    refundPolicy: '7 days',
    replacementPolicy: '7 days',
    returnPolicy: '7 days',
    freeDelivery: false,
    isCod: false,
    status: 'active'
  })

  // Load categories
  useEffect(() => {
    api.get('/api/category')
      .then(r => setCategories(r.data.categories || []))
  }, [])

  // Load product for edit
  useEffect(() => {
    if (!id) return

    api.get(`/api/product/${id}`)
      .then(r => {
        const p = r.data.product

        setForm({
          name: p.name || '',
          category: typeof p.category === 'object'
            ? p.category?._id
            : p.category || '',
          description: p.description || '',
          brandName: p.brandName || '',
          actualPrice: p.actualPrice || '',
          discount: p.discount || '0',
          stock: p.stock || '',
          tag: p.tag || '',
          attributes: p.attributes
            ? JSON.stringify(p.attributes, null, 2)
            : '',
          height: p.height || '',
          width: p.width || '',
          weight: p.weight || '',
          stockStatus: p.stockStatus || 'inStock',
          refundPolicy: p.refundPolicy || '7 days',
          replacementPolicy: p.replacementPolicy || '7 days',
          returnPolicy: p.returnPolicy || '7 days',
          freeDelivery: p.freeDelivery || false,
          isCod: p.isCod || false,
          status: p.status || 'active'
        })

        if (p.images?.length) {
          setPreviews(p.images.map(img => `${IMG_URL}/${img}`))
        }
      })
      .catch(() => toast.error('Failed to load product.'))
  }, [id])

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setForm(p => ({
      ...p,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  const handleImages = (e) => {
    const files = Array.from(e.target.files)
    setImages(files)
    setPreviews(files.map(f => URL.createObjectURL(f)))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!id && images.length === 0) {
      toast.error('At least one image required.')
      return
    }

    // Basic frontend validation
    if (!form.brandName || !form.actualPrice || !form.stock) {
      toast.error('Please fill all required fields.')
      return
    }

    setLoading(true)

    const fd = new FormData()
    Object.entries(form).forEach(([k, v]) => fd.append(k, v))
    images.forEach(img => fd.append('images', img))

    try {
      if (id) {
        await api.put(`/api/product/${id}`, fd, {
          headers: { 'Content-Type': 'multipart/form-data' }
        })
        toast.success('Product updated! ✅')
      } else {
        await api.post('/api/product', fd, {
          headers: { 'Content-Type': 'multipart/form-data' }
        })
        toast.success('Product added! ✅')
      }

      navigate('/admin/products')
    } catch (err) {
      toast.error(
        err.response?.data?.message || 'Operation failed.'
      )
    }

    setLoading(false)
  }

  return (
    <div className="container py-4 animate-fade-in">

      <h2 className="section-title mb-4">
        {id ? 'Edit Product' : 'Add New Product'}
      </h2>

      <div className="card card-luxury shadow-lg">
        <div className="card-header bg-gold-light">
          <strong>
            {id ? '✏ Edit Product' : '📦 New Product'}
          </strong>
        </div>

        <div className="card-body p-4">
          <form onSubmit={handleSubmit}>

            <div className="row g-3">

              {/* Product Name */}
              <div className="col-md-6">
                <label className="form-label gold-label">
                  Product Name *
                </label>
                <input
                  className="form-control luxury-input"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Category */}
              <div className="col-md-6">
                <label className="form-label gold-label">
                  Category *
                </label>
                <select
                  className="form-select luxury-input"
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Category</option>
                  {categories.map(c => (
                    <option key={c._id} value={c._id}>
                      {c.category}
                    </option>
                  ))}
                </select>
              </div>

              {/* Description */}
              <div className="col-12">
                <label className="form-label gold-label">
                  Description *
                </label>
                <textarea
                  className="form-control luxury-input"
                  rows={4}
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Brand Name */}
              <div className="col-md-4">
                <label className="form-label gold-label">
                  Brand Name *
                </label>
                <input
                  className="form-control luxury-input"
                  name="brandName"
                  value={form.brandName}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Actual Price */}
              <div className="col-md-4">
                <label className="form-label gold-label">
                  Actual Price *
                </label>
                <input
                  type="number"
                  className="form-control luxury-input"
                  name="actualPrice"
                  value={form.actualPrice}
                  onChange={handleChange}
                  required
                  min="0"
                />
              </div>

              {/* Stock */}
              <div className="col-md-4">
                <label className="form-label gold-label">
                  Stock *
                </label>
                <input
                  type="number"
                  className="form-control luxury-input"
                  name="stock"
                  value={form.stock}
                  onChange={handleChange}
                  required
                  min="0"
                />
              </div>

              {/* Discount */}
              <div className="col-md-4">
                <label className="form-label gold-label">
                  Discount %
                </label>
                <input
                  type="number"
                  className="form-control luxury-input"
                  name="discount"
                  value={form.discount}
                  onChange={handleChange}
                  min="0"
                  max="100"
                />
              </div>

              {/* Images */}
              <div className="col-12">
                <label className="form-label gold-label">
                  Product Images {!id && '*'}
                </label>

                <div
                  className="upload-box"
                  onClick={() =>
                    document.getElementById('prod-img-input').click()
                  }
                >
                  📸 Click to upload images
                </div>

                <input
                  id="prod-img-input"
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleImages}
                  className="d-none"
                />

                {previews.length > 0 && (
                  <div className="preview-grid mt-3">
                    {previews.map((src, i) => (
                      <img key={i} src={src} alt="" />
                    ))}
                  </div>
                )}
              </div>

            </div>

            <div className="d-flex gap-3 mt-4">
              <button
                type="submit"
                className="btn btn-gold"
                disabled={loading}
              >
                {loading
                  ? 'Saving...'
                  : id
                  ? 'Update Product'
                  : 'Add Product'}
              </button>

              <button
                type="button"
                className="btn btn-outline-gold"
                onClick={() =>
                  navigate('/admin/products')
                }
              >
                Cancel
              </button>
            </div>

          </form>
        </div>
      </div>
    </div>
  )
}