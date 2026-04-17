const express = require('express');
const router = express.Router();
const Behavior = require('../models/Behavior');

router.post('/', async (req, res) => {
  try {
    const { userId, behaviors } = req.body;

    if (!userId || !Array.isArray(behaviors)) {
      return res.status(400).json({ error: 'userId and behaviors array are required' });
    }

    // Save all incoming behavior logs
    const behaviorDocs = behaviors.map(b => ({
      userId,
      productId: b.productId,
      clicks: b.clicks || 0,
      timeSpent: b.timeSpent || 0,
      addedToCart: b.addedToCart || false,
    }));
    
    // Store in parallel
    await Behavior.insertMany(behaviorDocs);

    // AI logic response simulation based on the prompt's rules
    let recommendations = [];
    let offer = '';
    let triggerChatbot = false;
    let highInterestCount = 0;
    
    // Evaluate logic locally on this payload
    for (const b of behaviors) {
      // Rule 1: High Interest
      // Note: timeSpent is assumed to be in seconds if > 30, but the frontend tracks in milliseconds.
      // We will assume frontend sends seconds or adjust. Let's do > 30, assuming seconds.
      const timeSpentSec = b.timeSpent > 1000 ? b.timeSpent / 1000 : b.timeSpent;

      if (timeSpentSec > 30 && b.clicks > 2) {
        highInterestCount++;
        // recommend the same product's 'related' ones ideally, but let's just return a static related list
        recommendations = ["p2", "p5", "p6"];
      }

      // Rule 2: Confusion
      if (b.addedToCart && timeSpentSec < 10) {
        triggerChatbot = true; // confusing quick add, maybe they pressed it by mistake or need help
      }
    }

    // Rule 3: Abandonment Risk (High idle time check, let's assume if they sent empty behavior meaning idle)
    // The frontend sends periodic syncs. 
    if (behaviors.length === 0) {
      offer = "10% OFF"; // Abandonment risk due to idleness
      triggerChatbot = true;
    } else if (highInterestCount > 0 && behaviors.some(b => !b.addedToCart)) {
      // Give offer heavily interested people who haven't added to cart
      offer = "10% OFF"; 
    }

    res.json({
      recommendations,
      offer,
      triggerChatbot
    });

  } catch (error) {
    console.error('Error in /analyze route:', error);
    res.status(500).json({ error: 'Server error analyzing behavior' });
  }
});

module.exports = router;
