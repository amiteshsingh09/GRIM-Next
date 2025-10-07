import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { cartService } from '../../utils/CartService'; // Import cartService
import '../../styles/dashboard/Dashboard.css';

const Dashboard = () => {
  const [currentDateTime, setCurrentDateTime] = useState(new Date());
  const [selectedItems, setSelectedItems] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;
  const navigate = useNavigate();

  // Sample data for most consumed products with images
  const productsData = [
    { 
      id: 1, 
      materialId: '12345678', 
      productName: 'Steel Rods (10mm)', 
      quantityConsumed: 50,
      price: 2500.00,
      baseUnit: 'KG',
      imageUrl: 'https://images.unsplash.com/photo-1587293852726-70cdb56c2866?w=100&h=100&fit=crop&crop=center'
    },
    { 
      id: 2, 
      materialId: '23456789', 
      productName: 'Concrete Mix', 
      quantityConsumed: 120,
      price: 450.00,
      baseUnit: 'BAG',
      imageUrl: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=100&h=100&fit=crop&crop=center'
    },
    { 
      id: 3, 
      materialId: '34567890', 
      productName: 'Welding Electrodes', 
      quantityConsumed: 45,
      price: 850.00,
      baseUnit: 'KG',
      imageUrl: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=100&h=100&fit=crop&crop=center'
    },
    { 
      id: 4, 
      materialId: '45678901', 
      productName: 'Safety Helmets', 
      quantityConsumed: 85,
      price: 1250.00,
      baseUnit: 'EA',
      imageUrl: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=100&h=100&fit=crop&crop=center'
    },
    { 
      id: 5, 
      materialId: '56789012', 
      productName: 'Hydraulic Oil', 
      quantityConsumed: 32,
      price: 3200.00,
      baseUnit: 'LTR',
      imageUrl: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=100&h=100&fit=crop&crop=center'
    },
    { 
      id: 6, 
      materialId: '67890123', 
      productName: 'Copper Wire (12AWG)', 
      quantityConsumed: 18,
      price: 480.00,
      baseUnit: 'MTR',
      imageUrl: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=100&h=100&fit=crop&crop=center'
    },
    { 
      id: 7, 
      materialId: '78901234', 
      productName: 'PVC Pipes (4 inch)', 
      quantityConsumed: 68,
      price: 750.00,
      baseUnit: 'MTR',
      imageUrl: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=100&h=100&fit=crop&crop=center'
    },
    { 
      id: 8, 
      materialId: '89012345', 
      productName: 'Aluminum Sheets', 
      quantityConsumed: 7,
      price: 2800.00,
      baseUnit: 'SQM',
      imageUrl: 'https://images.unsplash.com/photo-1601412436009-d964bd02edbc?w=100&h=100&fit=crop&crop=center'
    },
    { 
      id: 9, 
      materialId: '90123456', 
      productName: 'Ceramic Tiles', 
      quantityConsumed: 9,
      price: 950.00,
      baseUnit: 'SQM',
      imageUrl: 'https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?w=100&h=100&fit=crop&crop=center'
    },
    { 
      id: 10, 
      materialId: '01234567', 
      productName: 'Glass Panels', 
      quantityConsumed: 42,
      price: 1850.00,
      baseUnit: 'SQM',
      imageUrl: 'https://images.unsplash.com/photo-1577563908411-5077b6dc7624?w=100&h=100&fit=crop&crop=center'
    },
    { 
      id: 11, 
      materialId: '11223344', 
      productName: 'Paint Buckets', 
      quantityConsumed: 2,
      price: 890.00,
      baseUnit: 'LTR',
      imageUrl: 'https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=100&h=100&fit=crop&crop=center'
    },
    { 
      id: 12, 
      materialId: '22334455', 
      productName: 'Screws & Bolts', 
      quantityConsumed: 32,
      price: 120.00,
      baseUnit: 'SET',
      imageUrl: 'https://images.unsplash.com/photo-1609205807107-e6ec2648fea5?w=100&h=100&fit=crop&crop=center'
    },
  ];

  // Pagination calculations
  const totalPages = Math.ceil(productsData.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentData = productsData.slice(startIndex, endIndex);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentDateTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleNewIndent = () => {
    navigate('/new-indent');
  };

  const handleReorder = (productId, productName) => {
    // Find the product to reorder
    const productToReorder = productsData.find(product => product.id === productId);
    
    if (productToReorder) {
      try {
        // Convert dashboard product to cart format
        const cartItem = {
          id: Date.now() + Math.random(),
          slNo: Date.now(),
          product: productToReorder.productName,
          materialCode: productToReorder.materialId,
          quantity: 1,
          unitPrice: productToReorder.price,
          price: productToReorder.price,
          baseUnit: productToReorder.baseUnit,
          deliveryDate: '',
          deliveryPriority: '',
          deliveryDays: '',
          trackingPlant: '',
          whereInPlant: '',
          reason: '',
          whereUsed: '',
          quantityCheckBy: '',
          isOutOfStock: false,
          stock: 10,
          dateAdded: new Date().toISOString()
        };

        // Add to cart using cartService
        cartService.addToCart(cartItem, 1, false);
        
        // Show success message
        alert(`${productName} has been added to your cart for reordering!`);
        
        // Trigger cart update event
        window.dispatchEvent(new Event('cartUpdated'));
        
      } catch (error) {
        console.error('Error adding item to cart:', error);
        alert('Failed to add item to cart. Please try again.');
      }
    }
  };

  const handleView = (productId, productName) => {
    // Redirect to NewIndent page
    navigate('/new-indent');
  };

  const handleMaterialIdClick = (materialId) => {
    alert(`Material ID: ${materialId} clicked - Navigate to material details`);
  };

  const handleImageClick = (product) => {
    alert(`Viewing image for: ${product.productName}`);
  };

  const handleSelectItem = (productId) => {
    setSelectedItems(prev => {
      if (prev.includes(productId)) {
        return prev.filter(id => id !== productId);
      } else {
        return [...prev, productId];
      }
    });
  };

  const handleSelectAll = () => {
    const currentPageIds = currentData.map(product => product.id);
    const allCurrentSelected = currentPageIds.every(id => selectedItems.includes(id));
    
    if (allCurrentSelected) {
      setSelectedItems(prev => prev.filter(id => !currentPageIds.includes(id)));
    } else {
      setSelectedItems(prev => [...new Set([...prev, ...currentPageIds])]);
    }
  };

  const handleAddAllToCart = () => {
    const selectedProducts = productsData.filter(product => selectedItems.includes(product.id));
    
    if (selectedProducts.length === 0) {
      alert('Please select items to add to cart.');
      return;
    }

    try {
      let addedCount = 0;
      
      selectedProducts.forEach(product => {
        // Convert dashboard product to cart format
        const cartItem = {
          id: Date.now() + Math.random() + addedCount,
          slNo: Date.now() + addedCount,
          product: product.productName,
          materialCode: product.materialId,
          quantity: 1,
          unitPrice: product.price,
          price: product.price,
          baseUnit: product.baseUnit,
          deliveryDate: '',
          deliveryPriority: '',
          deliveryDays: '',
          trackingPlant: '',
          whereInPlant: '',
          reason: '',
          whereUsed: '',
          quantityCheckBy: '',
          isOutOfStock: false,
          stock: 10,
          dateAdded: new Date().toISOString()
        };

        // Add to cart using cartService
        cartService.addToCart(cartItem, 1, false);
        addedCount++;
      });

      // Show success message
      alert(`Successfully added ${addedCount} items to your cart!`);
      
      // Clear selected items
      setSelectedItems([]);
      
      // Trigger cart update event
      window.dispatchEvent(new Event('cartUpdated'));
      
    } catch (error) {
      console.error('Error adding items to cart:', error);
      alert('Failed to add some items to cart. Please try again.');
    }
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const formatDate = (date) => {
    const options = { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    };
    return date.toLocaleDateString('en-US', options);
  };

  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      second: '2-digit'
    });
  };

  const getGreetingAndIcon = (date) => {
    const hour = date.getHours();
    if (hour >= 5 && hour < 12) {
  return {
    greeting: 'Good morning',
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" className="inventory-greeting-icon morning">
        <circle cx="12" cy="12" r="5" fill="#FFA500"/>
        <path d="M12 1V3M12 21V23M4.22 4.22L5.64 5.64M18.36 18.36L19.78 19.78M1 12H3M21 12H23M4.22 19.78L5.64 18.36M18.36 5.64L19.78 4.22" stroke="#FF8C42" strokeWidth="2.5" strokeLinecap="round"/>
        <circle cx="12" cy="12" r="3" fill="#FFD700" opacity="0.8"/>
      </svg>
    )
  };
} else if (hour >= 12 && hour < 17) {
  return {
    greeting: 'Good afternoon',
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" className="inventory-greeting-icon afternoon">
        <circle cx="12" cy="12" r="5" fill="#FDB813"/>
        <path d="M12 2V4M12 20V22M4.93 4.93L6.34 6.34M17.66 17.66L19.07 19.07M2 12H4M20 12H22M4.93 19.07L6.34 17.66M17.66 6.34L19.07 4.93" stroke="#FBC02D" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    )
  };
} else if (hour >= 17 && hour < 21) {
  return {
    greeting: 'Good evening',
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" className="inventory-greeting-icon evening">
        <circle cx="12" cy="12" r="5" fill="#FF7F50"/>
        <path d="M12 1V3M12 21V23M4.22 4.22L5.64 5.64M18.36 18.36L19.78 19.78M1 12H3M21 12H23M4.22 19.78L5.64 18.36M18.36 5.64L19.78 4.22" stroke="#FFA500" strokeWidth="2" strokeLinecap="round" opacity="0.7"/>
      </svg>
    )
  };
} else {
  return {
    greeting: 'Good night',
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" className="inventory-greeting-icon night">
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" fill="#4A90E2"/>
        <circle cx="17" cy="6" r="1" fill="#FFD700"/>
        <circle cx="19" cy="9" r="0.5" fill="#FFD700"/>
        <circle cx="15" cy="8" r="0.5" fill="#FFD700"/>
      </svg>
    )
  };
}
  }
   
   

  const { greeting, icon } = getGreetingAndIcon(currentDateTime);

  return (
    <div className="inventory-dashboard-container">
      {/* Header Section with Greeting and Create Button */}
      <div className="inventory-dashboard-header">
        <div className="inventory-greeting-section">
          <div className="inventory-greeting-content">
            <div className="inventory-greeting-with-icon">
              <h1>{greeting}, Sandeep!</h1>
              {icon}
            </div>
            <div className="inventory-datetime-info">
              <span className="inventory-date-text">{formatDate(currentDateTime)}</span>
              <div className="inventory-time-container">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="inventory-clock-icon">
                  <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
                  <path d="M12 6V12L16 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <span className="inventory-time-text">{formatTime(currentDateTime)}</span>
              </div>
            </div>
          </div>
          <button className="inventory-create-indent-btn" onClick={handleNewIndent}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M12 5V19M5 12H19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Create New Indent
          </button>
        </div>
      </div>

      {/* Stats Overview - Reordered */}
      <div className="inventory-stats-overview">
        <div className="inventory-stat-card total">
          <div className="inventory-stat-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M14 2H6C4.9 2 4 2.9 4 4V20C4 21.1 4.9 22 6 22H18C19.1 22 20 21.1 20 20V8L14 2Z" stroke="currentColor" strokeWidth="2"/>
              <path d="M14 2V8H20M16 13H8M16 17H8M10 9H8" stroke="currentColor" strokeWidth="2"/>
            </svg>
          </div>
          <div className="inventory-stat-details">
            <h3>65</h3>
            <p>Total Indents</p>
            <span className="inventory-stat-change neutral">All time</span>
          </div>
        </div>

        <div className="inventory-stat-card open">
          <div className="inventory-stat-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" stroke="currentColor" strokeWidth="2"/>
              <path d="M16 2V6M8 2V6M3 10H21" stroke="currentColor" strokeWidth="2"/>
            </svg>
          </div>
          <div className="inventory-stat-details">
            <h3>15</h3>
            <p>Open Indents</p>
            <span className="inventory-stat-change positive">+5 this week</span>
          </div>
        </div>

        <div className="inventory-stat-card pending">
          <div className="inventory-stat-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2"/>
              <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" strokeDasharray="5 5"/>
            </svg>
          </div>
          <div className="inventory-stat-details">
            <h3>8</h3>
            <p>Pending Indents</p>
            <span className="inventory-stat-change positive">+2 from yesterday</span>
          </div>
        </div>

        <div className="inventory-stat-card closed">
          <div className="inventory-stat-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M9 11H15M9 15H15M20 4V20C20 21.1 19.1 22 18 22H6C4.9 22 4 21.1 4 20V4C4 2.9 4.9 2 6 2H18C19.1 2 20 2.9 20 4Z" stroke="currentColor" strokeWidth="2"/>
              <circle cx="9" cy="7" r="1" fill="currentColor"/>
              <circle cx="15" cy="7" r="1" fill="currentColor"/>
            </svg>
          </div>
          <div className="inventory-stat-details">
            <h3>42</h3>
            <p>Closed Indents</p>
            <span className="inventory-stat-change neutral">This month</span>
          </div>
        </div>
      </div>

      {/* Most Consumed Products Table */}
      <div className="inventory-products-section">
        <div className="inventory-section-header">
          <h2>Most Consumed Products</h2>
        </div>
        
        <div className="inventory-table-container">
          <table className="inventory-products-table">
            <thead>
              <tr>
                <th className="inventory-table-header1">
                  <div className="inventory-select-all-header">
                    <input
                      type="checkbox"
                      className="inventory-custom-checkbox"
                      checked={currentData.every(product => selectedItems.includes(product.id))}
                      onChange={handleSelectAll}
                      title="Select All"
                    />
                  </div>
                </th>
                <th className="inventory-table-header1">Material ID</th>
                <th className="inventory-table-header1">Product Image</th>
                <th className="inventory-table-header1">Product Name</th>
                <th className="inventory-table-header1">Quantity Consumed</th>
                <th className="inventory-table-header1">Actions</th>
              </tr>
            </thead>
            <tbody>
              {currentData.map(product => (
                <tr key={product.id} className="inventory-table-row">
                  <td className="inventory-table-cell inventory-checkbox-cell">
                    <input
                      type="checkbox"
                      className="inventory-custom-checkbox"
                      checked={selectedItems.includes(product.id)}
                      onChange={() => handleSelectItem(product.id)}
                    />
                  </td>
                  <td className="inventory-table-cell">
                    <span 
                      className="inventory-material-id-cell"
                      onClick={() => handleMaterialIdClick(product.materialId)}
                      title="Click to view material details"
                    >
                      {product.materialId}
                    </span>
                  </td>
                  <td className="inventory-table-cell">
                    <div className="inventory-product-image-cell">
                      <img 
                        src={product.imageUrl} 
                        alt={product.productName}
                        className="inventory-product-image"
                        onClick={() => handleImageClick(product)}
                        title="Click to view full image"
                        onError={(e) => {
                          e.target.style.display = 'none';
                          e.target.nextSibling.style.display = 'flex';
                        }}
                      />
                      <div className="inventory-product-image-fallback" style={{ display: 'none' }}>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                          <rect x="3" y="3" width="18" height="18" rx="2" ry="2" stroke="currentColor" strokeWidth="2"/>
                          <circle cx="8.5" cy="8.5" r="1.5" stroke="currentColor" strokeWidth="2"/>
                          <path d="M21 15L16 10L5 21" stroke="currentColor" strokeWidth="2"/>
                        </svg>
                      </div>
                    </div>
                  </td>
                  <td className="inventory-table-cell">
                    <div className="inventory-product-name-cell">
                      <span className="inventory-product-name">{product.productName}</span>
                    </div>
                  </td>
                  <td className="inventory-table-cell">
                    <div className="inventory-quantity-cell">
                      <span className="inventory-quantity-number">{product.quantityConsumed.toLocaleString()}</span>
                    </div>
                  </td>
                  <td className="inventory-table-cell">
                    <div className="inventory-action-buttons">
                      <button 
                        className="inventory-reorder-btn"
                        onClick={() => handleReorder(product.id, product.productName)}
                        title="Reorder this item"
                      >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                          <path d="M1 4V10H7M23 20V14H17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                          <path d="M20.49 9A9 9 0 0 0 5.64 5.64L1 10M3.51 15A9 9 0 0 0 18.36 18.36L23 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                        Reorder
                      </button>
                      <button 
                        className="inventory-view-btn"
                        onClick={() => handleView(product.id, product.productName)}
                        title="View item details"
                      >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                          <path d="M1 12S5 4 12 4S23 12 23 12S19 20 12 20S1 12 1 12Z" stroke="currentColor" strokeWidth="2"/>
                          <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2"/>
                        </svg>
                        View
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          
          {/* Pagination */}
          <div className="inventory-pagination-container">
            <div className="inventory-pagination-info">
              Showing {startIndex + 1} to {Math.min(endIndex, productsData.length)} of {productsData.length} entries
            </div>
            
            <div className="inventory-pagination-controls">
              <button 
                className="inventory-pagination-btn" 
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
              >
                ‹
              </button>
              
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => {
                // Show first page, last page, current page, and pages around current
                if (
                  page === 1 || 
                  page === totalPages || 
                  (page >= currentPage - 1 && page <= currentPage + 1)
                ) {
                  return (
                    <button
                      key={page}
                      className={`inventory-pagination-btn ${currentPage === page ? 'active' : ''}`}
                      onClick={() => handlePageChange(page)}
                    >
                      {page}
                    </button>
                  );
                } else if (page === currentPage - 2 || page === currentPage + 2) {
                  return <span key={page} className="inventory-pagination-dots">...</span>;
                }
                return null;
              })}
              
              <button 
                className="inventory-pagination-btn" 
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
              >
                ›
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Add to Cart Button */}
      {selectedItems.length > 0 && (
        <button className="inventory-floating-cart" onClick={handleAddAllToCart}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path d="M9 22C9.55228 22 10 21.5523 10 21C10 20.4477 9.55228 20 9 20C8.44772 20 8 20.4477 8 21C8 21.5523 8.44772 22 9 22Z" stroke="currentColor" strokeWidth="2"/>
            <path d="M20 22C20.5523 22 21 21.5523 21 21C21 20.4477 20.5523 20 20 20C19.4477 20 19 20.4477 19 21C19 21.5523 19.4477 22 20 22Z" stroke="currentColor" strokeWidth="2"/>
            <path d="M1 1H5L7.68 14.39A2 2 0 0 0 9.65 16H19.4A2 2 0 0 0 21.36 14.39L23 6H6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          Add All to Cart ({selectedItems.length})
        </button>
      )}
    </div>
  );
};

export default Dashboard;