// src/pages/ProductsPage.js
import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { getProducts, searchProducts, getCategories, getByCategory } from '../services/api';

const ProductsPage = () => {
    const [products, setProducts]     = useState([]);
    const [categories, setCategories] = useState([]);
    const [page, setPage]             = useState(0);
    const [totalPages, setTotalPages] = useState(0);
    const [loading, setLoading]       = useState(false);
    const [sortBy, setSortBy]         = useState('id');
    const [selectedCat, setSelectedCat] = useState(null);
    const [searchParams]              = useSearchParams();
    const searchQuery                 = searchParams.get('search') || '';
    const categoryParam               = searchParams.get('category');

    useEffect(() => { getCategories().then(r => setCategories(r.data)); }, []);

    useEffect(() => {
        setSelectedCat(categoryParam ? parseInt(categoryParam, 10) : null);
        setPage(0);
    }, [categoryParam]);

    useEffect(() => {
        fetchProducts();
    }, [page, sortBy, selectedCat, searchQuery]);

    const fetchProducts = async () => {
        setLoading(true);
        try {
            let res;
            if (searchQuery)     res = await searchProducts(searchQuery, page);
            else if (selectedCat) res = await getByCategory(selectedCat, page);
            else                  res = await getProducts(page, 12, sortBy);
            setProducts(res.data.content || res.data);
            setTotalPages(res.data.totalPages || 1);
        } catch (e) { console.error(e); }
        finally { setLoading(false); }
    };

    return (
        <div className="container py-4">
            <div className="row">
                {/* Sidebar */}
                <div className="col-md-3 mb-4">
                    <div className="card border-0 shadow-sm p-3">
                        <h6 className="fw-bold mb-3">Categories</h6>
                        <ul className="list-unstyled mb-0">
                            <li>
                                <button
                                    className={`btn btn-link text-start p-0 mb-1 ${!selectedCat ? 'fw-bold text-brand' : 'text-dark'}`}
                                    onClick={() => { setSelectedCat(null); setPage(0); }}>
                                    All Products
                                </button>
                            </li>
                            {categories.map(cat => (
                                <li key={cat.id}>
                                    <button
                                        className={`btn btn-link text-start p-0 mb-1 ${selectedCat === cat.id ? 'fw-bold text-brand' : 'text-dark'}`}
                                        onClick={() => { setSelectedCat(cat.id); setPage(0); }}>
                                        {cat.name}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Product Grid */}
                <div className="col-md-9">
                    <div className="d-flex justify-content-between align-items-center mb-3">
                        <h5 className="mb-0">
                            {searchQuery ? `Results for "${searchQuery}"` : 'All Products'}
                        </h5>
                        <select className="form-select" style={{ width: 180 }}
                                value={sortBy} onChange={e => { setSortBy(e.target.value); setPage(0); }}>
                            <option value="id">Latest</option>
                            <option value="price">Price: Low to High</option>
                            <option value="rating">Top Rated</option>
                        </select>
                    </div>

                    {loading ? (
                        <div className="text-center py-5">
                            <div className="spinner-border text-brand"></div>
                        </div>
                    ) : products.length === 0 ? (
                        <div className="text-center py-5 text-muted">No products found</div>
                    ) : (
                        <div className="row row-cols-2 row-cols-md-3 g-3">
                            {products.map(p => (
                                <div className="col" key={p.id}>
                                    <ProductCard product={p} />
                                </div>
                            ))}
                        </div>
                    )}

                    {/* Pagination */}
                    {totalPages > 1 && (
                        <div className="d-flex justify-content-center mt-4 gap-2">
                            <button className="btn btn-outline-secondary btn-sm"
                                    disabled={page === 0} onClick={() => setPage(p => p - 1)}>Prev</button>
                            <span className="align-self-center small">Page {page + 1} of {totalPages}</span>
                            <button className="btn btn-outline-secondary btn-sm"
                                    disabled={page >= totalPages - 1} onClick={() => setPage(p => p + 1)}>Next</button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ProductsPage;
