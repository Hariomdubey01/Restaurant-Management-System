const express = require('express');
const { body, validationResult } = require('express-validator');
const supabase = require('../config/supabase');
const { auth, requireRole } = require('../middleware/auth');

const router = express.Router();

// Get menu items for restaurant owner
router.get('/', auth, requireRole('owner'), async (req, res) => {
  try {
    const { data: menuItems, error } = await supabase
      .from('menu_items')
      .select('*')
      .eq('restaurant_id', req.user.restaurant_id)
      .order('category')
      .order('name');

    if (error) {
      console.error('Menu fetch error:', error);
      return res.status(500).json({ message: 'Failed to fetch menu items' });
    }

    res.json(menuItems || []);
  } catch (error) {
    console.error('Menu fetch error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Add menu item
router.post('/', auth, requireRole('owner'), [
  body('name').trim().isLength({ min: 1 }).withMessage('Name is required'),
  body('price').isNumeric().withMessage('Price must be a number'),
  body('category').trim().isLength({ min: 1 }).withMessage('Category is required')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { name, price, category, description } = req.body;

    const { data: menuItem, error } = await supabase
      .from('menu_items')
      .insert([{
        name,
        price: parseFloat(price),
        category,
        description,
        restaurant_id: req.user.restaurant_id
      }])
      .select()
      .single();

    if (error) {
      console.error('Menu item creation error:', error);
      return res.status(500).json({ message: 'Failed to create menu item' });
    }

    res.status(201).json(menuItem);
  } catch (error) {
    console.error('Menu item creation error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update menu item
router.put('/:id', auth, requireRole('owner'), async (req, res) => {
  try {
    const { name, price, category, description, isAvailable } = req.body;

    const { data: menuItem, error } = await supabase
      .from('menu_items')
      .update({
        name,
        price,
        category,
        description,
        is_available: isAvailable
      })
      .eq('id', req.params.id)
      .eq('restaurant_id', req.user.restaurant_id)
      .select()
      .single();

    if (error) {
      console.error('Menu item update error:', error);
      return res.status(500).json({ message: 'Failed to update menu item' });
    }

    if (!menuItem) {
      return res.status(404).json({ message: 'Menu item not found' });
    }

    res.json(menuItem);
  } catch (error) {
    console.error('Menu item update error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete menu item
router.delete('/:id', auth, requireRole('owner'), async (req, res) => {
  try {
    const { error } = await supabase
      .from('menu_items')
      .delete()
      .eq('id', req.params.id)
      .eq('restaurant_id', req.user.restaurant_id);

    if (error) {
      console.error('Menu item deletion error:', error);
      return res.status(500).json({ message: 'Failed to delete menu item' });
    }

    res.json({ message: 'Menu item deleted' });
  } catch (error) {
    console.error('Menu item deletion error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;