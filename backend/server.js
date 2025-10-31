import express from 'express';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// In-memory storage (for free hosting without database)
let vendors = [];
let orders = [];
let vendorIdCounter = 1;
let orderIdCounter = 1;

// Helper function to generate ID
const generateId = (type) => {
  if (type === 'vendor') return `V${vendorIdCounter++}`;
  if (type === 'order') return `O${orderIdCounter++}`;
  return Date.now().toString();
};

// ============================================
// VENDOR ENDPOINTS
// ============================================

// POST /api/vendors - Add new vendor
app.post('/api/vendors', (req, res) => {
  try {
    const { name, serviceType, location, contact } = req.body;
    
    if (!name || !serviceType || !location) {
      return res.status(400).json({ 
        success: false, 
        message: 'Missing required fields: name, serviceType, location' 
      });
    }

    const newVendor = {
      id: generateId('vendor'),
      name: String(name).trim(),
      serviceType: String(serviceType).trim(),
      location: String(location).trim(),
      contact: contact || {},
      createdAt: new Date().toISOString(),
      rating: 0,
      ordersCompleted: 0
    };

    vendors.push(newVendor);
    
    res.status(201).json({
      success: true,
      data: newVendor,
      message: 'Vendor added successfully'
    });
  } catch (error) {
    console.error('Error adding vendor:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Failed to add vendor' 
    });
  }
});

// GET /api/vendors - Get all vendors
app.get('/api/vendors', (req, res) => {
  try {
    res.json({
      success: true,
      data: vendors,
      count: vendors.length
    });
  } catch (error) {
    console.error('Error fetching vendors:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Failed to fetch vendors' 
    });
  }
});

// GET /api/vendors/:id - Get single vendor
app.get('/api/vendors/:id', (req, res) => {
  try {
    const vendor = vendors.find(v => v.id === req.params.id);
    
    if (!vendor) {
      return res.status(404).json({ 
        success: false, 
        message: 'Vendor not found' 
      });
    }

    res.json({
      success: true,
      data: vendor
    });
  } catch (error) {
    console.error('Error fetching vendor:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Failed to fetch vendor' 
    });
  }
});

// ============================================
// ORDER ENDPOINTS
// ============================================

// POST /api/orders - Add customer order
app.post('/api/orders', (req, res) => {
  try {
    const { name, eventType, location, date, budget, details } = req.body;
    
    if (!name || !eventType || !location || !date) {
      return res.status(400).json({ 
        success: false, 
        message: 'Missing required fields: name, eventType, location, date' 
      });
    }

    const newOrder = {
      id: generateId('order'),
      customerName: String(name).trim(),
      eventType: String(eventType).trim(),
      location: String(location).trim(),
      date: String(date).trim(),
      budget: budget || '',
      details: details || '',
      status: 'pending',
      createdAt: new Date().toISOString()
    };

    orders.push(newOrder);
    
    res.status(201).json({
      success: true,
      data: newOrder,
      message: 'Order created successfully'
    });
  } catch (error) {
    console.error('Error creating order:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Failed to create order' 
    });
  }
});

// GET /api/orders - Get all orders
app.get('/api/orders', (req, res) => {
  try {
    res.json({
      success: true,
      data: orders,
      count: orders.length
    });
  } catch (error) {
    console.error('Error fetching orders:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Failed to fetch orders' 
    });
  }
});

// ============================================
// VENDOR MATCHING ENDPOINT
// ============================================

// GET /api/vendors/match?location=xyz&serviceType=abc - Match vendors
app.get('/api/vendors/match', (req, res) => {
  try {
    const { location = '', serviceType = '' } = req.query;
    
    const loc = String(location).toLowerCase().trim();
    const svc = String(serviceType).toLowerCase().trim();
    
    let matched = vendors;
    
    // Filter by service type if provided
    if (svc) {
      matched = matched.filter(v => 
        v.serviceType.toLowerCase().includes(svc)
      );
    }
    
    // Filter by location if provided
    if (loc) {
      matched = matched.filter(v => 
        v.location.toLowerCase().includes(loc)
      );
    }
    
    res.json({
      success: true,
      data: matched,
      count: matched.length,
      filters: { location: loc, serviceType: svc }
    });
  } catch (error) {
    console.error('Error matching vendors:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Failed to match vendors' 
    });
  }
});

// ============================================
// HEALTH CHECK & ROOT
// ============================================

// GET / - Root endpoint
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Festly API Server',
    version: '1.0.0',
    endpoints: {
      vendors: {
        'POST /api/vendors': 'Add new vendor',
        'GET /api/vendors': 'Get all vendors',
        'GET /api/vendors/:id': 'Get single vendor',
        'GET /api/vendors/match': 'Match vendors by location/serviceType'
      },
      orders: {
        'POST /api/orders': 'Create customer order',
        'GET /api/orders': 'Get all orders'
      }
    },
    status: 'running',
    timestamp: new Date().toISOString()
  });
});

// GET /api - API info
app.get('/api', (req, res) => {
  res.json({
    success: true,
    message: 'Festly API v1.0.0',
    status: 'operational',
    endpoints: [
      'POST /api/vendors',
      'GET /api/vendors',
      'GET /api/vendors/:id',
      'GET /api/vendors/match',
      'POST /api/orders',
      'GET /api/orders'
    ]
  });
});

// Health check
app.get('/health', (req, res) => {
  res.json({ 
    success: true, 
    status: 'healthy',
    uptime: process.uptime(),
    timestamp: new Date().toISOString()
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Endpoint not found',
    path: req.path,
    method: req.method
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Festly API Server running on port ${PORT}`);
  console.log(`📍 Local: http://localhost:${PORT}`);
  console.log(`✅ Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`⏰ Started at: ${new Date().toLocaleString()}`);
});
