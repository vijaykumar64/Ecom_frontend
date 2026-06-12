import { useState } from 'react';
import { toast } from 'react-toastify';
import { dummyProducts } from '../../services/dummyData';
import { createProduct, updateProduct, deleteProduct } from '../../services/productService';
import styles from './ProductManagement.module.css';

const EMPTY_FORM = { name: '', price: '', originalPrice: '', category: '', stock: '', image: '', description: '' };

const ProductManagement = () => {
  const [products, setProducts]   = useState([...dummyProducts]);
  const [showModal, setShowModal] = useState(false);
  const [editTarget, setEditTarget] = useState(null);
  const [form, setForm]           = useState(EMPTY_FORM);
  const [loading, setLoading]     = useState(false);
  const [search, setSearch]       = useState('');

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.category.toLowerCase().includes(search.toLowerCase())
  );

  const openAdd = () => {
    setEditTarget(null);
    setForm(EMPTY_FORM);
    setShowModal(true);
  };

  const openEdit = (p) => {
    setEditTarget(p);
    setForm({ name: p.name, price: p.price, originalPrice: p.originalPrice, category: p.category, stock: p.stock, image: p.image, description: p.description });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this product?')) return;
    await deleteProduct(id);
    setProducts((prev) => prev.filter((p) => p._id !== id));
    toast.success('Product deleted');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.price || !form.category) { toast.error('Fill in all required fields'); return; }
    setLoading(true);
    try {
      if (editTarget) {
        const updated = await updateProduct(editTarget._id, { ...editTarget, ...form, price: +form.price, originalPrice: +form.originalPrice, stock: +form.stock });
        setProducts((prev) => prev.map((p) => p._id === updated._id ? { ...p, ...updated } : p));
        toast.success('Product updated!');
      } else {
        const created = await createProduct({ ...form, price: +form.price, originalPrice: +form.originalPrice, stock: +form.stock, rating: 0, reviews: 0 });
        setProducts((prev) => [...prev, created]);
        toast.success('Product added!');
      }
      setShowModal(false);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1>Product Management</h1>
        <button className={styles.addBtn} onClick={openAdd}>+ Add Product</button>
      </div>

      <div className={styles.searchBar}>
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr><th>Product</th><th>Category</th><th>Price</th><th>Stock</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {filtered.map((p) => (
              <tr key={p._id}>
                <td>
                  <div className={styles.productCell}>
                    <img src={p.image} alt={p.name} className={styles.thumb} />
                    <span>{p.name}</span>
                  </div>
                </td>
                <td><span className={styles.catTag}>{p.category}</span></td>
                <td>${p.price}</td>
                <td>
                  <span className={`${styles.stockTag} ${p.stock <= 5 ? styles.lowStock : ''}`}>
                    {p.stock}
                  </span>
                </td>
                <td>
                  <div className={styles.actions}>
                    <button className={styles.editBtn}   onClick={() => openEdit(p)}>Edit</button>
                    <button className={styles.deleteBtn} onClick={() => handleDelete(p._id)}>Delete</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {showModal && (
        <div className={styles.overlay} onClick={() => setShowModal(false)}>
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
            <div className={styles.modalHeader}>
              <h2>{editTarget ? 'Edit Product' : 'Add Product'}</h2>
              <button onClick={() => setShowModal(false)}>✕</button>
            </div>
            <form onSubmit={handleSubmit} className={styles.modalForm}>
              {[
                { label: 'Product Name *', name: 'name',          type: 'text' },
                { label: 'Price *',        name: 'price',         type: 'number' },
                { label: 'Original Price', name: 'originalPrice', type: 'number' },
                { label: 'Stock *',        name: 'stock',         type: 'number' },
                { label: 'Image URL',      name: 'image',         type: 'url' },
              ].map(({ label, name, type }) => (
                <div key={name} className={styles.field}>
                  <label>{label}</label>
                  <input
                    type={type}
                    value={form[name]}
                    onChange={(e) => setForm((p) => ({ ...p, [name]: e.target.value }))}
                    placeholder={label}
                  />
                </div>
              ))}
              <div className={styles.field}>
                <label>Category *</label>
                <select value={form.category} onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))}>
                  <option value="">Select category</option>
                  {['Electronics','Fashion','Sports','Home'].map((c) => <option key={c}>{c}</option>)}
                </select>
              </div>
              <div className={styles.field}>
                <label>Description</label>
                <textarea
                  rows={3}
                  value={form.description}
                  onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
                  placeholder="Product description"
                />
              </div>
              <div className={styles.modalActions}>
                <button type="submit" className={styles.saveBtn} disabled={loading}>
                  {loading ? 'Saving...' : editTarget ? 'Update' : 'Add Product'}
                </button>
                <button type="button" className={styles.cancelBtn} onClick={() => setShowModal(false)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductManagement;
