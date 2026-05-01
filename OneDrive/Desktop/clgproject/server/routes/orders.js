const express = require('express');
const { body, validationResult } = require('express-validator');
const supabase = require('../config/supabase');
const { auth, requireRole } = require('../middleware/auth');

const router = express.Router();

// Generate order number
const generateOrderNumber = () => {
  return 'ORD' + Date.now().toString().slice(-6) + Math.random().toString(36).substr(2, 3).toUpperCase();
};

// Place order (Customer)
router.post('/', auth, requireRole('customer'), [
  body('restaurantId').notEmpty().withMessage('Restaurant ID is required'),
  body('items').isArray({ min: 1 }).withMessage('At least one item is required')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { restaurantId, items } = req.body;

    // Validate and calculate total
    let totalAmount = 0;
    const orderItems = [];

    for (const item of items) {
      const { data: menuItem, error } = await supabase
        .from('menu_items')
        .select('*')
        .eq('id', item.menuItemId)
        .single();

      if (error || !menuItem || !menuItem.is_available || menuItem.restaurant_id !== restaurantId) {
        return res.status(400).json({ message: `Invalid menu item: ${item.menuItemId}` });
      }

      const orderItem = {
        menu_item_id: menuItem.id,
        name: menuItem.name,
        price: menuItem.price,
        quantity: item.quantity
      };

      orderItems.push(orderItem);
      totalAmount += menuItem.price * item.quantity;
    }

    // Create order
    const { data: order, error: orderError } = await supabase
      .from('orders')
      .insert([{
        order_number: generateOrderNumber(),
        customer_id: req.user.id,
        restaurant_id: restaurantId,
        total_amount: totalAmount,
        customer_name: req.user.name,
        customer_phone: req.user.phone
      }])
      .select()
      .single();

    if (orderError) {
      console.error('Order creation error:', orderError);
      return res.status(500).json({ message: 'Failed to create order' });
    }

    // Create order items
    const orderItemsWithOrderId = orderItems.map(item => ({
      ...item,
      order_id: order.id
    }));

    const { error: itemsError } = await supabase
      .from('order_items')
      .insert(orderItemsWithOrderId);

    if (itemsError) {
      console.error('Order items creation error:', itemsError);
      return res.status(500).json({ message: 'Failed to create order items' });
    }

    // Fetch complete order with items
    const { data: completeOrder } = await supabase
      .from('orders')
      .select(`
        *,
        order_items(*)
      `)
      .eq('id', order.id)
      .single();

    res.status(201).json(completeOrder);
  } catch (error) {
    console.error('Order creation error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get orders for restaurant owner
router.get('/restaurant', auth, requireRole('owner'), async (req, res) => {
  try {
    const { status, date } = req.query;
    
    let query = supabase
      .from('orders')
      .select(`
        *,
        users!orders_customer_id_fkey(name, phone),
        order_items(*)
      `)
      .eq('restaurant_id', req.user.restaurant_id)
      .order('created_at', { ascending: false });
    
    if (status) {
      query = query.eq('status', status);
    }
    
    if (date) {
      const startDate = new Date(date);
      const endDate = new Date(date);
      endDate.setDate(endDate.getDate() + 1);
      query = query.gte('created_at', startDate.toISOString())
                   .lt('created_at', endDate.toISOString());
    }

    const { data: orders, error } = await query;

    if (error) {
      console.error('Orders fetch error:', error);
      return res.status(500).json({ message: 'Failed to fetch orders' });
    }

    // Transform data to match frontend expectations
    const transformedOrders = (orders || []).map(order => ({
      ...order,
      customerId: order.users,
      items: order.order_items
    }));

    res.json(transformedOrders);
  } catch (error) {
    console.error('Orders fetch error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get customer orders
router.get('/customer', auth, requireRole('customer'), async (req, res) => {
  try {
    const { data: orders, error } = await supabase
      .from('orders')
      .select(`
        *,
        order_items(*)
      `)
      .eq('customer_id', req.user.id)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Customer orders fetch error:', error);
      return res.status(500).json({ message: 'Failed to fetch orders' });
    }

    // Transform data to match frontend expectations
    const transformedOrders = (orders || []).map(order => ({
      ...order,
      items: order.order_items
    }));

    res.json(transformedOrders);
  } catch (error) {
    console.error('Customer orders fetch error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update order status (Owner)
router.patch('/:id/status', auth, requireRole('owner'), async (req, res) => {
  try {
    const { status } = req.body;
    
    if (!['Pending', 'Preparing', 'Ready', 'Served'].includes(status)) {
      return res.status(400).json({ message: 'Invalid status' });
    }

    const { data: order, error } = await supabase
      .from('orders')
      .update({ status })
      .eq('id', req.params.id)
      .eq('restaurant_id', req.user.restaurant_id)
      .select(`
        *,
        order_items(*)
      `)
      .single();

    if (error) {
      console.error('Order status update error:', error);
      return res.status(500).json({ message: 'Failed to update order status' });
    }

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    // Transform data to match frontend expectations
    const transformedOrder = {
      ...order,
      items: order.order_items
    };

    res.json(transformedOrder);
  } catch (error) {
    console.error('Order status update error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Mark order as paid (Owner)
router.patch('/:id/paid', auth, requireRole('owner'), async (req, res) => {
  try {
    const { data: order, error } = await supabase
      .from('orders')
      .update({ is_paid: true })
      .eq('id', req.params.id)
      .eq('restaurant_id', req.user.restaurant_id)
      .select()
      .single();

    if (error) {
      console.error('Order payment update error:', error);
      return res.status(500).json({ message: 'Failed to update payment status' });
    }

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    res.json(order);
  } catch (error) {
    console.error('Order payment update error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get dashboard stats (Owner)
router.get('/stats/dashboard', auth, requireRole('owner'), async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    // Get today's orders count
    const { count: todayOrders, error: ordersError } = await supabase
      .from('orders')
      .select('*', { count: 'exact', head: true })
      .eq('restaurant_id', req.user.restaurant_id)
      .gte('created_at', today.toISOString())
      .lt('created_at', tomorrow.toISOString());

    if (ordersError) {
      console.error('Today orders count error:', ordersError);
    }

    // Get today's revenue
    const { data: revenueData, error: revenueError } = await supabase
      .from('orders')
      .select('total_amount')
      .eq('restaurant_id', req.user.restaurant_id)
      .eq('is_paid', true)
      .gte('created_at', today.toISOString())
      .lt('created_at', tomorrow.toISOString());

    if (revenueError) {
      console.error('Revenue fetch error:', revenueError);
    }

    const todayRevenue = (revenueData || []).reduce((sum, order) => sum + parseFloat(order.total_amount), 0);

    // Get recent orders
    const { data: recentOrders, error: recentError } = await supabase
      .from('orders')
      .select(`
        *,
        users!orders_customer_id_fkey(name)
      `)
      .eq('restaurant_id', req.user.restaurant_id)
      .order('created_at', { ascending: false })
      .limit(5);

    if (recentError) {
      console.error('Recent orders fetch error:', recentError);
    }

    // Transform recent orders to match frontend expectations
    const transformedRecentOrders = (recentOrders || []).map(order => ({
      ...order,
      customerId: order.users
    }));

    res.json({
      todayOrders: todayOrders || 0,
      todayRevenue: todayRevenue || 0,
      recentOrders: transformedRecentOrders
    });
  } catch (error) {
    console.error('Dashboard stats error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;