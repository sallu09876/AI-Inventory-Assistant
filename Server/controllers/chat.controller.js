const aiService = require('../services/ai.service');
const asyncHandler = require('../middleware/asyncHandler');
const ErrorResponse = require('../utils/ErrorResponse');

// @desc    Post a chat message to AI
// @route   POST /api/chat
// @access  Public
const postChatMessage = asyncHandler(async (req, res, next) => {
    const { message } = req.body;

    if (!message) {
        return next(new ErrorResponse('Please provide a message', 400));
    }

    const aiResponse = await aiService.generateInventoryResponse(message);

    if (!aiResponse) {
        return next(new ErrorResponse('AI service failed to generate a response', 500));
    }

    res.status(200).json({
        success: true,
        data: aiResponse
    });
});

module.exports = {
    postChatMessage
};
