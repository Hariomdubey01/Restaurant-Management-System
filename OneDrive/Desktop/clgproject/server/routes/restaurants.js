const express = require('express');
const supabase = require('../config/supabase');

const router = express.Router();

// Get restaurant by RID
router.get('/:rid', async (req, res) => {
  try {
    const { rid } = req.params;
    
    // Get restaurant with owner info
    const { data: restaurant, error: restaurantError } = await supabase
      .from('restaurants')
      .select(`
        *,
        users!restaurants_owner_id_fkey(name)
      `)
      .eq('rid', rid)
      .eq('is_active', true)
      .single();
    
    if (restaurantError || !restaurant) {
      return res.status(404).json({ message: 'Restaurant not found' });
    }

    // Get menu items
    const { data: menuItems, error: menuError } = await supabase
      .from('menu_items')
      .select('*')
      .eq('restaurant_id', rid)
      .eq('is_available', true)
      .order('category')
      .order('name');

    if (menuError) {
      console.error('Menu fetch error:', menuError);
      return res.status(500).json({ message: 'Failed to fetch menu' });
    }

    // Group by category
    const menuByCategory = (menuItems || []).reduce((acc, item) => {
      if (!acc[item.category]) {
        acc[item.category] = [];
      }
      acc[item.category].push(item);
      return acc;
    }, {});

    res.json({
      restaurant: {
        id: restaurant.id,
        name: restaurant.name,
        rid: restaurant.rid,
        owner: restaurant.users?.name || 'Unknown'
      },
      menu: menuByCategory
    });
  } catch (error) {
    console.error('Restaurant fetch error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;